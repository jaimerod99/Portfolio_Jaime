# Portfolio visual de Jaime Rodríguez-Gachs

Portfolio estático, responsive y sin dependencias externas. Mantiene el contenido del portfolio anterior, añade la foto de Jaime y replica el estilo visual oscuro/neón de la referencia aprobada.

## Estructura

```txt
portfolio-jaime-visual/
├─ index.html
├─ assets/
│  ├─ css/styles.css
│  ├─ js/main.js
│  ├─ img/
│  └─ docs/
│     ├─ jaime-rodriguez-gachs-cv.pdf
│     └─ portfolio-jaime-rodriguez-gachs.pdf
├─ tools/
│  ├─ static-server.mjs
│  ├─ check-site.mjs
│  └─ build-pdf.py
├─ package.json
├─ robots.txt
└─ site.webmanifest
```

## Probar en local

```bash
npm run check
npm start
```

Abrir:

```txt
http://localhost:4173
```

## Regenerar el PDF visual

El PDF incluido replica la imagen visual aprobada como una página vertical de portfolio.

```bash
npm run pdf
```

## Personalización rápida

- Textos y enlaces: `index.html`
- Estilos visuales: `assets/css/styles.css`
- Foto: `assets/img/jaime-photo-card.png`
- PDF visual: `assets/docs/portfolio-jaime-rodriguez-gachs.pdf`
