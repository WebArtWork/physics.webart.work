# Physics

https://physics.webart.work: lessons in English and Ukrainian with practice questions. An app of
[EduDB](https://edudb.webart.work), moved onto the shell of `@wawjs/create-edu-app`.

- **Lessons**: 171 theories in 18 topics, a short and a detailed version of each, study marks, print pages.
- **Practice**: 30 of the lessons, the main topics of НМТ, have 8 questions each. Rounds by topic or mixed, a rating, ranks, a day streak, and missed questions that come back after 1, 3
  and 7 days. **Climb** is an endless stream near your rating.
- **World**: a 3D hall with a room for every topic, with the lessons that have questions.
- **Report or ask** next to every lesson and answer writes to the people of the app on EduDB.

Progress is kept in the browser. Classes and races are not in the starter.

## Working on it

`npm install`, then `npm run theories:import` and `npm start`.

| Command | What it does |
|---|---|
| `npm run theories:lint -- <files>` | Checks single lesson or question files while you write them. |
| `npm run theories:import` | Turns `content` into the data of the app. Run it after every edit of `content`. |
| `npm run check:practice` | Checks every question and every generated problem. |
| `npm run build:seo` | Import, production build into `dist/app/browser`, sitemap, and checks of the built pages. |

A push to `master` deploys to GitHub Pages. The formats of lessons and questions are in the
[README of @wawjs/edu-content](https://github.com/WebArtWork/edu-packages/tree/master/packages/edu-content).

## Adding questions to more lessons

Add `content/questions/NNN.md` with 8 questions and run `npm run check:practice`. The lesson then appears in Practice,
Climb and the World by itself.

## Appearance

Physics keeps its own look: Interior light and Ember dark themes (`src/styles/_physics*.scss`, notes in
`.better-design/app-review.md`).

License: GPL-3.0-or-later.
