import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const frames = process.argv.slice(2).map(Number);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const chromiumOptions = {gl: 'swangle'};
const composition = await selectComposition({serveUrl, id: 'Alerta', browserExecutable, chromiumOptions});
for (const fr of frames) {
  await renderStill({composition, serveUrl, output: `check/st_${fr}.png`, frame: fr, browserExecutable, chromiumOptions, scale: 0.5});
  console.log('ok', fr);
}
