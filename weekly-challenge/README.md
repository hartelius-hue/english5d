# The Friday Club — Weekly English Challenge · 5.D

A self-contained static GitHub Pages workshop for English Universe 5.D.

## Release calendar
- **First Friday:** 11 December 2026.
- **Final Friday:** 25 June 2027.
- **29 weekly packs / 145 day missions**. The first 12 packs are in `data-winter.js` and the final 17 are in `data-spring.js`.
- Unlock is calculated from the local time **in Europe/Copenhagen**, not from the student's computer timezone setting. Each challenge opens on Friday at 00:00 Danish time; all five day tasks become available together. Earlier weeks remain open.
- Date locking happens in the browser, not on the server. It is an organisational interface, not secure access control.

## The five tasks per week
1. Monday — 5 synonym/antonym vocabulary pairs.
2. Tuesday — 5 English sentence corrections. Correct answers receive automatic feedback; after repeated difficulty, pupils may inspect a model answer and mark it as studied with support.
3. Wednesday — one original English story, 3 reading-comprehension questions (detail / inference / evidence) and one written-answer riddle.
4. Thursday — creative writing, minimum word count (30 in winter, 40 in March/April, 45 in May/June), and a three-item self-review checklist. Pupils can copy or download their text as .txt.
5. Friday — short oral presentation with 3 planning points, British English speech synthesis, optional local voice recording and a two-item self-review checklist.

The weekly content progresses from accessible year-5 sentence forms to more demanding grammar, inference, argumentation, source evaluation and speaking/writing for a purpose. Extra stretch tasks are optional.

## Accessibility and safety
- Responsive, **static** British-inspired layout without hero animations, masked raster crops or autoplay.
- Works without a login; includes keyboard-operable controls and accessible labels.
- Browsers with speech synthesis can narrate original stories and model sentences, preferring an installed en-GB voice. Voices and pronunciation differ by Chromebook/browser.
- MediaRecorder is optional: no microphone is needed to complete Friday's task.
- Only completed tasks and badges are stored in browser `localStorage`. **Pupils' written passages and voice recordings are not stored in progress data, nor sent to a server.** Work in the writing field is lost if the page is left or reloaded unless pupils copy/download it.
- Shared Chromebooks using the same browser profile can share local badges. A reset is available in Help.
- Neither writing quality nor speaking pronunciation is graded automatically. A badge means the activity was worked through, not necessarily mastered.

## Files
- `index.html` — page structure and accessible navigation.
- `style.css` — static layout and print styles.
- `data-winter.js` — original December–February weeks.
- `data-spring.js` — original March–June weeks.
- `app.js` — release logic, reading/workbook interaction, local badges, speaking tools and helpers.

## Link and integration
- Deployed page: https://hartelius-hue.github.io/english5d/weekly-challenge/
- Linked from the English Universe 5.D homepage as a compact featured weekly ticket and as a workshop card.
- The homepage ticket changes its text to `NEW TODAY` on each release Friday and shows the latest challenge number on other days.

## Quality assurance
Automated logic tests checked **29 calendar dates (all Fridays)**, 145 vocabulary pairs, 145 grammar rewrites, 87 reading questions, 29 riddles, 29 writing activities and 29 speaking completions. Additional scenario tests covered incorrect answers, model-answer support, word count, speaking self-checks, badge persistence and future-week locks. A physical browser/Chromebook visual and audio check is still recommended after GitHub Pages publishes the update.

No external account or service is required to run the workshop beyond static hosting.
