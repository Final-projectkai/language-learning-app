# Language Learning App

## Project overview

This project is about creating a language-learning app. It is a class project being developed by a team of three: you and two partners.

## Purpose

The app will support people who want to learn a language. The team will decide which language, learners, learning activities, and features to focus on as the project develops.

## Project status

This is an early project folder. The specific requirements and design have not been decided yet.

## Vietnamese learning app

The current implementation is a beginner-friendly web app for learning Vietnamese. It includes 50 themed lessons, 1,000 vocabulary words and flashcards, 20-question quizzes drawn from the full vocabulary, 25 mini-conversations, Vietnamese speech audio, and progress saved in the browser. The vocabulary deck also includes number practice from 11 to 706.

### Open the app online

Visit the [Vietnamese Learning App](https://final-projectkai.github.io/language-learning-app/open-app/). The `open-app` folder provides a shortcut to the app hosted with GitHub Pages.

The Lessons view covers greetings, introductions, numbers, food, family, everyday expressions, colors, days, weather, places, transportation, shopping, actions, feelings, restaurants, hotels, home, nature, daily routines, health, fruit, vegetables, clothes, body parts, school, jobs, hobbies, sports, music, technology, chores, cooking, seasons, city services, money, travel, directions, polite phrases, and more. Each vocabulary item includes its English meaning, an approximate pronunciation guide, and an example sentence. Quiz answers ignore letter case and extra whitespace while preserving Vietnamese accents.

### Run locally

On Windows, double-click `start-app.vbs` to open the app in your default browser. It opens directly from the folder and does not leave a console window running. `start-app.bat` is also available as a launcher.

Speaker buttons try Google Translate's Vietnamese text-to-speech service first, then fall back to your browser's speech voice if the audio cannot play. Google audio requires internet and sends the selected Vietnamese phrase to Google; browser fallback quality depends on installed voices, and a Vietnamese voice may need to be installed in your browser or operating system. Learning progress is stored in the browser's local storage and is not synced between devices. Pronunciation spellings are approximate guides; Vietnamese tones and regional accents may differ. Legacy eSpeak NG files remain in `vendor/espeakng` but are no longer loaded by the app; see `LICENSE` and `THIRD_PARTY_NOTICES.md`.
