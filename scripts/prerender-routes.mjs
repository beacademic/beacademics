#!/usr/bin/env node
/**
 * Prerender de rutas para GitHub Pages (que no tiene reescrituras).
 *
 * Se ejecuta después de `vite build`: toma dist/index.html y genera dist/<ruta>/index.html
 * para cada ruta pública de src/seo/routes.json, con su propio <title>, meta description,
 * canonical, Open Graph y Twitter Card. También regenera el bloque SEO de dist/index.html
 * (inicio) y escribe dist/404.html (rutas desconocidas, con noindex).
 *
 * El contenido de cada ruta se renderiza con React en el build (dist-ssr/entry-server.js) y el
 * navegador lo hidrata; así rastreadores y vistas previas sin JavaScript ven el texto completo.
 *
 * La fuente de los metadatos es src/seo/routes.json, la misma que usa el componente
 * src/components/Seo.tsx (así HTML estático y <Helmet> coinciden).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const seo = JSON.parse(await readFile(path.join(root, 'src/seo/routes.json'), 'utf8'));
const { site, routes, notFound } = seo;
const redirects = Object.fromEntries(
  Object.entries(seo.redirects ?? {}).filter(([from]) => !from.startsWith('_')),
);

const MARKERS = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;

function fail(message) {
  console.error(`prerender-routes: ${message}`);
  process.exit(1);
}

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/** Bloque de etiquetas SEO de una ruta (mismas etiquetas que renderiza src/components/Seo.tsx). */
function seoBlock(route, meta) {
  const url = meta.canonical ?? `${site.url}${route}`;
  const ogTitle = meta.ogTitle ?? meta.title;
  const ogDescription = meta.ogDescription ?? meta.description;
  const tag = (name, attrs) =>
    `    <${name} data-static-seo ${Object.entries(attrs)
      .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
      .join(' ')} />`;
  return [
    '<!--seo:start-->',
    `    <title data-static-seo>${escapeHtml(meta.title)}</title>`,
    tag('meta', { name: 'description', content: meta.description }),
    ...(meta.noindex ? [tag('meta', { name: 'robots', content: 'noindex, follow' })] : []),
    tag('link', { rel: 'canonical', href: url }),
    ...Object.entries(meta.alternates ?? {}).map(([hreflang, href]) => tag('link', { rel: 'alternate', hreflang, href })),
    tag('meta', { property: 'og:type', content: 'website' }),
    tag('meta', { property: 'og:site_name', content: site.name }),
    tag('meta', { property: 'og:locale', content: meta.locale }),
    tag('meta', { property: 'og:url', content: url }),
    tag('meta', { property: 'og:title', content: ogTitle }),
    tag('meta', { property: 'og:description', content: ogDescription }),
    tag('meta', { property: 'og:image', content: site.image }),
    tag('meta', { property: 'og:image:width', content: site.imageWidth }),
    tag('meta', { property: 'og:image:height', content: site.imageHeight }),
    tag('meta', { property: 'og:image:alt', content: site.imageAlt }),
    tag('meta', { name: 'twitter:card', content: 'summary_large_image' }),
    tag('meta', { name: 'twitter:title', content: ogTitle }),
    tag('meta', { name: 'twitter:description', content: ogDescription }),
    tag('meta', { name: 'twitter:image', content: site.image }),
    '    <!--seo:end-->',
  ].join('\n');
}

/** Bloque de la página 404: sin canonical y con noindex. */
function notFoundBlock() {
  const tag = (name, attrs) =>
    `    <${name} data-static-seo ${Object.entries(attrs)
      .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
      .join(' ')} />`;
  return [
    '<!--seo:start-->',
    `    <title data-static-seo>${escapeHtml(notFound.title)}</title>`,
    tag('meta', { name: 'description', content: notFound.description }),
    tag('meta', { name: 'robots', content: 'noindex, follow' }),
    '    <!--seo:end-->',
  ].join('\n');
}

