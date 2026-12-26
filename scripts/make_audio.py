"""Generate the listening and speaking audio with Kokoro (Apache 2.0).

Reads JSON written by scripts/dump-audio.mjs. Skips files that already exist.
Usage: python make_audio.py jobs.json out_dir model.onnx voices.bin [shard n]
"""
import json, os, subprocess, sys, zlib
import numpy as np
from kokoro_onnx import Kokoro

jobs = json.load(open(sys.argv[1])); out = sys.argv[2]
shard, n = (int(sys.argv[5]), int(sys.argv[6])) if len(sys.argv) > 6 else (0, 1)
import onnxruntime as ort
so = ort.SessionOptions(); so.intra_op_num_threads = 1 if n > 1 else 4
k = Kokoro.from_session(ort.InferenceSession(sys.argv[3], so), sys.argv[4])
SR = 24000
for i, job in enumerate(jobs):
    if i % n != shard: continue
    path = os.path.join(out, job['file'])
    if os.path.exists(path): continue
    os.makedirs(os.path.dirname(path), exist_ok=True)
    chunks = []
    for s in job['segments']:
        if 'silence' in s:
            chunks.append(np.zeros(int(SR * s['silence']), dtype=np.float32)); continue
        a, _ = k.create(s['text'], voice=s['voice'], speed=s.get('speed', 1.0), lang='en-gb')
        chunks += [a.astype(np.float32), np.zeros(int(SR * s.get('gap', 0.35)), dtype=np.float32)]
    raw = (np.clip(np.concatenate(chunks), -1, 1) * 32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-af', 'loudnorm=I=-18:TP=-2', '-ar', '24000', '-b:a', '48k', path], input=raw, check=True)
    print(job['file'], round(len(raw) / 2 / SR), 's', flush=True)
