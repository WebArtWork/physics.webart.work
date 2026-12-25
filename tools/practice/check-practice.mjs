// Checks every question with its options in several orders, and thousands of problems made by code. Run: npm run check:practice
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkQuestions, checkRounds, checkTemplates } from '@wawjs/edu-practice/testing';
import { build } from 'esbuild';

/** How many questions a theory with practice needs. The other theories are for reading only. */
const PER_THEORY = 8;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const json = async (file) => JSON.parse(await readFile(path.join(root, file), 'utf8'));
const dir = await mkdtemp(path.join(root, 'node_modules/.check-practice-'));
const outfile = path.join(dir, 'templates.mjs');
try {
	await build({
		entryPoints: [path.join(root, 'src/app/feature/practice/practice.templates.ts')],
		outfile,
		bundle: true,
		format: 'esm',
		platform: 'node',
		logLevel: 'error',
	});
	const { GENERATED, TEMPLATES } = await import(pathToFileURL(outfile).href);
	const all = await json('src/data/practice/questions.json');
	const lessons = new Set((await json('src/data/theory/theories-index.json')).map(({ n }) => n));
	const lost = all.find(({ theory }) => !lessons.has(theory));
	if (lost) throw new Error(`${lost.id}: there is no theory ${lost.theory}`);
	const { questions } = checkQuestions(all, {
		theories: [...new Set(all.map(({ theory }) => theory))],
		perTheory: PER_THEORY,
	});
	const { problems } = GENERATED.length ? checkTemplates(GENERATED) : { problems: 0 };
	const { rounds } = checkRounds(TEMPLATES);
	console.log(`Checked ${questions} questions, ${problems} generated problems and ${rounds} races.`);
} finally {
	await rm(dir, { recursive: true, force: true });
}
