import fs from 'fs';
import path from 'path';

const root = process.cwd();

function toDataUri(relPath, mime = 'image/jpeg') {
  const fullPath = path.join(root, relPath);
  const buf = fs.readFileSync(fullPath);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

const images = {
  banano: toDataUri('src/assets/images/torta_banano_natural_1796865992962.jpg'),
  zanahoria: toDataUri('src/assets/images/torta_zanahoria_1796862760800.jpg'),
  naranja: toDataUri('src/assets/images/torta_naranja_amapola_v2_1796862797492.jpg'),
  coco: toDataUri('src/assets/images/torta_coco_1796862761639.jpg'),
  negra: toDataUri('src/assets/images/torta_negra_envinada_1796862766260.jpg'),
  nutricion: toDataUri('public/assets/aistudio/Gemini_Generated_Image_h9e5i0h9e5i0h9e5_8ac2dfd9.jpeg'),
};

const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Portafolio Comercial — Rubi Pasteles y Cupcakes</title>
  <meta name="description" content="Portafolio comercial interactivo de Rubi Pasteles y Cupcakes: catálogo de 5 sabores artesanales de 70 g, información nutricional, Plan Mayorista B2B y Programa de Embajadores de Marca en pesos colombianos (COP)." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #FAFAFA;
      --surface: #FFFFFF;
      --surface-muted: #F4F3F1;
      --surface-tab: #EFECE8;
      --border: #E6E3DF;
      --border-strong: #DCD8D3;
      --ink: #1A1716;
      --ink-body: #4A433F;
      --ink-muted: #635B57;
      --accent: #7C1D5F;
      --accent-hover: #64154B;
      --accent-soft: rgba(124, 29, 95, 0.06);
      --warn-bg: #FEF8E7;
      --warn-border: #E9D8A6;
      --font-display: "Fraunces", Georgia, "Times New Roman", serif;
      --font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    *, *::before, *::after { box-sizing: border-box; }

    html {
      scroll-behavior: smooth;
      font-family: var(--font-sans);
      color: var(--ink);
      background: var(--bg);
      -webkit-font-smoothing: antialiased;
    }

    body {
      margin: 0;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.5;
    }

    h1, h2, h3, .font-display {
      font-family: var(--font-display);
      margin: 0;
      letter-spacing: -0.02em;
    }

    p { margin: 0; }
    a { color: inherit; text-decoration: none; }
    button { font-family: inherit; cursor: pointer; }
    img { max-width: 100%; display: block; }

    .tabular { font-variant-numeric: tabular-nums; }
    .container { max-width: 1152px; margin: 0 auto; padding: 0 20px; }
    @media (min-width: 640px) { .container { padding: 0 28px; } }

    /* Header */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 30;
      background: rgba(250, 250, 250, 0.95);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
    }
    .topbar-inner {
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }
    .brand {
      font-family: var(--font-display);
      font-size: 1.125rem;
      font-weight: 600;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .nav {
      display: none;
      align-items: center;
      gap: 28px;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--ink-muted);
    }
    .nav a { white-space: nowrap; transition: color 0.15s; }
    .nav a:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 4px; }
    @media (min-width: 768px) { .nav { display: flex; } }

    /* Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 40px;
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 0.8125rem;
      font-weight: 500;
      white-space: nowrap;
      border: 1px solid transparent;
      transition: background-color 0.15s, border-color 0.15s, color 0.15s, opacity 0.15s;
    }
    .btn-lg { min-height: 44px; padding: 10px 20px; font-size: 0.875rem; }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-primary:hover { background: var(--accent-hover); }
    .btn-dark { background: var(--ink); color: #fff; }
    .btn-dark:hover { background: #332E2C; }
    .btn-outline { background: var(--surface); border-color: var(--border-strong); color: var(--ink); }
    .btn-outline:hover { background: var(--surface-muted); }
    .btn-full { width: 100%; }
    .btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn:focus-visible, a:focus-visible, input:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    /* Sections */
    .section { padding: 48px 0; border-top: 1px solid var(--border); }
    .section-hero { padding: 40px 0 52px; border-top: none; }
    .section-muted { background: rgba(244, 243, 241, 0.62); }
    @media (min-width: 640px) {
      .section { padding: 64px 0; }
      .section-hero { padding: 52px 0 64px; }
    }

    .kicker { font-size: 0.75rem; font-weight: 500; color: var(--ink-muted); }
    .kicker-accent { font-size: 0.75rem; font-weight: 600; color: var(--accent); }
    .hero-title {
      margin-top: 8px;
      font-size: clamp(2rem, 3.6vw, 2.95rem);
      font-weight: 600;
      line-height: 1.12;
      text-wrap: balance;
    }
    .section-title {
      margin-top: 6px;
      font-size: clamp(1.5rem, 2.5vw, 1.95rem);
      font-weight: 600;
      line-height: 1.18;
      text-wrap: balance;
    }
    .lead {
      margin-top: 12px;
      font-size: 0.96875rem;
      line-height: 1.65;
      color: var(--ink-body);
      max-width: 72ch;
    }
    .section-head {
      display: flex;
      flex-direction: column;
      gap: 14px;
      justify-content: space-between;
    }
    @media (min-width: 768px) {
      .section-head { flex-direction: row; align-items: flex-end; }
    }

    /* Hero 2-col */
    .grid-12 { display: grid; grid-template-columns: 1fr; gap: 32px; margin-top: 32px; }
    @media (min-width: 1024px) {
      .grid-12 { grid-template-columns: repeat(12, minmax(0, 1fr)); align-items: stretch; }
      .col-6 { grid-column: span 6; }
      .col-7 { grid-column: span 7; }
      .col-5 { grid-column: span 5; }
    }

    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    @media (min-width: 640px) { .card-lg { padding: 30px; } }
    .card-muted { background: var(--surface-muted); }

    .hero-photo-wrap {
      aspect-ratio: 1 / 1;
      width: 100%;
      overflow: hidden;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: #EAE5DF;
      position: relative;
      cursor: zoom-in;
    }
    .hero-photo-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.25s ease;
    }
    .hero-photo-wrap:hover img { transform: scale(1.015); }

    /* Definition lists */
    .dl-list {
      margin: 20px 0 0;
      border-top: 1px solid var(--surface-tab);
      border-bottom: 1px solid var(--surface-tab);
      font-size: 0.875rem;
    }
    .dl-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 11px 0;
      border-top: 1px solid var(--surface-tab);
    }
    .dl-row:first-child { border-top: none; }
    .dl-row dt { color: var(--ink-muted); }
    .dl-row dd { margin: 0; font-weight: 500; text-align: right; }
    .dl-row dd.strong { font-weight: 600; }
    .dl-row dd.accent { font-weight: 600; color: var(--accent); }
    .dl-sub { padding-left: 16px; }

    /* Flavor thumbs */
    .thumbs {
      margin-top: 10px;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 10px;
    }
    .thumb-btn {
      background: transparent;
      border: 2px solid transparent;
      border-radius: 8px;
      padding: 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      transition: background-color 0.15s, border-color 0.15s;
    }
    .thumb-btn:hover { background: var(--surface-muted); }
    .thumb-btn.active { background: var(--accent-soft); border-color: var(--accent); }
    .thumb-img {
      aspect-ratio: 1 / 1;
      width: 100%;
      border-radius: 6px;
      overflow: hidden;
      background: #EAE5DF;
    }
    .thumb-img img { width: 100%; height: 100%; object-fit: cover; }
    .thumb-label {
      width: 100%;
      text-align: center;
      font-size: 0.6875rem;
      font-weight: 500;
      color: var(--ink-body);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .thumb-btn.active .thumb-label { color: var(--accent); }

    .actions-row {
      margin-top: 24px;
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .actions-row .btn-grow { flex: 1 1 200px; }

    /* Product Gallery Grid */
    .product-grid {
      margin-top: 32px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    @media (min-width: 640px) { .product-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (min-width: 1024px) { .product-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

    .product-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.2s ease;
    }
    .product-card:hover { transform: translateY(-2px); }
    .product-img-btn {
      padding: 0;
      border: none;
      background: #EAE5DF;
      aspect-ratio: 1 / 1;
      width: 100%;
      overflow: hidden;
    }
    .product-img-btn img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }
    .product-card:hover .product-img-btn img { transform: scale(1.02); }
    .product-body {
      padding: 20px;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .product-title { margin-top: 4px; font-size: 1.125rem; font-weight: 600; }
    .product-desc { margin-top: 8px; font-size: 0.875rem; color: var(--ink-body); line-height: 1.55; }
    .product-ideal { margin-top: 8px; font-size: 0.75rem; color: var(--ink-muted); line-height: 1.5; }
    .product-ideal strong { color: var(--ink); font-weight: 600; }
    .product-actions {
      margin-top: 18px;
      padding-top: 14px;
      border-top: 1px solid var(--surface-tab);
      display: flex;
      gap: 10px;
    }
    .product-actions .btn { flex: 1; }

    /* Tables */
    .table-wrap {
      margin-top: 28px;
      overflow-x: auto;
      background: var(--surface);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 640px;
      text-align: left;
      font-size: 0.875rem;
    }
    thead tr { border-bottom: 1px solid var(--border); }
    th {
      padding: 14px 16px;
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--ink-muted);
      white-space: nowrap;
    }
    td {
      padding: 15px 16px;
      border-top: 1px solid var(--surface-tab);
      white-space: nowrap;
    }
    tbody tr:first-child td { border-top: none; }
    tbody tr:hover { background: rgba(244, 243, 241, 0.55); }
    tbody tr.active-row { background: rgba(124, 29, 95, 0.045); }
    .td-right { text-align: right; }
    .td-bold { font-weight: 600; color: var(--ink); }
    .td-accent { font-weight: 600; color: var(--accent); }
    .row-tag { margin-left: 8px; font-size: 0.75rem; font-weight: 500; color: var(--accent); }

    /* Tabs / Segmented Controls */
    .tabs {
      display: inline-flex;
      background: var(--surface-tab);
      padding: 4px;
      border-radius: 8px;
      gap: 4px;
    }
    .tab-btn {
      border: none;
      background: transparent;
      color: var(--ink-muted);
      min-height: 34px;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 0.75rem;
      font-weight: 500;
      white-space: nowrap;
      transition: background-color 0.15s, color 0.15s;
    }
    .tab-btn:hover { color: var(--ink); }
    .tab-btn.active {
      background: var(--surface);
      color: var(--ink);
      box-shadow: 0 1px 2px rgba(0,0,0,0.06);
    }

    /* Preset pills / buttons */
    .presets { display: flex; flex-wrap: wrap; gap: 6px; }
    .preset-btn {
      min-height: 34px;
      padding: 6px 12px;
      border-radius: 6px;
      border: 1px solid var(--border-strong);
      background: var(--bg);
      color: var(--ink);
      font-size: 0.75rem;
      font-weight: 500;
      transition: background-color 0.15s, color 0.15s, border-color 0.15s;
    }
    .preset-btn:hover { background: var(--surface-muted); }
    .preset-btn.active { background: var(--accent); border-color: var(--accent); color: #fff; }

    /* Wholesale builder rows */
    .builder-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 0;
      border-top: 1px solid var(--surface-tab);
    }
    .builder-row:first-child { border-top: none; }
    .builder-info { display: flex; align-items: center; gap: 12px; min-width: 0; }
    .builder-thumb { width: 40px; height: 40px; border-radius: 6px; object-fit: cover; flex-shrink: 0; }
    .builder-name { font-size: 0.875rem; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .builder-sub { font-size: 0.75rem; color: var(--ink-muted); }
    .stepper { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
    .step-btn {
      width: 36px;
      height: 36px;
      border-radius: 6px;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--ink);
      font-size: 1rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .step-btn:hover { background: var(--surface-muted); }
    .step-val { width: 38px; text-align: center; font-size: 0.875rem; font-weight: 600; }

    /* Nutrition */
    .nutrition-frame {
      margin-top: 28px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px;
    }
    .nutrition-img-btn {
      display: block;
      width: 100%;
      padding: 0;
      border: none;
      background: #fff;
      cursor: zoom-in;
    }
    .nutrition-img-btn img {
      margin: 0 auto;
      width: 100%;
      max-width: 960px;
      border-radius: 8px;
    }
    .allergen-box {
      background: var(--warn-bg);
      border: 1px solid var(--warn-border);
      border-radius: 8px;
      padding: 16px;
      font-size: 0.875rem;
    }
    .allergen-box p + p { margin-top: 6px; font-size: 0.75rem; color: var(--ink-body); }

    /* Range slider & KPI strip */
    input[type="range"] {
      width: 100%;
      accent-color: var(--accent);
      margin-top: 10px;
      cursor: pointer;
    }
    .kpi-grid {
      margin-top: 24px;
      padding-top: 24px;
      border-top: 1px solid var(--surface-tab);
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }
    @media (min-width: 640px) { .kpi-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    .kpi-val {
      margin-top: 4px;
      font-family: var(--font-display);
      font-size: 1.55rem;
      font-weight: 600;
      color: var(--ink);
    }
    .kpi-val.accent { color: var(--accent); }

    .note { margin-top: 16px; font-size: 0.75rem; line-height: 1.6; color: var(--ink-body); }
    .note strong { color: var(--ink); }

    /* Footer */
    footer {
      background: var(--surface);
      border-top: 1px solid var(--border);
      padding: 32px 0;
    }
    .footer-inner {
      display: flex;
      flex-direction: column;
      gap: 16px;
      justify-content: space-between;
    }
    @media (min-width: 640px) {
      .footer-inner { flex-direction: row; align-items: center; }
    }
    .footer-meta { font-size: 0.875rem; color: var(--ink-muted); }
    .footer-meta strong { font-family: var(--font-display); color: var(--ink); }

    /* Modal Lightbox */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 60;
      background: rgba(20, 17, 16, 0.9);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-dialog {
      background: var(--surface);
      border-radius: 16px;
      max-width: 960px;
      width: 100%;
      max-height: 92vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
    }
    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 16px 20px;
      border-bottom: 1px solid var(--border);
    }
    .modal-body {
      padding: 20px;
      overflow: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }
    .modal-body img {
      max-height: 70vh;
      width: auto;
      max-width: 100%;
      border-radius: 10px;
    }
    .modal-caption {
      font-size: 0.875rem;
      color: var(--ink-body);
      text-align: center;
      max-width: 62ch;
    }
  </style>
</head>
<body>

  <!-- Top Navigation -->
  <header class="topbar">
    <div class="container topbar-inner">
      <a href="#catalogo" class="brand">Rubi Pasteles y Cupcakes</a>
      <nav class="nav" aria-label="Secciones principales">
        <a href="#catalogo">Catálogo</a>
        <a href="#galeria">Galería</a>
        <a href="#nutricion">Nutrición</a>
        <a href="#mayoristas">Mayoristas</a>
        <a href="#embajadores">Embajadores</a>
      </nav>
      <button type="button" class="btn btn-primary" id="btn-download-all-top">Descargar las 5 fotos</button>
    </div>
  </header>

  <main>
    <!-- Hero Showcase -->
    <section id="catalogo" class="section-hero">
      <div class="container">
        <p class="kicker">Línea de Snacks Artesanales · &ldquo;Productos artesanales con el toque casero.&rdquo; · Cali, Colombia</p>
        <h1 class="hero-title">Portafolio Comercial — Rubi Pasteles y Cupcakes</h1>
        <p class="lead">
          Snacks horneados artesanalmente en presentación individual sellada de 70 g (aprox.), sin conservantes artificiales. Diseñados para acompañarte en cualquier momento del día: entre clases en la universidad, antes o después de entrenar en el gimnasio, en pausas activas de oficina o como opción práctica y deliciosa para loncheras escolares.
        </p>

        <div class="grid-12">
          <div class="col-6">
            <div class="hero-photo-wrap" id="hero-photo-trigger" role="button" tabindex="0" aria-label="Ampliar fotografía del sabor seleccionado">
              <img id="hero-img" src="" alt="" />
            </div>
          </div>

          <div class="col-6 card card-lg">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;" class="kicker tabular">
                <span id="hero-meta"></span>
                <span style="font-weight:600;color:var(--ink);">Precio al público: $4.000 COP</span>
              </div>
              <h2 id="hero-title" style="margin-top:8px;font-size:1.75rem;font-weight:600;"></h2>
              <p id="hero-desc" style="margin-top:12px;font-size:0.9375rem;color:var(--ink-body);line-height:1.6;"></p>
              <p style="margin-top:10px;font-size:0.875rem;color:var(--ink-body);line-height:1.55;">
                <strong style="color:var(--ink);">Ideal para:</strong> <span id="hero-ideal"></span>
              </p>

              <dl class="dl-list tabular">
                <div class="dl-row">
                  <dt>Plan Mayorista (B2B)</dt>
                  <dd class="accent">Desde $2.000 COP / ud</dd>
                </div>
                <div class="dl-row">
                  <dt>Embajadores (Compra Directa)</dt>
                  <dd class="strong">Desde $3.200 COP / ud</dd>
                </div>
                <div class="dl-row">
                  <dt>Código Referidos (desde 5 uds)</dt>
                  <dd>Desde $3.500 COP / ud (-$200 a -$500)</dd>
                </div>
              </dl>

              <div style="margin-top:20px;">
                <p class="kicker">Seleccionar sabor del catálogo</p>
                <div class="thumbs" id="hero-thumbs"></div>
              </div>
            </div>

            <div class="actions-row">
              <button type="button" class="btn btn-lg btn-primary btn-grow" id="hero-download-btn">Descargar foto oficial</button>
              <button type="button" class="btn btn-lg btn-outline" id="hero-zoom-btn">Ampliar</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sección 1: Catálogo para Clientes -->
    <section id="galeria" class="section section-muted">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="kicker tabular">Sección 1 · Consumo directo · Precio al público: $4.000 COP por unidad (70 g aprox.)</p>
            <h2 class="section-title">Catálogo para clientes</h2>
          </div>
        </div>

        <div class="product-grid" id="product-grid"></div>

        <p class="note" style="margin-top:28px;">
          <strong>Recomendaciones de conservación:</strong> Mantener preferiblemente refrigerado y consumir en el menor tiempo posible después de destapar, garantizando así su frescura artesanal sin conservantes.
        </p>
      </div>
    </section>

    <!-- Información Nutricional -->
    <section id="nutricion" class="section">
      <div class="container">
        <div class="section-head">
          <div style="max-width:680px;">
            <p class="kicker tabular">Etiqueta nutricional · Tamaño de porción: 1/2 unidad (35 g) · Porciones por envase: 2</p>
            <h2 class="section-title">Información nutricional e ingredientes</h2>
            <p class="lead">
              Transparencia total en cada empaque individual sellado de 70 g (aprox.), elaborado sin conservantes artificiales y con 0 mg de grasa trans.
            </p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;flex-shrink:0;">
            <button type="button" class="btn btn-outline" id="btn-zoom-nutrition">Ampliar etiqueta</button>
            <button type="button" class="btn btn-dark" id="btn-download-nutrition">Descargar etiqueta</button>
          </div>
        </div>

        <div class="nutrition-frame">
          <button type="button" class="nutrition-img-btn" id="nutrition-img-trigger" aria-label="Ampliar etiqueta nutricional">
            <img id="nutrition-img" src="${images.nutricion}" alt="Etiqueta oficial de Información Nutricional e Ingredientes de Rubi Pasteles y Cupcakes" />
          </button>
        </div>

        <div class="grid-12">
          <div class="col-6 card">
            <div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
                <div>
                  <h3 style="font-size:1.125rem;font-weight:600;">Valores por porción</h3>
                  <p class="kicker" style="margin-top:2px;">Consulta rápida según tu porción de consumo</p>
                </div>
                <div class="tabs" role="tablist" aria-label="Referencia nutricional">
                  <button type="button" class="tab-btn active" data-serving="portion">Porción (35 g)</button>
                  <button type="button" class="tab-btn" data-serving="full">Envase (70 g)</button>
                  <button type="button" class="tab-btn" data-serving="per100">100 g</button>
                </div>
              </div>
              <dl class="dl-list tabular" id="nutrition-dl"></dl>
            </div>
            <p class="note tabular">Tamaño de porción: 1/2 unidad (35 g) · Porciones por envase: 2 (peso neto aprox. 70 g).</p>
          </div>

          <div class="col-6 card card-muted" style="gap:20px;">
            <div style="display:flex;flex-direction:column;gap:20px;">
              <div>
                <p class="kicker">Composición base</p>
                <h3 style="margin-top:4px;font-size:1.125rem;font-weight:600;">Ingredientes</h3>
                <p style="margin-top:8px;font-size:0.875rem;line-height:1.65;color:var(--ink-body);">
                  Harina de trigo fortificada (gluten), azúcar blanca, pulpa de banano (o fruta según sabor: zanahoria, naranja, coco, uvas pasas, etc.), huevos, mantequilla, agua, polvo de hornear, bicarbonato de sodio, nueces (o frutos secos según sabor), sal y canela.
                </p>
              </div>

              <div class="allergen-box">
                <p><strong>CONTIENE: Trigo (gluten), huevo, nueces.</strong></p>
                <p>Elaborado en planta donde se procesan frutos secos (nueces, almendras) y frutas.</p>
              </div>

              <div>
                <p class="kicker">Otros datos relevantes</p>
                <dl class="dl-list">
                  <div class="dl-row">
                    <dt>Conservantes artificiales</dt>
                    <dd>Libre de conservantes artificiales</dd>
                  </div>
                  <div class="dl-row">
                    <dt>Grasa trans</dt>
                    <dd class="tabular">0 mg por porción</dd>
                  </div>
                  <div class="dl-row">
                    <dt>Presentación</dt>
                    <dd class="tabular">Empaque individual sellado · 70 g aprox.</dd>
                  </div>
                  <div class="dl-row" style="align-items:flex-start;">
                    <dt style="flex-shrink:0;">Conservación</dt>
                    <dd style="font-size:0.75rem;font-weight:400;color:var(--ink-body);line-height:1.5;">
                      Mantener preferiblemente refrigerado y consumir en el menor tiempo posible después de destapar.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
            <p class="kicker">Rubi Pasteles y Cupcakes · @rubipastelesycupcakes · Cali, Colombia</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Sección 2: Plan Mayorista B2B -->
    <section id="mayoristas" class="section">
      <div class="container">
        <div class="section-head">
          <div style="max-width:680px;">
            <p class="kicker">Sección 2 · Puntos de venta B2B · Pesos colombianos (COP)</p>
            <h2 class="section-title">Plan Mayorista (Puntos de Venta B2B)</h2>
            <p class="lead">
              Diseñado para cafeterías de especialidad, tiendas universitarias, gimnasios, cafeterías escolares, minimarkets y puntos saludables de alta rotación.
            </p>
          </div>
          <p class="kicker tabular" style="color:var(--ink);font-weight:600;white-space:nowrap;">
            Precio sugerido de venta al público (PVP): $4.000 COP / unidad
          </p>
        </div>

        <div class="table-wrap">
          <table class="tabular">
            <thead>
              <tr>
                <th>Rango de Pedido</th>
                <th>Precio Mayorista / Unidad</th>
                <th>Ganancia / Unidad</th>
                <th>Margen de Ganancia (%)</th>
                <th>Inversión Total (Máx. del Rango)</th>
                <th class="td-right">Ganancia Neta Total (Máx. del Rango)</th>
              </tr>
            </thead>
            <tbody id="wholesale-table-body"></tbody>
          </table>
        </div>

        <p class="note">
          <strong>Nota financiera:</strong> Los porcentajes de ganancia están calculados sobre el precio sugerido de venta al público ($4.000 COP). En el tramo de 200 unidades en adelante se toma como base el volumen inicial de 200 unidades, donde la utilidad iguala el 100% del capital invertido.
        </p>

        <div class="grid-12">
          <div class="col-7 card">
            <div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
                <div>
                  <h3 style="font-size:1.125rem;font-weight:600;">Calculadora de pedido mayorista</h3>
                  <p class="kicker" style="margin-top:2px;">Distribuye tus unidades entre los 5 sabores según las tarifas oficiales</p>
                </div>
                <div class="presets" id="wholesale-presets">
                  <button type="button" class="preset-btn tabular" data-wpreset="20">20 uds</button>
                  <button type="button" class="preset-btn tabular active" data-wpreset="60">60 uds</button>
                  <button type="button" class="preset-btn tabular" data-wpreset="120">120 uds</button>
                  <button type="button" class="preset-btn tabular" data-wpreset="200">200 uds</button>
                </div>
              </div>

              <div id="wholesale-builder" style="margin-top:20px;border-top:1px solid var(--surface-tab);border-bottom:1px solid var(--surface-tab);"></div>
            </div>
            <div style="margin-top:16px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;" class="kicker tabular">
              <span>Empaque individual sellado de 70 g (aprox.), sin conservantes artificiales.</span>
              <span id="wholesale-total-note"></span>
            </div>
          </div>

          <div class="col-5 card card-muted">
            <div>
              <p class="kicker tabular" id="w-summary-count"></p>
              <h3 id="w-summary-tier" style="margin-top:4px;font-size:1.25rem;font-weight:600;"></h3>
              <p id="w-summary-warning" style="margin-top:8px;font-size:0.75rem;color:var(--accent);display:none;"></p>

              <dl class="dl-list tabular">
                <div class="dl-row"><dt>Precio Mayorista / Unidad</dt><dd class="strong" id="w-unit-price"></dd></div>
                <div class="dl-row"><dt>PVP sugerido / Unidad</dt><dd>$4.000 COP</dd></div>
                <div class="dl-row"><dt>Ganancia / Unidad</dt><dd id="w-unit-profit"></dd></div>
                <div class="dl-row"><dt>Inversión total</dt><dd class="strong" id="w-investment"></dd></div>
                <div class="dl-row"><dt>Venta proyectada (PVP)</dt><dd id="w-revenue"></dd></div>
                <div class="dl-row" style="padding:14px 0;">
                  <dt style="font-weight:600;color:var(--ink);">Ganancia neta total</dt>
                  <dd>
                    <span class="font-display" style="display:block;font-size:1.35rem;font-weight:600;color:var(--accent);" id="w-net-profit"></span>
                    <span style="font-size:0.75rem;color:var(--ink-muted);" id="w-margin"></span>
                  </dd>
                </div>
              </dl>
            </div>

            <button type="button" class="btn btn-lg btn-primary btn-full" style="margin-top:24px;" id="btn-copy-wholesale">
              Copiar cotización para WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Sección 3: Programa de Embajadores de Marca -->
    <section id="embajadores" class="section section-muted">
      <div class="container">
        <div style="max-width:760px;">
          <p class="kicker">Sección 3 · Sin inventario, sin bodega y sin logística de transporte</p>
          <h2 class="section-title">Programa de Embajadores de Marca</h2>
          <p class="lead">
            Emprende sin inventario, sin bodega y sin logística de transporte. Dirigido a estudiantes universitarios, entrenadores, creadores de contenido y líderes de comunidad que desean generar ingresos propios apropiándose de la identidad de Rubi Pasteles y Cupcakes. El embajador conecta con su comunidad, recomienda los snacks en sus círculos (facultades, gimnasios, oficinas o eventos) y hace publicidad en su nicho de mercado.
          </p>
        </div>

        <!-- Modalidad A -->
        <div style="margin-top:36px;">
          <p class="kicker-accent">Modalidad A</p>
          <h3 style="margin-top:4px;font-size:1.3rem;font-weight:600;">Venta por Referidos con Código Personalizado</h3>
          <p style="margin-top:6px;font-size:0.875rem;color:var(--ink-body);">
            Descuento escalonado aplicable al cliente final según el volumen del pedido con código de embajador (mínimo 5 unidades):
          </p>
          <div class="table-wrap" style="margin-top:16px;">
            <table class="tabular">
              <thead>
                <tr>
                  <th>Rango de Pedido Referido</th>
                  <th>Descuento por Unidad</th>
                  <th>Precio Final Cliente</th>
                  <th class="td-right">Ahorro frente a PVP ($4.000)</th>
                </tr>
              </thead>
              <tbody id="amb-ref-table-body"></tbody>
            </table>
          </div>
        </div>

        <!-- Modalidad B -->
        <div style="margin-top:36px;">
          <p class="kicker-accent">Modalidad B</p>
          <h3 style="margin-top:4px;font-size:1.3rem;font-weight:600;">Compra Directa para Eventos o Redistribución</h3>
          <p style="margin-top:6px;font-size:0.875rem;color:var(--ink-body);">
            Tarifas preferenciales escalonadas para consumo propio o redistribución en torneos, ferias universitarias, integraciones o eventos:
          </p>
          <div class="table-wrap" style="margin-top:16px;">
            <table class="tabular">
              <thead>
                <tr>
                  <th>Volumen de Compra Directa</th>
                  <th>Descuento por Unidad</th>
                  <th>Precio Final Embajador</th>
                  <th class="td-right">Ahorro / Margen frente a PVP ($4.000)</th>
                </tr>
              </thead>
              <tbody id="amb-dir-table-body"></tbody>
            </table>
          </div>
        </div>

        <!-- Interactive Ambassador Simulator -->
        <div class="card card-lg" style="margin-top:32px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
            <div>
              <p class="kicker">Simulador oficial · PVP $4.000 COP</p>
              <h3 style="margin-top:4px;font-size:1.25rem;font-weight:600;">Calcula tu pedido o referido como embajador</h3>
            </div>
            <div class="tabs" role="tablist" aria-label="Modalidad de embajador">
              <button type="button" class="tab-btn active" data-ambmode="direct">Modalidad B · Compra directa</button>
              <button type="button" class="tab-btn" data-ambmode="referral">Modalidad A · Código referidos</button>
            </div>
          </div>

          <div style="margin-top:24px;">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:0.875rem;">
              <label for="amb-slider" id="amb-slider-label" style="font-weight:500;"></label>
              <span id="amb-slider-readout" class="tabular" style="font-weight:600;color:var(--accent);"></span>
            </div>
            <input type="range" id="amb-slider" min="20" max="250" step="5" value="60" />
            <div class="presets" id="amb-presets" style="margin-top:10px;"></div>

            <div class="kpi-grid tabular">
              <div>
                <p class="kicker" id="amb-kpi1-label"></p>
                <p class="kpi-val" id="amb-kpi1-val"></p>
                <p class="kicker" id="amb-kpi1-sub"></p>
              </div>
              <div>
                <p class="kicker" id="amb-kpi2-label"></p>
                <p class="kpi-val" id="amb-kpi2-val"></p>
                <p class="kicker" id="amb-kpi2-sub"></p>
              </div>
              <div>
                <p class="kicker" id="amb-kpi3-label"></p>
                <p class="kpi-val accent" id="amb-kpi3-val"></p>
                <p class="kicker" id="amb-kpi3-sub"></p>
              </div>
            </div>
          </div>

          <div style="margin-top:24px;">
            <button type="button" class="btn btn-lg btn-dark" id="btn-copy-ambassador">
              Copiar resumen para WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer>
    <div class="container footer-inner">
      <div class="footer-meta">
        <strong>Rubi Pasteles y Cupcakes</strong> · Instagram: @rubipastelesycupcakes · Cali, Colombia
      </div>
      <button type="button" class="btn btn-dark" id="btn-download-all-footer">Descargar las 5 fotos (JPG)</button>
    </div>
  </footer>

  <!-- Lightbox Modal -->
  <div class="modal-backdrop" id="lightbox" role="dialog" aria-modal="true" aria-label="Vista ampliada">
    <div class="modal-dialog" id="lightbox-dialog">
      <div class="modal-header">
        <div>
          <p class="kicker tabular" id="modal-kicker"></p>
          <h3 id="modal-title" style="font-size:1.125rem;font-weight:600;"></h3>
        </div>
        <div style="display:flex;gap:8px;flex-shrink:0;">
          <button type="button" class="btn btn-primary" id="modal-download">Descargar</button>
          <button type="button" class="btn btn-outline" id="modal-close" aria-label="Cerrar">Cerrar</button>
        </div>
      </div>
      <div class="modal-body">
        <img id="modal-img" src="" alt="" />
        <p class="modal-caption" id="modal-caption"></p>
      </div>
    </div>
  </div>

  <script>
    (function () {
      var PVP = 4000;
      var NUTRITION_IMG = ${JSON.stringify(images.nutricion)};

      var CAKES = [
        {
          id: 'banano-nueces',
          index: '01',
          name: 'Torta de Banano con Nueces',
          shortName: 'Banano y nueces',
          labelColor: 'Etiqueta Amarillo Suave',
          weight: '70 g aprox.',
          src: ${JSON.stringify(images.banano)},
          downloadName: 'Rubi_Torta_de_Banano_con_Nueces.jpg',
          description: 'Naturalmente dulce gracias al banano maduro, equilibrada con el toque crujiente de las nueces.',
          idealFor: 'Pre-entreno en el gimnasio, jornadas de estudio prolongadas o energía limpia a media mañana.'
        },
        {
          id: 'zanahoria',
          index: '02',
          name: 'Torta de Zanahoria',
          shortName: 'Zanahoria',
          labelColor: 'Etiqueta Naranja Vibrante',
          weight: '70 g aprox.',
          src: ${JSON.stringify(images.zanahoria)},
          downloadName: 'Rubi_Torta_de_Zanahoria.jpg',
          description: 'Textura esponjosa elaborada con zanahoria fresca rallada y notas suaves de especias caseras, sin sabores artificiales.',
          idealFor: 'Loncheras escolares, refrigerios de oficina y quienes buscan un dulce ligero y reconfortante.'
        },
        {
          id: 'naranja-amapola',
          index: '03',
          name: 'Torta de Naranja con Amapola',
          shortName: 'Naranja y amapola',
          labelColor: 'Etiqueta Amarillo Cítrico',
          weight: '70 g aprox.',
          src: ${JSON.stringify(images.naranja)},
          downloadName: 'Rubi_Torta_de_Naranja_con_Amapola.jpg',
          description: 'Frescura cítrica natural con jugo y ralladura de naranja real, contrastada con la textura sutil de las semillas de amapola.',
          idealFor: 'Despertar el paladar en la mañana, acompañar un café de especialidad o refrescar la tarde en la universidad.'
        },
        {
          id: 'coco',
          index: '04',
          name: 'Torta de Coco',
          shortName: 'Coco',
          labelColor: 'Etiqueta Tierra / Café Natural',
          weight: '70 g aprox.',
          src: ${JSON.stringify(images.coco)},
          downloadName: 'Rubi_Torta_de_Coco.jpg',
          description: 'Aroma envolvente y textura jugosa con coco rallado natural en cada bocado, evocando la repostería tradicional hecha en casa.',
          idealFor: 'Amantes de los sabores clásicos, pausas de café en el trabajo o un antojo dulce sin excesos procesados.'
        },
        {
          id: 'negra-envinada',
          index: '05',
          name: 'Torta Negra Envinada',
          shortName: 'Negra envinada',
          labelColor: 'Etiqueta Magenta Intenso',
          weight: '70 g aprox.',
          src: ${JSON.stringify(images.negra)},
          downloadName: 'Rubi_Torta_Negra_Envinada.jpg',
          description: 'Receta tradicional de carácter profundo, húmeda y aromática, macerada artesanalmente para un sabor intenso y sofisticado.',
          idealFor: 'Tardes de café, reuniones laborales, celebraciones espontáneas o un gusto especial después del almuerzo.'
        }
      ];

      var NUTRITION_METRICS = [
        { label: 'Calorías', portion: '110 kcal', full: '220 kcal', per100: '315 kcal' },
        { label: 'Grasa Total', portion: '4,5 g', full: '9,0 g', per100: '12,8 g' },
        { label: 'Grasa Saturada', portion: '0,7 g', full: '1,4 g', per100: '2,1 g', sub: true },
        { label: 'Grasa Trans', portion: '0 mg', full: '0 mg', per100: '0 mg', sub: true },
        { label: 'Carbohidratos Totales', portion: '15,9 g', full: '31,8 g', per100: '45,5 g' },
        { label: 'Fibra Dietaria', portion: '0,5 g', full: '1,0 g', per100: '1,5 g', sub: true },
        { label: 'Azúcares Totales', portion: '8,3 g', full: '16,6 g', per100: '23,8 g', sub: true },
        { label: 'Azúcares Añadidos', portion: '7,5 g', full: '15,0 g', per100: '21,4 g', sub: true },
        { label: 'Proteína', portion: '1,6 g', full: '3,2 g', per100: '4,7 g' },
        { label: 'Sodio', portion: '104 mg', full: '208 mg', per100: '298 mg' }
      ];

      var WHOLESALE_TIERS = [
        { id: 'w1', range: '20 a 59 unidades', min: 20, unitPrice: 3500, profit: 500, margin: '12,5%', maxInv: '$206.500 (59 uds)', maxNet: '$29.500' },
        { id: 'w2', range: '60 a 119 unidades', min: 60, unitPrice: 3000, profit: 1000, margin: '25,0%', maxInv: '$357.000 (119 uds)', maxNet: '$119.000' },
        { id: 'w3', range: '120 a 199 unidades', min: 120, unitPrice: 2500, profit: 1500, margin: '37,5%', maxInv: '$497.500 (199 uds)', maxNet: '$298.500' },
        { id: 'w4', range: '200 unidades en adelante', min: 200, unitPrice: 2000, profit: 2000, margin: '50,0%', maxInv: '$400.000 (200 uds)', maxNet: '$400.000' }
      ];

      var AMB_REF_TIERS = [
        { id: 'r1', range: '5 a 59 unidades', min: 5, discount: 200, price: 3800, pct: '5,0%' },
        { id: 'r2', range: '60 a 120 unidades', min: 60, discount: 300, price: 3700, pct: '7,5%' },
        { id: 'r3', range: '121 a 200 unidades', min: 121, discount: 400, price: 3600, pct: '10,0%' },
        { id: 'r4', range: '201 unidades en adelante', min: 201, discount: 500, price: 3500, pct: '12,5%' }
      ];

      var AMB_DIR_TIERS = [
        { id: 'd1', volume: 'Desde 20 unidades', min: 20, discount: 400, price: 3600, pct: '10,0%' },
        { id: 'd2', volume: 'Desde 60 unidades', min: 60, discount: 500, price: 3500, pct: '12,5%' },
        { id: 'd3', volume: 'Desde 120 unidades', min: 120, discount: 600, price: 3400, pct: '15,0%' },
        { id: 'd4', volume: 'Desde 200 unidades', min: 200, discount: 800, price: 3200, pct: '20,0%' }
      ];

      function formatCOP(n) {
        return '$' + n.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.');
      }

      function triggerDownload(dataUri, filename) {
        var a = document.createElement('a');
        a.href = dataUri;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }

      function copyToClipboard(text, btn, originalLabel, successLabel) {
        function done() {
          btn.textContent = successLabel;
          setTimeout(function () { btn.textContent = originalLabel; }, 2400);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(fallback);
        } else {
          fallback();
        }
        function fallback() {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          done();
        }
      }

      /* State */
      var selectedCakeIdx = 0;
      var servingView = 'portion';
      var wholesaleQtys = {
        'banano-nueces': 12,
        'zanahoria': 12,
        'naranja-amapola': 12,
        'coco': 12,
        'negra-envinada': 12
      };
      var ambMode = 'direct';
      var ambDirectUnits = 60;
      var ambRefUnits = 25;
      var modalDownloadData = { src: '', name: '' };

      /* Lightbox */
      var lightbox = document.getElementById('lightbox');
      function openModal(kicker, title, src, caption, downloadName) {
        document.getElementById('modal-kicker').textContent = kicker;
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-img').src = src;
        document.getElementById('modal-img').alt = title;
        document.getElementById('modal-caption').textContent = caption || '';
        modalDownloadData = { src: src, name: downloadName };
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
      function closeModal() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
      }
      document.getElementById('modal-close').addEventListener('click', closeModal);
      document.getElementById('modal-download').addEventListener('click', function () {
        if (modalDownloadData.src) triggerDownload(modalDownloadData.src, modalDownloadData.name);
      });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeModal();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) closeModal();
      });

      /* Render Hero */
      function renderHero() {
        var c = CAKES[selectedCakeIdx];
        document.getElementById('hero-img').src = c.src;
        document.getElementById('hero-img').alt = c.name;
        document.getElementById('hero-meta').textContent = c.index + ' / 05 · ' + c.labelColor + ' · ' + c.weight;
        document.getElementById('hero-title').textContent = c.name;
        document.getElementById('hero-desc').textContent = c.description;
        document.getElementById('hero-ideal').textContent = c.idealFor;

        var thumbsEl = document.getElementById('hero-thumbs');
        thumbsEl.innerHTML = '';
        CAKES.forEach(function (cake, idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'thumb-btn' + (idx === selectedCakeIdx ? ' active' : '');
          btn.setAttribute('aria-label', 'Ver ' + cake.name);
          btn.innerHTML =
            '<div class="thumb-img"><img src="' + cake.src + '" alt="' + cake.shortName + '" /></div>' +
            '<span class="thumb-label">' + cake.shortName + '</span>';
          btn.addEventListener('click', function () {
            selectedCakeIdx = idx;
            renderHero();
          });
          thumbsEl.appendChild(btn);
        });
      }

      document.getElementById('hero-download-btn').addEventListener('click', function () {
        var c = CAKES[selectedCakeIdx];
        triggerDownload(c.src, c.downloadName);
      });
      function openSelectedHeroModal() {
        var c = CAKES[selectedCakeIdx];
        openModal(c.index + ' / 05 · ' + c.labelColor + ' · ' + c.weight, c.name, c.src, c.description + ' Ideal para: ' + c.idealFor, c.downloadName);
      }
      document.getElementById('hero-zoom-btn').addEventListener('click', openSelectedHeroModal);
      document.getElementById('hero-photo-trigger').addEventListener('click', openSelectedHeroModal);
      document.getElementById('hero-photo-trigger').addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSelectedHeroModal(); }
      });

      /* Download all 5 photos */
      function downloadAllPhotos(btn) {
        var orig = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Descargando…';
        CAKES.forEach(function (cake, i) {
          setTimeout(function () {
            triggerDownload(cake.src, cake.downloadName);
            if (i === CAKES.length - 1) {
              btn.disabled = false;
              btn.textContent = '5 fotos guardadas';
              setTimeout(function () { btn.textContent = orig; }, 2500);
            }
          }, i * 280);
        });
      }
      document.getElementById('btn-download-all-top').addEventListener('click', function () { downloadAllPhotos(this); });
      document.getElementById('btn-download-all-footer').addEventListener('click', function () { downloadAllPhotos(this); });

      /* Render Gallery */
      function renderGallery() {
        var grid = document.getElementById('product-grid');
        grid.innerHTML = '';
        CAKES.forEach(function (c, idx) {
          var card = document.createElement('article');
          card.className = 'product-card';
          card.innerHTML =
            '<button type="button" class="product-img-btn" aria-label="Ampliar ' + c.name + '">' +
              '<img src="' + c.src + '" alt="' + c.name + '" />' +
            '</button>' +
            '<div class="product-body">' +
              '<div>' +
                '<p class="kicker tabular">' + c.index + ' · ' + c.labelColor + ' · $4.000 COP</p>' +
                '<h3 class="product-title">' + c.name + '</h3>' +
                '<p class="product-desc">' + c.description + '</p>' +
                '<p class="product-ideal"><strong>Ideal para:</strong> ' + c.idealFor + '</p>' +
              '</div>' +
              '<div class="product-actions">' +
                '<button type="button" class="btn btn-outline js-zoom">Ampliar</button>' +
                '<button type="button" class="btn btn-dark js-dl">Descargar</button>' +
              '</div>' +
            '</div>';
          card.querySelector('.product-img-btn').addEventListener('click', function () {
            openModal(c.index + ' / 05 · ' + c.labelColor + ' · ' + c.weight, c.name, c.src, c.description + ' Ideal para: ' + c.idealFor, c.downloadName);
          });
          card.querySelector('.js-zoom').addEventListener('click', function () {
            openModal(c.index + ' / 05 · ' + c.labelColor + ' · ' + c.weight, c.name, c.src, c.description + ' Ideal para: ' + c.idealFor, c.downloadName);
          });
          card.querySelector('.js-dl').addEventListener('click', function () {
            triggerDownload(c.src, c.downloadName);
          });
          grid.appendChild(card);
        });
      }

      /* Nutrition */
      function renderNutrition() {
        var dl = document.getElementById('nutrition-dl');
        dl.innerHTML = '';
        NUTRITION_METRICS.forEach(function (m) {
          var val = m[servingView];
          var row = document.createElement('div');
          row.className = 'dl-row';
          row.innerHTML =
            '<dt class="' + (m.sub ? 'dl-sub' : '') + '" style="' + (m.sub ? '' : 'font-weight:600;color:var(--ink);') + '">' + m.label + '</dt>' +
            '<dd class="' + (m.sub ? '' : 'strong') + '">' + val + '</dd>';
          dl.appendChild(row);
        });
      }
      document.querySelectorAll('[data-serving]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          servingView = btn.getAttribute('data-serving');
          document.querySelectorAll('[data-serving]').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          renderNutrition();
        });
      });
      function openNutritionModal() {
        openModal('Porción 35 g (1/2 unidad) · 2 porciones por envase', 'Etiqueta de Información Nutricional', NUTRITION_IMG, 'Peso neto aprox. 70 g · Libre de conservantes artificiales · 0 mg grasa trans.', 'Rubi_Informacion_Nutricional_70g.jpg');
      }
      document.getElementById('btn-zoom-nutrition').addEventListener('click', openNutritionModal);
      document.getElementById('nutrition-img-trigger').addEventListener('click', openNutritionModal);
      document.getElementById('btn-download-nutrition').addEventListener('click', function () {
        triggerDownload(NUTRITION_IMG, 'Rubi_Informacion_Nutricional_70g.jpg');
      });

      /* Wholesale */
      function getWholesaleTier(units) {
        if (units >= 200) return WHOLESALE_TIERS[3];
        if (units >= 120) return WHOLESALE_TIERS[2];
        if (units >= 60) return WHOLESALE_TIERS[1];
        return WHOLESALE_TIERS[0];
      }

      function renderWholesale() {
        var total = 0;
        CAKES.forEach(function (c) { total += wholesaleQtys[c.id] || 0; });
        var meetsMin = total >= 20;
        var tier = getWholesaleTier(total);
        var unitPrice = meetsMin ? tier.unitPrice : PVP;
        var unitProfit = meetsMin ? tier.profit : 0;
        var investment = total * unitPrice;
        var revenue = total * PVP;
        var netProfit = total * unitProfit;
        var marginLabel = meetsMin ? tier.margin : '0,0%';

        /* Table */
        var tbody = document.getElementById('wholesale-table-body');
        tbody.innerHTML = '';
        WHOLESALE_TIERS.forEach(function (t) {
          var active = meetsMin && tier.id === t.id;
          var tr = document.createElement('tr');
          if (active) tr.className = 'active-row';
          tr.innerHTML =
            '<td class="td-bold">' + t.range + (active ? '<span class="row-tag">· Rango actual</span>' : '') + '</td>' +
            '<td class="td-accent">' + formatCOP(t.unitPrice) + '</td>' +
            '<td>' + formatCOP(t.profit) + '</td>' +
            '<td>' + t.margin + '</td>' +
            '<td>' + t.maxInv + '</td>' +
            '<td class="td-right td-bold">' + t.maxNet + '</td>';
          tbody.appendChild(tr);
        });

        /* Presets active state */
        document.querySelectorAll('[data-wpreset]').forEach(function (btn) {
          btn.classList.toggle('active', Number(btn.getAttribute('data-wpreset')) === total);
        });

        /* Builder */
        var builder = document.getElementById('wholesale-builder');
        builder.innerHTML = '';
        CAKES.forEach(function (c) {
          var q = wholesaleQtys[c.id] || 0;
          var row = document.createElement('div');
          row.className = 'builder-row';
          row.innerHTML =
            '<div class="builder-info">' +
              '<img class="builder-thumb" src="' + c.src + '" alt="' + c.shortName + '" />' +
              '<div style="min-width:0;">' +
                '<p class="builder-name">' + c.name + '</p>' +
                '<p class="builder-sub tabular">' + c.labelColor + ' · Subtotal ' + formatCOP(q * unitPrice) + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="stepper">' +
              '<button type="button" class="step-btn js-minus" aria-label="Restar 5 unidades de ' + c.name + '">−</button>' +
              '<span class="step-val tabular">' + q + '</span>' +
              '<button type="button" class="step-btn js-plus" aria-label="Sumar 5 unidades de ' + c.name + '">+</button>' +
            '</div>';
          row.querySelector('.js-minus').addEventListener('click', function () {
            wholesaleQtys[c.id] = Math.max(0, (wholesaleQtys[c.id] || 0) - 5);
            renderWholesale();
          });
          row.querySelector('.js-plus').addEventListener('click', function () {
            wholesaleQtys[c.id] = (wholesaleQtys[c.id] || 0) + 5;
            renderWholesale();
          });
          builder.appendChild(row);
        });

        document.getElementById('wholesale-total-note').textContent = 'Total seleccionado: ' + total + ' uds';
        document.getElementById('w-summary-count').textContent = 'Resumen de pedido · ' + total + ' unidades';
        document.getElementById('w-summary-tier').textContent = meetsMin ? tier.range : 'Agrega mínimo 20 unidades';
        var warn = document.getElementById('w-summary-warning');
        if (!meetsMin) {
          warn.style.display = 'block';
          warn.textContent = 'Faltan ' + (20 - total) + ' unidades para activar el primer rango mayorista ($3.500 COP / unidad).';
        } else {
          warn.style.display = 'none';
        }

        document.getElementById('w-unit-price').textContent = formatCOP(unitPrice) + ' COP';
        document.getElementById('w-unit-profit').textContent = formatCOP(unitProfit) + ' COP';
        document.getElementById('w-investment').textContent = formatCOP(investment) + ' COP';
        document.getElementById('w-revenue').textContent = formatCOP(revenue) + ' COP';
        document.getElementById('w-net-profit').textContent = formatCOP(netProfit) + ' COP';
        document.getElementById('w-margin').textContent = 'Margen de ganancia: ' + marginLabel;
        document.getElementById('btn-copy-wholesale').disabled = total === 0;
      }

      document.querySelectorAll('[data-wpreset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = Number(btn.getAttribute('data-wpreset'));
          var each = Math.floor(target / CAKES.length);
          var rem = target % CAKES.length;
          CAKES.forEach(function (c, i) {
            wholesaleQtys[c.id] = each + (i < rem ? 1 : 0);
          });
          renderWholesale();
        });
      });

      document.getElementById('btn-copy-wholesale').addEventListener('click', function () {
        var total = 0;
        var lines = [];
        CAKES.forEach(function (c) {
          var q = wholesaleQtys[c.id] || 0;
          total += q;
          if (q > 0) lines.push('- ' + c.name + ': ' + q + ' uds');
        });
        var meetsMin = total >= 20;
        var tier = getWholesaleTier(total);
        var unitPrice = meetsMin ? tier.unitPrice : PVP;
        var unitProfit = meetsMin ? tier.profit : 0;
        var text = [
          'Hola Rubi Pasteles y Cupcakes, quiero cotizar un pedido mayorista (B2B):'
        ].concat(lines).concat([
          'Total: ' + total + ' unidades',
          'Rango de pedido: ' + (meetsMin ? tier.range : 'Menor a 20 unidades (precio al público)'),
          'Precio Mayorista / Unidad: ' + formatCOP(unitPrice) + ' COP',
          'Inversión total: ' + formatCOP(total * unitPrice) + ' COP',
          'Ganancia neta proyectada (PVP $4.000): ' + formatCOP(total * unitProfit) + ' COP (' + (meetsMin ? tier.margin : '0,0%') + ')'
        ]).join('\\n');
        copyToClipboard(text, this, 'Copiar cotización para WhatsApp', 'Cotización copiada para WhatsApp');
      });

      /* Ambassadors */
      function getAmbRefTier(u) {
        if (u >= 201) return AMB_REF_TIERS[3];
        if (u >= 121) return AMB_REF_TIERS[2];
        if (u >= 60) return AMB_REF_TIERS[1];
        return AMB_REF_TIERS[0];
      }
      function getAmbDirTier(u) {
        if (u >= 200) return AMB_DIR_TIERS[3];
        if (u >= 120) return AMB_DIR_TIERS[2];
        if (u >= 60) return AMB_DIR_TIERS[1];
        return AMB_DIR_TIERS[0];
      }

      function renderAmbassadors() {
        var refTier = getAmbRefTier(ambRefUnits);
        var dirTier = getAmbDirTier(ambDirectUnits);

        /* Modalidad A Table */
        var refBody = document.getElementById('amb-ref-table-body');
        refBody.innerHTML = '';
        AMB_REF_TIERS.forEach(function (t) {
          var active = ambMode === 'referral' && refTier.id === t.id;
          var tr = document.createElement('tr');
          if (active) tr.className = 'active-row';
          tr.innerHTML =
            '<td class="td-bold">' + t.range + (active ? '<span class="row-tag">· Tramo simulado</span>' : '') + '</td>' +
            '<td>' + formatCOP(t.discount) + '</td>' +
            '<td class="td-accent">' + formatCOP(t.price) + '</td>' +
            '<td class="td-right td-bold">' + t.pct + '</td>';
          refBody.appendChild(tr);
        });

        /* Modalidad B Table */
        var dirBody = document.getElementById('amb-dir-table-body');
        dirBody.innerHTML = '';
        AMB_DIR_TIERS.forEach(function (t) {
          var active = ambMode === 'direct' && dirTier.id === t.id;
          var tr = document.createElement('tr');
          if (active) tr.className = 'active-row';
          tr.innerHTML =
            '<td class="td-bold">' + t.volume + (active ? '<span class="row-tag">· Tramo simulado</span>' : '') + '</td>' +
            '<td>' + formatCOP(t.discount) + '</td>' +
            '<td class="td-accent">' + formatCOP(t.price) + '</td>' +
            '<td class="td-right td-bold">' + t.pct + '</td>';
          dirBody.appendChild(tr);
        });

        var slider = document.getElementById('amb-slider');
        var presetsWrap = document.getElementById('amb-presets');
        presetsWrap.innerHTML = '';

        if (ambMode === 'direct') {
          slider.min = 20;
          slider.max = 250;
          slider.step = 5;
          slider.value = ambDirectUnits;
          document.getElementById('amb-slider-label').textContent = 'Volumen de compra directa';
          document.getElementById('amb-slider-readout').textContent = ambDirectUnits + ' unidades · ' + dirTier.volume;

          [20, 60, 120, 200].forEach(function (p) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'preset-btn tabular' + (ambDirectUnits === p ? ' active' : '');
            b.textContent = p + ' uds';
            b.addEventListener('click', function () { ambDirectUnits = p; renderAmbassadors(); });
            presetsWrap.appendChild(b);
          });

          document.getElementById('amb-kpi1-label').textContent = 'Precio Final Embajador';
          document.getElementById('amb-kpi1-val').textContent = formatCOP(dirTier.price);
          document.getElementById('amb-kpi1-sub').textContent = 'Descuento: ' + formatCOP(dirTier.discount) + ' / ud';

          document.getElementById('amb-kpi2-label').textContent = 'Total a pagar';
          document.getElementById('amb-kpi2-val').textContent = formatCOP(ambDirectUnits * dirTier.price);
          document.getElementById('amb-kpi2-sub').textContent = ambDirectUnits + ' unidades en COP';

          document.getElementById('amb-kpi3-label').textContent = 'Ahorro / Margen frente a PVP';
          document.getElementById('amb-kpi3-val').textContent = formatCOP(ambDirectUnits * dirTier.discount);
          document.getElementById('amb-kpi3-sub').textContent = dirTier.pct + ' sobre PVP ($4.000)';
        } else {
          slider.min = 5;
          slider.max = 250;
          slider.step = 1;
          slider.value = ambRefUnits;
          document.getElementById('amb-slider-label').textContent = 'Unidades del pedido referido (desde 5 uds)';
          document.getElementById('amb-slider-readout').textContent = ambRefUnits + ' unidades · ' + refTier.range;

          [5, 60, 121, 201].forEach(function (p) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'preset-btn tabular' + (ambRefUnits === p ? ' active' : '');
            b.textContent = p + ' uds';
            b.addEventListener('click', function () { ambRefUnits = p; renderAmbassadors(); });
            presetsWrap.appendChild(b);
          });

          document.getElementById('amb-kpi1-label').textContent = 'Precio cliente referido';
          document.getElementById('amb-kpi1-val').textContent = formatCOP(refTier.price);
          document.getElementById('amb-kpi1-sub').textContent = 'Descuento: ' + formatCOP(refTier.discount) + ' / ud';

          document.getElementById('amb-kpi2-label').textContent = 'Total pedido cliente';
          document.getElementById('amb-kpi2-val').textContent = formatCOP(ambRefUnits * refTier.price);
          document.getElementById('amb-kpi2-sub').textContent = ambRefUnits + ' unidades en COP';

          document.getElementById('amb-kpi3-label').textContent = 'Descuento total aplicado';
          document.getElementById('amb-kpi3-val').textContent = formatCOP(ambRefUnits * refTier.discount);
          document.getElementById('amb-kpi3-sub').textContent = refTier.pct + ' sobre PVP ($4.000)';
        }
      }

      document.querySelectorAll('[data-ambmode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          ambMode = btn.getAttribute('data-ambmode');
          document.querySelectorAll('[data-ambmode]').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          renderAmbassadors();
        });
      });

      document.getElementById('amb-slider').addEventListener('input', function (e) {
        var val = Number(e.target.value);
        if (ambMode === 'direct') ambDirectUnits = val;
        else ambRefUnits = val;
        renderAmbassadors();
      });

      document.getElementById('btn-copy-ambassador').addEventListener('click', function () {
        var text;
        if (ambMode === 'direct') {
          var d = getAmbDirTier(ambDirectUnits);
          text = [
            'Hola Rubi Pasteles y Cupcakes, quiero solicitar compra directa como Embajador de Marca (Modalidad B):',
            'Volumen: ' + ambDirectUnits + ' unidades (' + d.volume + ')',
            'Precio Final Embajador: ' + formatCOP(d.price) + ' COP / unidad',
            'Descuento por unidad: ' + formatCOP(d.discount) + ' COP (' + d.pct + ')',
            'Total a pagar: ' + formatCOP(ambDirectUnits * d.price) + ' COP',
            'Ahorro / Margen frente a PVP ($4.000): ' + formatCOP(ambDirectUnits * d.discount) + ' COP'
          ].join('\\n');
        } else {
          var r = getAmbRefTier(ambRefUnits);
          text = [
            'Hola Rubi Pasteles y Cupcakes, quiero unirme al Programa de Embajadores de Marca en Modalidad A (Código Personalizado de Referidos):',
            'Volumen del pedido referido: ' + ambRefUnits + ' unidades (' + r.range + ')',
            'Descuento por unidad: ' + formatCOP(r.discount) + ' COP (' + r.pct + ')',
            'Precio final para el cliente: ' + formatCOP(r.price) + ' COP / unidad',
            'Total pedido cliente: ' + formatCOP(ambRefUnits * r.price) + ' COP',
            'Descuento total aplicado: ' + formatCOP(ambRefUnits * r.discount) + ' COP'
          ].join('\\n');
        }
        copyToClipboard(text, this, 'Copiar resumen para WhatsApp', 'Resumen copiado para WhatsApp');
      });

      /* Initial render */
      renderHero();
      renderGallery();
      renderNutrition();
      renderWholesale();
      renderAmbassadors();
    })();
  </script>
</body>
</html>
`;

const outPublic = path.join(root, 'public', 'Rubi_Portafolio_Comercial.html');
fs.writeFileSync(outPublic, html, 'utf8');
const stats = fs.statSync(outPublic);
console.log('Generated:', outPublic, '(' + (stats.size / (1024 * 1024)).toFixed(2) + ' MB)');
