/**
 * Patches vite-plugin-electron to wrap the Windows `taskkill` call
 * in a try/catch, suppressing the harmless "process not found" error
 * that appears when Electron exits cleanly before the plugin can kill it.
 */
import fs from 'node:fs';
import path from 'node:path';

const filesToPatch = [
  'node_modules/vite-plugin-electron/dist/index.mjs',
  'node_modules/vite-plugin-electron/dist/index.js',
];

const unsafePattern = /function treeKillSync\(pid\)\s*\{[\s\S]*?if\s*\(process\.platform\s*===\s*"win32"\)\s*\{\s*cp\.execSync\(`taskkill \/pid \$\{pid\} \/T \/F`\);/;

const safeReplacement = `function treeKillSync(pid) {
  if (process.platform === "win32") {
    try { cp.execSync(\`taskkill /pid \${pid} /T /F\`, { stdio: 'ignore' }); } catch {}`;

let patchedCount = 0;

for (const file of filesToPatch) {
  const fullPath = path.resolve(file);
  if (!fs.existsSync(fullPath)) {
    continue;
  }
  let content = fs.readFileSync(fullPath, 'utf8');
  if (content.includes("stdio: 'ignore'")) {
    continue;
  }
  const updated = content.replace(unsafePattern, safeReplacement);
  if (updated !== content) {
    fs.writeFileSync(fullPath, updated, 'utf8');
    patchedCount++;
  }
}

if (patchedCount > 0) {
  console.log(`[patch] Patched ${patchedCount} vite-plugin-electron file(s) to suppress taskkill noise.`);
} else {
  console.log('[patch] vite-plugin-electron already patched or not found.');
}
