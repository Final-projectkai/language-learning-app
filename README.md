# Language Learning App

## Project overview

This project is about creating a language-learning app. It is a class project being developed by a team of three: you and two partners.

## Purpose

The app will support people who want to learn a language. The team will decide which language, learners, learning activities, and features to focus on as the project develops.

## Project status

This is an early project folder. The specific requirements and design have not been decided yet.

## Vietnamese learning app

The current implementation is a beginner-friendly web app for learning Vietnamese. It includes everyday vocabulary with English meanings and pronunciation hints, offline Vietnamese speech playback, flashcards, five-question quizzes with typed or multiple-choice answers, short conversations, and progress saved in the browser.

The Lessons view covers greetings, introductions, numbers one through ten, food, family, and everyday expressions. Each vocabulary item includes its English meaning, an approximate pronunciation guide, and an example sentence. Quiz answers ignore letter case and extra whitespace while preserving Vietnamese accents.

### Run locally

Serve this folder locally before opening it so the offline voice worker can load. On Windows, double-click `start-app.bat`; it opens the app in your browser and starts the local server. Keep the console window open while you use the app, and press Ctrl+C in that window to stop the server. If Python is installed, you can instead run:

```sh
python -m http.server 8000
```

With Python, visit `http://localhost:8000`. The bundled voice data is about 2.5 MB and loads when you first use pronunciation; speech is then synthesized locally. No phrase text is sent to a speech service. Learning progress is stored in the browser's local storage and is not synced between devices. Pronunciation spellings are approximate guides; Vietnamese tones and regional accents may differ. The app includes eSpeak NG under GPL-3.0-or-later; see `LICENSE` and `THIRD_PARTY_NOTICES.md`.
