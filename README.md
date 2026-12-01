# Language Learning App

## Project overview

This project is about creating a language-learning app. It is a class project being developed by a team of three: you and two partners.

## Purpose

The app will support people who want to learn a language. The team will decide which language, learners, learning activities, and features to focus on as the project develops.

## Project status

This is an early project folder. The specific requirements and design have not been decided yet.

## Vietnamese learning app

The current implementation is a beginner-friendly, dependency-free web app for learning Vietnamese. It includes everyday vocabulary with English meanings and pronunciation hints, browser speech playback when available, flashcards, five-question quizzes with typed or multiple-choice answers, short conversations, and progress saved in the browser.

The Lessons view covers greetings, introductions, numbers one through ten, food, family, and everyday expressions. Each vocabulary item includes its English meaning, an approximate pronunciation guide, and an example sentence. Quiz answers ignore letter case and extra whitespace while preserving Vietnamese accents.

### Run locally

Open `index.html` in a modern browser, or serve this folder locally:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`. Learning progress is stored in the browser's local storage and is not synced between devices. Pronunciation spellings are approximate guides; audio playback requires a Vietnamese voice installed in the browser.
