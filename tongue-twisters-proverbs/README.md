# Tongue Twisters & Proverbs · English Universe 5.D

**Path:** https://hartelius-hue.github.io/english5d/tongue-twisters-proverbs/

The English Universe 5.D homepage includes a clear **Tongue Twisters & Proverbs** subject card (the 13th topic). This is an original English-language pronunciation and figurative-language workshop with **8 interactive activities × 3 difficulty levels = 24 challenges/badges**.

## Activities and learning outcomes

1. **Tongue Twister Studio** · Read, listen, repeat, optionally record yourself and play back your own English; self-attest that you spoke aloud. Clear speech is more important than speed.
2. **Sound Detective** · Listen to 5 short words per level and choose the matching spelling among three similar sounds. If the computer has no voice, the word can be revealed and practised as spelling.
3. **Tongue Twister Train** · Reorder four alliterative phrases per level, using actual drag-and-drop or click/tap. Remove incorrect tiles and try again.
4. **Missing Word Theatre** · Listen/read and fill four missing-word sentences per level, focusing on repeated sounds and meaningful word choices.
5. **Proverb Memory** · Match four, six or eight traditional proverbs with their figurative explanations (8/12/16 cards).
6. **Royal Proverb Post** · Drag/tap four, six or eight proverb cards into meaning categories, such as Teamwork, Planning, Honesty and Learning.
7. **Say It in Real Life** · Apply common proverbs to four original short stories per level (12 situations total), explaining which advice fits best.
8. **Create & Perform** · Write an original tongue twister, choose a genuine English proverb and write a contextual example. The writing requirement grows from 25 to 35 to 50 words by level. Speak aloud and self-review. Optional browser voice recording.

Source data contains **12 newly written tongue twisters and 12 common traditional proverbs**, each with clear English explanations and example contexts. Sound tasks are differentiated: e.g. /s/ vs /ʃ/, /θ/ vs /t/, consonant clusters and longer words. Proverb tasks distinguish literal and figurative language.

## User experience

- Original British-themed visuals and illustrations using static styled HTML/CSS (no flashing hero motion).
- Level selector: Starter, Explorer, Challenge; selectable on the topic home page and from within an activity.
- Professor Pip describes the learning goal **before** the game and what the pupil practised **after** it.
- Wrong answers provide useful feedback, with no countdown clocks.
- Keyboard/mouse and touchscreen click alternatives for all draggable tasks.
- Badges for each completed activity and level: 24 available; stored in browser `localStorage`.
- Read aloud uses browser speech synthesis, preferring an installed UK English voice. The browser may have no suitable English voice. Recording requires microphone permission and MediaRecorder support.
- Spoken performance is **not automatically judged** for accents or pronunciation. Completion of speaking activities relies on pupil self-attestation; teachers can listen if they choose.
- Microphone audio stays in a temporary local object URL, is never uploaded and is removed when progressing/navigating. Pupil writing is not saved with badges and should be copied or downloaded before leaving.
- Shared browser profiles also share local badges.

## Quality assurance

- Programmatically opened and completed **all 24 activity × level combinations**, checking badge persistence.
- Tested Sound Detective with incorrect and correct choices, and read-aloud British English voice selection.
- Tested all Tongue Twister Train arrangements, missing-word challenges, proverb memory pairings, proverb categorisation, and real-life situations.
- Tested drag-and-drop for word trains and sorting; direct tapping remains available on touchscreens and Chromebooks.
- Simulated microphone permission, start, stop, playback, stream track cleanup and object URL revocation.
- Tested that the Create & Perform task cannot award an empty, unreviewed submission.
- Verified all GitHub repository content and JavaScript syntax, plus the topic link in the 5.D home grid.
- **Not tested on an actual school Chromebook**: speech quality and permission prompts, live public GitHub Pages visual rendering and download UX. Check these directly on a student machine.

## Sources and pedagogical inspiration

- British Council LearnEnglish Kids: [Tongue Twisters](https://learnenglishkids.britishcouncil.org/fun-games/tongue-twisters)
- British Council: [Pronunciation Activities](https://learnenglishkids.britishcouncil.org/parents/helping-your-child/pronunciation-activities)
- British Council TeachingEnglish: [Proverbs and Idioms](https://www.teachingenglish.org.uk/teaching-resources/teaching-secondary/activities/intermediate-b1/proverbs-and-idioms)
- Cambridge Dictionary: [A stitch in time saves nine](https://dictionary.cambridge.org/dictionary/english/stitch-in-time-saves-nine)

All new tongue twister sentences, short scenarios, explanatory feedback and game implementations are original. Standard traditional proverbs are used for their established cultural meaning.
