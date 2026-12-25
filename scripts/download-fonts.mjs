// Refreshes the self-hosted fonts in public/fonts (the @font-face rules live in public/fonts/fonts.css).
// LINE Seed Sans TH is not on Google Fonts, so every family comes from its Fontsource package on npm.
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const files = {
  'line-seed-sans-th': [
    ['files/line-seed-sans-th-thai-400-normal.woff2', 'line-seed-400.woff2'],
    ['files/line-seed-sans-th-thai-700-normal.woff2', 'line-seed-700.woff2'],
    ['LICENSE', 'lineseedsansth-OFL.txt'],
  ],
  'ibm-plex-sans-thai-looped': [
    ['files/ibm-plex-sans-thai-looped-thai-400-normal.woff2', 'plex-looped-thai-400.woff2'],
    ['files/ibm-plex-sans-thai-looped-latin-400-normal.woff2', 'plex-looped-latin-400.woff2'],
    ['files/ibm-plex-sans-thai-looped-thai-600-normal.woff2', 'plex-looped-thai-600.woff2'],
    ['files/ibm-plex-sans-thai-looped-latin-600-normal.woff2', 'plex-looped-latin-600.woff2'],
    ['LICENSE', 'ibmplexsansthailooped-OFL.txt'],
  ],
  kanit: [
    ['files/kanit-latin-600-normal.woff2', 'kanit-latin-600.woff2'],
    ['LICENSE', 'kanit-OFL.txt'],
  ],
}

const dir = mkdtempSync(join(tmpdir(), 'horcare-fonts-'))
try {
  writeFileSync(join(dir, 'package.json'), '{"private":true}')
  execFileSync('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', ...Object.keys(files).map((f) => '@fontsource/' + f)], {
    cwd: dir,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })
  for (const [family, list] of Object.entries(files))
    for (const [from, to] of list) copyFileSync(join(dir, 'node_modules/@fontsource', family, from), join('public/fonts', to))
} finally {
  rmSync(dir, { recursive: true, force: true })
}
console.log('Fonts refreshed in public/fonts')
