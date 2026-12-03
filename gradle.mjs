// Cross-platform gradle wrapper runner (Windows / macOS / Linux)
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
const win = process.platform === 'win32';
const cmd = win ? 'gradlew.bat' : './gradlew';
const r = spawnSync(cmd, process.argv.slice(2), { cwd: resolve('android'), stdio: 'inherit', shell: win });
process.exit(r.status ?? 1);
