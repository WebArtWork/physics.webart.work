# For the teacher of physics who checks the lessons

All 171 lessons and 240 questions are drafts written by AI. The 30 lessons that have questions come first: they cover the main topics of НМТ. When a lesson is right, add it to `src/app/feature/theory/theory.reviews.ts`. Every calculation in the questions was solved again, but the writers were least sure of these places:

| Lesson | Check |
|---|---|
| 012 Uniformly accelerated motion | Questions 5 and 8 assume that the body does not turn back |
| 018 Circular motion | Frequency is f in English and ν in Ukrainian |
| 036 Moment of force | The moment is τ in English and M in Ukrainian; «ньютон-метр» |
| 054 Archimedes' principle | The gap accepts both «архімедовою» and «виштовхувальною» |
| 064 Isoprocesses | T = t + 273, not 273,15 |
| 081 Heat engines | The wording of question 3 (an engine without friction) |
| 100 Work and power of current | The price of a kilowatt-hour in question 7 |
| 156 Photoelectric effect | «червона межа» in question 2, «порогова частота» in the lesson; the saturation current in question 6 is not named in the lesson |

Some formulas in the Ukrainian lessons have Cyrillic indexes (for example pнас, vгр). Check that they read well.
