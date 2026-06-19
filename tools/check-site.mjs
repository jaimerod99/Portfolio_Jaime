import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const css = readFileSync(join(root, 'assets/css/styles.css'), 'utf8');
const js = readFileSync(join(root, 'assets/js/main.js'), 'utf8');

const requiredFiles = [
  'index.html',
  'assets/css/styles.css',
  'assets/js/main.js',
  'assets/img/jaime-photo-card.png',
  'assets/img/jaime-photo.jpg',
  'assets/img/favicon.svg',
  'assets/img/og-image.svg',
  'assets/docs/jaime-rodriguez-gachs-cv.pdf',
  'assets/docs/portfolio-jaime-rodriguez-gachs.pdf',
  'site.webmanifest',
  'robots.txt'
];

const requiredText = [
  'Jaime Rodríguez-Gachs',
  'Desarrollo aplicaciones web',
  'Red de Teatros de Castilla y León',
  'Laboratorio PHP',
  'Backend JavaScript',
  'Django y aplicaciones web',
  'Spring Boot y APIs',
  'APIs y CRUD en .NET',
  'Angular de base a avanzado',
  'React y producto frontend',
  'Scripts y automatización',
  'jaimerodriguezgachs@gmail.com',
  'github.com/jaimerod99'
];

const missingFiles = requiredFiles.filter((file) => !existsSync(join(root, file)));
if (missingFiles.length) {
  console.error('Faltan archivos:', missingFiles.join(', '));
  process.exit(1);
}

const missingText = requiredText.filter((text) => !html.includes(text));
if (missingText.length) {
  console.error('Falta contenido:', missingText.join(', '));
  process.exit(1);
}

const brokenRefs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)]
  .map((match) => match[1])
  .filter((ref) => !ref.startsWith('http') && !ref.startsWith('mailto:') && !ref.startsWith('#'))
  .filter((ref) => !existsSync(join(root, ref)));

if (brokenRefs.length) {
  console.error('Referencias rotas:', brokenRefs.join(', '));
  process.exit(1);
}

if (!css.includes('.portrait__frame') || !css.includes('.projects-grid') || !css.includes('.contact-card')) {
  console.error('CSS incompleto: faltan bloques principales.');
  process.exit(1);
}

if (!js.includes('IntersectionObserver') || !js.includes('data-filter')) {
  console.error('JS incompleto: faltan filtros o animaciones.');
  process.exit(1);
}

console.log('OK: estructura, assets, PDF, CV, estilos y scripts comprobados.');
