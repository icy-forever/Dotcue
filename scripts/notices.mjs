// Create readable notices outside app.asar. Stop the build if a license is missing.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'out/notices';
mkdirSync(dir, { recursive: true });
for (const filename of ['LICENSE', 'THIRD_PARTY.md', 'licenses/LGPL-3.0.txt']) {
  copyFileSync(filename, join(dir, filename.split('/').pop()));
}
const notes = ['Dotcue | Third-party package licenses'];
for (const name of ['electron','react','react-dom','scheduler','zod','koffi','mp4-muxer','node-gyp-build','uiohook-napi']) {
  const root = join('node_modules', name);
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  const file = name === 'koffi' ? 'LICENSE.txt' : 'LICENSE';
  notes.push(name + ' ' + pkg.version + ' | ' + pkg.license, readFileSync(join(root, file), 'utf8').trim());
}
writeFileSync(join(dir, 'packages.txt'), notes.join('\n\n') + '\n');
const build = execFileSync('resources/ffmpeg/ffmpeg.exe', ['-version'], { encoding: 'utf8', windowsHide: true });
writeFileSync(join(dir, 'ffmpeg-build.txt'), build);
