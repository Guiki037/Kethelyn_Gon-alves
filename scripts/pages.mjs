// Copia dist/ para docs/ (pasta que o GitHub Pages publica) e cria o .nojekyll.
import { cp, rm, writeFile } from 'node:fs/promises';
await rm('docs', { recursive: true, force: true });
await cp('dist', 'docs', { recursive: true });
await writeFile('docs/.nojekyll', '');
console.log('  ✓ docs/ atualizado para o GitHub Pages');
