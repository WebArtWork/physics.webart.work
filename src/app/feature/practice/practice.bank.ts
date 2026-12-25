import { createBank } from '@wawjs/edu-practice';
import { THEORY_INDEX } from '../theory/theory.catalog';
import { TEMPLATES } from './practice.templates';

/** Every problem the app can ask: picks, rebuilds and lines up races (see @wawjs/edu-practice). */
export const BANK = createBank(TEMPLATES);

const _WITH_QUESTIONS = new Set(TEMPLATES.map((template) => template.theory));

/** The lessons that have questions. The rest are for reading only until their questions are written. */
export const PRACTICE_THEORIES = THEORY_INDEX.filter((theory) => _WITH_QUESTIONS.has(theory.n));
