# IELTS Prep

IELTS Academic practice for anyone who needs a high score: a different exam every time, a study plan for the exam date, and tricks and templates for every question type.

- `src/content/` holds the exams, sample answers and tips. All of it is original.
- `npm run dev` starts the site. `npm run build` builds it. Vercel deploys every push to `main`.
- `npm run check` checks numbering, answer keys, word limits, recordings, and that every answer is in its passage or recording.

## Results, notes and pausing

- Every finished test is saved in the browser under the person who took it (`saveAttempt` in `src/lib/store.js`). Scores and notes also go to the account. Answers and Speaking recordings (the last 10 interviews) stay on the device.
- An unfinished test is a draft with the answers, the time used and the place in the recording. It is written when the test is paused, when the page is left and every few seconds.
- `src/lib/summary.js` turns results into the sentences, trends and day or week totals on the home page. `src/components/Charts.jsx` draws them.

## How exams are mixed

`src/lib/mix.js` takes each part from a different exam. The address says which: `/practice/reading/4-2-6` is passage 1 of exam 4, passage 2 of exam 2 and passage 3 of exam 6. Parts the person has not seen come first, then harder ones (`level: 3`), then their weak question types. After adding or changing content, run `node scripts/build-index.mjs`.

## Accounts and plans

`src/lib/plan.js` makes the plan from a profile. It works in the browser alone. With an email address, `api/account.js` stores the profile and results in Upstash Redis and emails the plan through Gmail. There are no passwords: the link in the email is the key, and only a hash of it is stored. Accounts that are never opened are deleted after 7 days, others 400 days after the last use. Several people can share a browser: `src/lib/store.js` keeps each person's plan and results apart.

Settings in Vercel: `KV_REST_API_URL` and `KV_REST_API_TOKEN` (added by the Upstash integration), `GMAIL_ADDRESS`, and a Gmail app password in `GMAIL_APP_PASSWORD` or `GMAIL_USER`.

Two Vercel projects deploy this repository. `ielts-prep-4hl2` has the database and email settings, so the other address, `ielts-prep-kohl.vercel.app`, redirects to it (see `vercel.json`).

## App

The site can be installed (`public/manifest.webmanifest`, `public/sw.js`). The page `/app` explains how. Pages opened before work offline, recordings do not.

## Changing the audio

Recordings are in `public/audio`, made with [Kokoro](https://github.com/thewh1teagle/kokoro-onnx) (Apache 2.0). After editing a script, delete its MP3 and run:

    node scripts/dump-audio.mjs all jobs.json
    python scripts/make_audio.py jobs.json public/audio kokoro-v1.0.onnx voices-v1.0.bin
