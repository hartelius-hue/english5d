# The Great English Library · Reading Workshop · 5.D

**GitHub Pages path:** https://hartelius-hue.github.io/english5d/reading-workshop/

## Design principle

The existing interactive British-themed library map remains the start page, with six genre rooms, twelve animated people and animals, and six hidden objects. All **18 original books** remain available under their original titles and IDs. The difference is now genuine reading differentiation:

| Level | Books | Length | Learning focus | Support |
|---|---:|---|---|---|
| 1 · Easy start | 6 | 140–160 words per story | Accessible short narrative, story details | Paragraph-by-paragraph English read-aloud, slower narration, text enlargement, word help |
| 2 · Keep exploring | 6 | 160–175 words per story | Short narratives with inference | Same optional read-aloud and support |
| 3 · Deep dive | 6 | 1,362–1,467 words per book, five named chapters | Sustained fiction reading, character motives, critical inference, evidence, theme, explanation | Chunked narration, chapter and individual paragraph controls, pause/resume, adjustable text |

The advanced books are original five-chapter extensions with full narrative arcs rather than multiple unrelated short texts. They have **six original comprehension questions each**, with explanations and hints, a reading-strategy prompt at the end of each chapter, and a final written reflection of **at least 40 English words** drawing on evidence. Lower levels retain three comprehension questions and a short reflection.

### Genre and book titles

- Fantasy — **The Library of Lost Wishes** (Rowan, wishes, responsibility and repairing friendships).
- Mystery — **The Midnight Footsteps** (Noor and Mr Harris investigate a library sound using observation, hypothesis and source reliability).
- Adventure — **The River That Changed Its Mind** (Kai and Mira reconsider a changing river crossing, field evidence and wildlife ethics).
- Science Fiction — **The Day Time Paused** (Dr Vale's invention raises questions about fairness, consent, unintended consequences and design).
- Animal Stories — **The Whale With a Quiet Song** (Echo's family learns about sound, listening, ship noise and uncertainty).
- Humour & Comics — **Professor Pickle's Invisible Hat** (comic experiments, audience feedback, safety and what counts as a useful invention).

This set totals **30 named chapters, 8,526 words and 36 advanced reading-comprehension questions**. All 18 books together have 72 comprehension questions.

## Reading controls (including Chromebook support)

- **Listen to this chapter/page** with browser speech synthesis, preferring an installed English (UK) voice. There is also **Slow reading**, **Pause / Continue** and **Stop voice**.
- **Listen to a single paragraph** using the small audio button next to it, especially helpful for pupils with decoding difficulties.
- Speech text is broken into **short utterances, maximum roughly 185 characters**, instead of one large utterance per 300-word chapter. This improves the likelihood of Chrome/Chromebook finishing long narration.
- **A− / A+** switches between three dependable font sizes.
- **Professor Pip** provides optional reading strategies: Predict, Question, Clarify and Summarise, behind a help button rather than cluttering the main text.
- An optional local microphone recording lets a pupil read one sentence aloud and play it back. Audio is not stored when leaving the reading page.
- Students can continue the next unread chapter after reopening a partly read book. Chapter/page progress is saved in browser localStorage.
- The six extended editions use a new chapter-progress version. Old short-edition completion is retained inside the browser's progress data under `previousMini` but is **not mistakenly treated as a completed five-chapter book**.
- Read-aloud functionality depends on browser speech APIs and locally available voices. Voice quality, pause support and audio devices may vary between student Chromebooks; no pre-recorded narrated audio is supplied.
- Book completion stars reflect completing the tasks and writing, not automated pronunciation or literary assessment.

## Files

- `books.js` — original 18 book records, titles, genres, short editions.
- `chapters/fantasy.js`, `chapters/mystery.js`, `chapters/adventure.js`, `chapters/science.js`, `chapters/animals.js`, `chapters/comedy.js` — six complete five-chapter Level 3 editions.
- `chapter-loading.js` — safely replaces only the six Level 3 texts and question banks while keeping titles, IDs, badges and level 1–2 data.
- `index.html` — loads original data, chapter editions, overlay and app in order.
- `app.js` — dynamic five-chapter flow, variable-length reading quizzes, reading aids and progress.
- `style.css` — accessible paragraphs, chapter headings, font size controls, badges and responsive layout.

## Testing

A simulated browser session performed **all 18 reading journeys**, including every chapter/page, all **72 correct-question paths**, wrong-answer handling, notebook submissions and 18 final badge registrations. The six extended editions all exceeded 1,200 words with five chapters and six questions each.

Specific simulated speech tests checked narration being broken into short English-voice chunks, normal speed, pause, resume, completion, stop after chapter changes, individual-paragraph playback, and three text sizes. A migration test verified previous completed short-book progress is not applied incorrectly to the new long novel.

**Limitations:** GitHub files and scripts were checked, but the live public GitHub Pages site could not be visually inspected using the available browser. Speech synthesis and audio output were simulated, not tested with an actual school Chromebook and headphones; please verify real voice playback, chapter navigation and mobile layout in the school's browser.
