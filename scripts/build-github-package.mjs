import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const root = process.cwd();
const stageDir = path.join(root, '.github-export-tmp');
const imgDir = path.join(stageDir, 'images');

fs.rmSync(stageDir, { recursive: true, force: true });
fs.mkdirSync(imgDir, { recursive: true });

// Copy the 6 official images with clean GitHub-friendly filenames
const imageMap = [
  ['src/assets/images/torta_banano_natural_1796865992962.jpg', 'torta-banano-nueces.jpg'],
  ['src/assets/images/torta_zanahoria_1796862760800.jpg', 'torta-zanahoria.jpg'],
  ['src/assets/images/torta_naranja_amapola_v2_1796862797492.jpg', 'torta-naranja-amapola.jpg'],
  ['src/assets/images/torta_coco_1796862761639.jpg', 'torta-coco.jpg'],
  ['src/assets/images/torta_negra_envinada_1796862766260.jpg', 'torta-negra-envinada.jpg'],
  ['public/assets/aistudio/Gemini_Generated_Image_h9e5i0h9e5i0h9e5_8ac2dfd9.jpeg', 'informacion-nutricional.jpg'],
];

for (const [srcRel, destName] of imageMap) {
  fs.copyFileSync(path.join(root, srcRel), path.join(imgDir, destName));
}

// Read the generated standalone HTML and replace the 6 embedded data URIs with clean relative paths
let html = fs.readFileSync(path.join(root, 'public/Rubi_Portafolio_Comercial.html'), 'utf8');

function toDataUri(relPath) {
  const buf = fs.readFileSync(path.join(root, relPath));
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

for (const [srcRel, destName] of imageMap) {
  const uri = toDataUri(srcRel);
  html = html.split(uri).join(`images/${destName}`);
}

fs.writeFileSync(path.join(stageDir, 'index.html'), html, 'utf8');

const readme = `# Portafolio Comercial — Rubi Pasteles y Cupcakes

Sitio web estático listo para publicar en **GitHub Pages**.

## Estructura de archivos

- \`index.html\` — Página principal interactiva (catálogo, etiqueta nutricional, plan mayorista B2B y programa de embajadores).
- \`images/\` — Las 5 fotografías oficiales de sabor y la etiqueta de información nutricional.

## Cómo publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo \`rubi-portafolio\`).
2. Sube el archivo \`index.html\` y la carpeta \`images/\` a la rama \`main\`.
3. En el repositorio, ve a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**, rama \`main\`, carpeta \`/ (root)\` y guarda.
5. En 1–2 minutos tu sitio estará disponible en \`https://tu-usuario.github.io/rubi-portafolio/\`.
`;

fs.writeFileSync(path.join(stageDir, 'README.md'), readme, 'utf8');

const zipOut = path.join(root, 'public/Rubi_GitHub_Pages.zip');
if (fs.existsSync(zipOut)) fs.unlinkSync(zipOut);

execSync(
  `python3 -c "import os, zipfile; z=zipfile.ZipFile('${zipOut}','w',zipfile.ZIP_DEFLATED); [z.write(os.path.join(r,f), os.path.relpath(os.path.join(r,f),'${stageDir}')) for r,_,fs in os.walk('${stageDir}') for f in fs]; z.close()"`,
  { stdio: 'inherit' },
);

const indexSizeKb = (fs.statSync(path.join(stageDir, 'index.html')).size / 1024).toFixed(1);
const zipSizeMb = (fs.statSync(zipOut).size / (1024 * 1024)).toFixed(2);
console.log(`GitHub index.html: ${indexSizeKb} KB | ZIP: ${zipSizeMb} MB`);

// Verify JS syntax in the clean index.html
const match = html.match(/<script>([\s\S]*)<\/script>/);
if (!match) throw new Error('No script block found');
new Function(match[1]);
console.log('GitHub index.html JS syntax OK!');

// Also save a clean copy of index.html to public/github-index.html for reference, then clean temp dir
fs.copyFileSync(path.join(stageDir, 'index.html'), path.join(root, 'public/index_github.html'));
fs.rmSync(stageDir, { recursive: true, force: true });
