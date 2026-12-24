import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const viteCli = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');
const args = process.argv.slice(2);
const isBuild = args[0] === 'build';
const maxAttempts = isBuild ? 5 : 1;

const env = { ...process.env };
for (const name of ['ROLLDOWN_WORKER_THREADS', 'ROLLDOWN_MAX_BLOCKING_THREADS', 'RAYON_NUM_THREADS']) {
	if (env[name] === undefined) env[name] = '1';
}

function isNativeCrash(code) {
	return code === -1073741819 || code === 3221225477;
}

function runVite() {
	return new Promise((resolve) => {
		const child = spawn(process.execPath, [viteCli, ...args], {
			stdio: 'inherit',
			env,
			cwd: root
		});

		child.on('exit', (code, signal) => {
			if (signal) {
				resolve(1);
				return;
			}
			resolve(code ?? 1);
		});
	});
}

let exitCode = 1;
for (let attempt = 1; attempt <= maxAttempts; attempt++) {
	exitCode = await runVite();
	if (exitCode === 0 || !isBuild || !isNativeCrash(exitCode) || attempt === maxAttempts) {
		break;
	}
	console.error(`Vite build crashed with a native access violation (attempt ${attempt}/${maxAttempts}). Retrying...`);
}

process.exit(exitCode);