function withLang(html, lang) {
  if (!/<html\b[^>]*\blang="[^"]*"/.test(html)) fail('dist/index.html no tiene <html lang="...">');
  return html.replace(/(<html\b[^>]*\blang=")[^"]*(")/, `$1${escapeHtml(lang)}$2`);
}

const template = await readFile(path.join(dist, 'index.html'), 'utf8');

// Render del contenido de cada ruta con el bundle SSR (vite build --ssr src/entry-server.tsx).
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);
const ROOT_EMPTY = '<div id="root"></div>';
if (!template.includes(ROOT_EMPTY)) fail('dist/index.html no contiene <div id="root"></div>');

/**
 * React 19 pone al inicio del HTML los elementos "hoistable" (<title>, <meta>, <link>) que
 * en el navegador van al <head>. Esos ya están en el bloque SEO estático, así que se quitan
 * del cuerpo; solo se conservan las precargas de imágenes, que se pasan al <head>.
 */
function splitRender(html) {
  const leading = /^(?:<title>[^<]*<\/title>|<(?:meta|link)\b[^>]*\/>)/;
  let rest = html;
  const preloads = [];
  for (let match = rest.match(leading); match; match = rest.match(leading)) {
    if (/^<link\b[^>]*rel="preload"/.test(match[0])) preloads.push(match[0]);
    rest = rest.slice(match[0].length);
  }
  if (!rest.trim()) fail('el render SSR no produjo contenido');
  return { body: rest, preloads };
}

if (!MARKERS.test(template)) {
  fail('dist/index.html no contiene los marcadores <!--seo:start--> / <!--seo:end-->');
}
// Con base "/" todos los assets deben ser absolutos; con "./" las rutas anidadas se romperían.
if (/(?:src|href)="\.\/?assets\//.test(template)) {
  fail('dist/index.html usa rutas relativas ("./assets/"): vite.config.ts debe tener base: "/"');
}
if (!/(?:src|href)="\/assets\//.test(template)) {
  fail('dist/index.html no referencia "/assets/...": revise el build de Vite');
}

const written = [];
for (const [route, meta] of Object.entries(routes)) {
  if (!route.startsWith('/') || !route.endsWith('/')) {
    fail(`la ruta "${route}" de routes.json debe empezar y terminar con "/"`);
  }
  const { body, preloads } = splitRender(render(route));
  const head = [seoBlock(route, meta), ...preloads.map((tag) => `    ${tag}`)].join('\n');
  const html = withLang(
    template.replace(MARKERS, () => head).replace(ROOT_EMPTY, () => `<div id="root">${body}</div>`),
    meta.lang,
  );
  const target = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route, 'index.html');
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html, 'utf8');
  written.push(path.relative(dist, target));
}

// Redirecciones de URL antiguas: meta refresh 0 (Google lo trata como redirección permanente),
// canonical al destino y respaldo con JavaScript.
for (const [from, to] of Object.entries(redirects)) {
  if (!from.startsWith('/') || !from.endsWith('/')) fail(`la redirección "${from}" debe empezar y terminar con "/"`);
  const external = to.startsWith('https://');
  if (!external && !routes[to]) fail(`la redirección "${from}" apunta a "${to}", que no está en routes.json`);
  if (routes[from]) fail(`"${from}" no puede ser ruta y redirección a la vez`);
  const target = external ? to : `${site.url}${to}`;
  // Hacia un sitio con idiomas (…/es/) se respeta el ?lang= de los enlaces antiguos.
  const script =
    external && to.endsWith('/es/')
      ? `var l=new URLSearchParams(location.search).get('lang');window.location.replace(l==='en'||l==='pt'?${JSON.stringify(to)}.replace('/es/','/'+l+'/'):${JSON.stringify(to)});`
      : `window.location.replace(${JSON.stringify(to)} + window.location.search + window.location.hash);`;
  const html = [
    '<!doctype html>',
    '<html lang="es">',
    '<head>',
    '<meta charset="UTF-8" />',
    `<title>${escapeHtml(routes[to]?.title ?? site.name)}</title>`,
    `<link rel="canonical" href="${escapeHtml(target)}" />`,
    `<meta http-equiv="refresh" content="0; url=${escapeHtml(target)}" />`,
    `<script>${script}</script>`,
    '</head>',
    `<body><p>Esta página se movió a <a href="${escapeHtml(target)}">${escapeHtml(target)}</a>.</p></body>`,
    '</html>',
    '',
  ].join('\n');
  const file = path.join(dist, from, 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html, 'utf8');
  written.push(path.relative(dist, file));
}

const notFoundHtml = withLang(template.replace(MARKERS, () => notFoundBlock()), 'es');
await writeFile(path.join(dist, '404.html'), notFoundHtml, 'utf8');
written.push('404.html');

// Coherencia con el sitemap: debe listar exactamente las rutas indexables de routes.json
// (las marcadas con "noindex": true o con "canonical" a otra URL quedan fuera).
const sitemap = await readFile(path.join(root, 'public/sitemap.xml'), 'utf8');
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const expected = Object.entries(routes)
  .filter(([, meta]) => !meta.noindex && !meta.canonical)
  .map(([route]) => `${site.url}${route}`);
const missing = expected.filter((url) => !listed.includes(url));
const unknown = listed.filter((url) => !expected.includes(url));
if (missing.length || unknown.length) {
  fail(
    `public/sitemap.xml no coincide con src/seo/routes.json` +
      (missing.length ? `\n  faltan: ${missing.join(', ')}` : '') +
      (unknown.length ? `\n  sobran: ${unknown.join(', ')}` : ''),
  );
}

console.log(`prerender-routes: ${written.length} archivos escritos en dist/`);
for (const file of written) console.log(`  ${file}`);
