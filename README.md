# IELTS Prep

IELTS Academic practice for teachers who need Listening 8, Reading 7, Writing 7 and Speaking 8 (the Victorian Institute of Teaching requirement).

- `src/content/` holds the papers, model answers and tips. All of it is original.
- `npm run dev` starts the site. `npm run build` builds it. Vercel deploys every push to `main`.
- `npm run check` checks numbering, answer keys, word limits, and that every answer is in its passage or recording.
- Results and drafts are stored in the visitor's browser. There is no server or database.

## Changing the audio

Recordings are in `public/audio`, made with [Kokoro](https://github.com/thewh1teagle/kokoro-onnx) (Apache 2.0). After editing a script, delete its MP3 and run:

    node scripts/dump-audio.mjs all jobs.json
    python scripts/make_audio.py jobs.json public/audio kokoro-v1.0.onnx voices-v1.0.bin
