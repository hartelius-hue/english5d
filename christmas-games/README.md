# Santa's Christmas Game Arcade · English Universe 5.D

**Published route:** https://hartelius-hue.github.io/english5d/christmas-games/

Ten original interactive games with English-language learning tasks designed for Year 5 pupils. Available through the **Christmas Adventures** area (the existing `christmas-escape.html` page) and through **10 Christmas Games** on the English 5.D homepage.

## The ten games

| # | Game | Gameplay | English learning |
|---|---|---|---|
| 1 | Gingerbread Maze | Keyboard/button labyrinth; avoid moving snow gremlin; choose the right word | Five contextual synonyms, antonyms and definitions |
| 2 | Rooftop Rescue | Ladder-and-rooftop platform adventure; arrow keys and jumps; collect gift checkpoints | Four grammar problems: past simple, subject–verb agreement, first/second conditional |
| 3 | Christmas Crossword | Genuine interlocking grid with eight Across/Down words and numbered clues | Definitions, vocabulary and spelling |
| 4 | Snowflake Word Hunt | Fifteen-by-fifteen letter grid; choose word endpoints; then solve a word meaning | Eight words and eight meaning questions |
| 5 | Christmas Memory | Twelve cards, six paired phrases and meanings | English collocations |
| 6 | North Pole Jigsaw | Nine-piece picture; drag-and-drop or click two tiles to swap; subsequent story question | Visual logic, reading and inference |
| 7 | Reindeer Spellstorm | Build words by clicking scrambled letter tiles; British English speech synthesis optional | Eight longer words; orthographic accuracy and context |
| 8 | Parcel Sorting Depot | Twelve sentences routed to tense-category parcel bins | Past simple, present continuous, future with `going to` |
| 9 | Secret Carol Cipher | Decode six Caesar-shifted English messages | Spelling, sentence semantics and grammatical explanation |
| 10 | Christmas Detective | Six connected clues with multiple-choice evidence checks | Close reading, inference, grammar and reasons |

## Navigation and controls

- Every game has an introductory learning goal, progress indicator, hint/explanation and restart button.
- **Maze:** arrows or WASD, or the on-screen arrows. Incorrect word tiles can be passed; snow gremlin collisions cost a heart. No timer or permanent loss.
- **Rooftop:** left/right to run, up/down to climb ladders, Space to jump; on-screen equivalents are available. Four gift checkpoints precede the exit.
- **Crossword:** select a numbered Across or Down clue and type an answer.
- **Word hunt:** click the beginning and end of a word in a straight line. Choose its meaning to finish that find.
- **Jigsaw:** drag tiles or click any two to swap them. An optional full-image hint supports pupils who need help.
- Other games use straightforward accessible buttons and/or text fields.

## Content and pedagogy

All stories, clues and puzzles were written specifically for this portal. Questions involve meaningful English language skills and formative feedback, rather than winning purely by speed or choosing fixed answer positions. Wordsearch requires semantic knowledge **after** finding the letters; the jigsaw requires reading comprehension **after** solving the image. Some tasks offer hints, but the game completion star is not a summative proficiency assessment.

All image assets are original vector artwork or simple emoji; no trademarked videogame assets, characters, maps or music are used. Visual mechanics are inspired by familiar maze/platform puzzle genres without copying commercial games.

## Privacy and platform

- Pure HTML, CSS and JavaScript hosted statically on GitHub Pages; no external login or backend.
- Only completed-game stars are saved to browser `localStorage`.
- Typed answers and game movements are not uploaded or saved in progress data.
- Browser speech synthesis is optional; the voice/quality differs between Chromebooks.
- The artwork is static, with reduced-motion styling and without flashing/autoplay animation.
- On a shared Chromebook profile, local stars can be shared across pupils.

## File structure

- `index.html` — navigation and page shell
- `data.js` — ten original game question banks
- `app.js` — state machine and interactive mechanics
- `style.css` — responsive Christmas artwork and controls
- `assets/snowy-village.svg` — original vector image for the 3×3 jigsaw

## Verification

The full set of **ten games** was loaded with a simulated browser environment. Correct-answer paths were followed to completion in all game types:

- Maze: all five semantic clues, including traversal past a wrong word
- Rooftop: four gift checkpoints, ladder and jump movement, and final exit
- Crossword: eight answers and completion star
- Word Hunt: all eight words and eight meanings
- Memory: all six matching pairs
- Jigsaw: image puzzle and follow-up inference
- Spelling: all eight words
- Sorting: all twelve parcels
- Cipher: all six secret phrases
- Detective: all six inference cases

Additional tests checked incorrect-answer handling, support hints, keyboard navigation hooks, jigsaw drag/drop swaps and valid stylesheet braces. Repository files and integration links were verified by the GitHub connector. **The public GitHub Pages route and the visual/audio rendering on a physical Chromebook could not be independently verified here**; check the deployed page and audio in Chrome after publication.

