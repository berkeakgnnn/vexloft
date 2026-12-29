// node scripts/cephe/render.mjs <scene.py> [args for the scene]   draws one facade picture with Blender. Runs on Windows and Mac. Where the vexloft-studio (or old vexloft-3d) folder stands next to this one, it waits for its turn on the graphics card first.
import { spawn } from 'node:child_process'; import { existsSync, readdirSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url'; import { homedir } from 'node:os';
const D = path.dirname(fileURLToPath(import.meta.url)), [sahne, ...arg] = process.argv.slice(2), Q = ['vexloft-studio', 'vexloft-3d'].map(d => path.join(homedir(), 'projects', d, 'tools/gpu-sira.mjs')).filter(existsSync), WIN = process.platform === 'win32';
// on the Mac the old folder holds the queue the other sessions use, on Windows only vexloft-studio exists
const SIRA = process.env.VX_SIRA || (WIN ? Q[0] : Q.at(-1));
function blender() {
  if (process.env.BLENDER || !WIN) return process.env.BLENDER || 'blender';
  const K = path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Blender Foundation'), v = existsSync(K) && readdirSync(K).find(x => /5\.2/.test(x));
  if (!v) throw new Error('Blender 5.2 yok: winget install --id BlenderFoundation.Blender --version 5.2.3 -e'); return path.join(K, v, 'blender.exe');
}
if (SIRA) { const { sira } = await import(pathToFileURL(SIRA)); await sira(`site: ${sahne} ${arg.join(' ')}`.slice(0, 70), { kare: 1 }); }
const p = spawn(blender(), ['-b', '--factory-startup', '--python-exit-code', '1', '--python', path.join(D, sahne), '--', ...arg], { cwd: D });
let son = ''; const al = b => { son = (son + b).slice(-6000); for (const l of b.toString().split('\n')) if (/^BITTI|Error|error:|Traceback|line \d+/.test(l)) console.log(l.slice(0, 300)); }; p.stdout.on('data', al); p.stderr.on('data', al);
process.on('SIGTERM', () => p.kill()); process.on('SIGINT', () => p.kill()); p.on('exit', k => { if (k) console.log(son.slice(-900)); process.exit(k ?? 1); });
