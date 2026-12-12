# English Quest — Part 1

A Class 9 English learning RPG scaffold built with HTML, CSS and vanilla JavaScript.

## Run locally
Open `index.html` in a modern browser. For best results, use VS Code Live Server.

## Deploy to GitHub Pages
1. Create a GitHub repository.
2. Upload the contents of this folder (not the enclosing folder itself, if publishing from repository root).
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/ (root)`.
5. Save and wait for the published URL.

## Part 1 features
- Animated landing / registration screen
- Student name profile
- Dashboard with four learning worlds
- First world presented as available; later worlds shown locked
- Local browser profile persistence

## Important
Progress is currently saved in `localStorage`, so it stays on the same browser and device. It is not a cloud account or cross-device sync. Part 2 will add game mechanics and progress backup/export.

## Development sequence
Part 1: Core architecture (this build)
Part 2: XP, levels, hints, side quests and progress backup
Part 3: Lesson engine
Part 4: Quiz engine
Parts 5–8: Syllabus content
Part 9: Final examination
Part 10: Testing and deployment


## Part 3 — Learning Engine
- Reusable lesson renderer with section-by-section navigation.
- English and Roman Urdu explanation panels.
- Examples, tips, end-of-topic summaries and key vocabulary.
- World/topic library with locked "coming soon" topics.
- Topic completion awards 25 XP and persists in the student profile.
- World 1 / Parts of Speech (Introduction) is the first authored sample lesson.
- Topic names are organised from the supplied syllabus image; remaining lessons will be authored in later content stages.

## Part 4 — Quiz & Examination Engine
- 32 original MCQs for Parts of Speech — Introduction, spanning Easy, Medium and Hard.
- Four-option questions, question navigation, answer selection and progress tracking.
- Score report with a 70% pass threshold, full answer review and explanations.
- XP: 2 per correct answer plus 10 XP for passing.
- Quiz attempts, cumulative accuracy and latest topic score are saved in the student profile.
- Retakes supported; no negative marking is used.

## Part 5 — Grammar Content Expansion
- Added five bilingual enrichment lessons: Nouns, Pronouns, Verbs, Adjectives and Adverbs.
- Each lesson includes six teaching sections, examples, practical tips, bilingual summaries and vocabulary.
- Added 10 topic-specific MCQs per new lesson (50 new questions total), with explanations and difficulty levels.
- Kept the supplied 26-topic syllabus structure intact; these five are marked as grammar-enrichment lessons in World 1.
- Fixed dashboard integration issues: the profile statistics now target existing elements, and the duplicate world-entry handler no longer overrides lesson navigation.
- Progress percentage excludes the five enrichment lessons from the original 26-topic syllabus denominator.


## Part 6 — Grammar Kingdom: Tenses (All 12 Forms)

- Adds World 2 to the lesson library and makes it accessible from the dashboard.
- Adds a complete bilingual Tenses lesson with 14 guided sections.
- Covers Present, Past and Future Simple, Continuous, Perfect and Perfect Continuous.
- Includes sentence structures, affirmative/negative/question patterns, examples, signal words, since/for, and common errors.
- Adds a 36-question examination bank with answer explanations and Easy/Medium/Hard difficulty labels.
- Existing World 1 content and profile progress are retained.


## Part 7 — Conditional Sentences

- Makes Conditional Sentences the second available lesson in World 2.
- Adds 8 bilingual sections covering the purpose and parts of conditional sentences.
- Explains zero, first, second, third and mixed conditionals.
- Covers punctuation, clause order, unless, and common exam errors.
- Adds a 30-question topic examination with explanations and difficulty levels.


## Part 8 — Adverbs and Their Types

- Makes Adverbs and Their Types the third available lesson in World 2.
- Adds 8 bilingual lesson sections covering adverb definition and major types.
- Covers manner, time, place, frequency, degree, affirmation, negation and interrogative adverbs.
- Explains adjective/adverb differences and common confusing forms such as hard/hardly and late/lately.
- Adds a 35-question topic examination with explanations and difficulty levels.


## Part 9 — Adjectives and Their Types

- Makes Adjectives and Their Types the fourth available lesson in World 2.
- Adds 12 bilingual lesson sections covering adjective definition, quality, quantity, number, demonstrative, possessive, interrogative, distributive and proper adjectives.
- Explains positive, comparative and superlative degrees, irregular forms, adjective order, and adjective/adverb differences.
- Adds a 36-question examination bank with explanations and difficulty levels.
