import { Rank } from '@wawjs/edu-practice';

/** The way from watching nature to explaining it. A learner starts at 1000; questions are rated 1200, 1500 and 1800 by level. */
export const RANKS: Rank[] = [
	{ name: 'Observer', nameUa: 'Спостерігач', from: 0 },
	{ name: 'Lab assistant', nameUa: 'Лаборант', from: 1100 },
	{ name: 'Experimenter', nameUa: 'Експериментатор', from: 1250 },
	{ name: 'Engineer', nameUa: 'Інженер', from: 1450 },
	{ name: 'Researcher', nameUa: 'Дослідник', from: 1650 },
	{ name: 'Physicist', nameUa: 'Фізик', from: 1850 },
];
