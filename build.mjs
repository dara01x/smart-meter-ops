import { build } from 'esbuild';
import { rmSync, mkdirSync, copyFileSync, cpSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
for (const f of ['index.html', 'style.css', 'manifest.webmanifest', 'icon.svg', 'logo.svg']) copyFileSync(f, `dist/${f}`);
cpSync('fonts', 'dist/fonts', { recursive: true });
await build({ entryPoints: ['app.js'], bundle: true, minify: true, format: 'esm', target: 'es2020', outfile: 'dist/app.js' });
console.log('built dist/');
