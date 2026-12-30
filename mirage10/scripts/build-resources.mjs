// Static generator for /resources and /resources/<slug>.
// Reads content/resources/*.md (front-matter: title, description, slug, segment, date),
// writes public/resources/index.html + public/resources/<slug>.html,
// updates the RESOURCES block in public/sitemap.xml and the article link on each segment page.
// Run: node scripts/build-resources.mjs  (no dependencies)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'content', 'resources');
const PUB = path.join(ROOT, 'public');
const OUT = path.join(PUB, 'resources');
const SITE = 'https://mirage12.vercel.app';
const SEGMENTS = {
  kyc: 'kyc-fraud', 'kyc-fraud': 'kyc-fraud',
  'trust-safety': 'trust-safety', 'trust-and-safety': 'trust-safety',
  newsrooms: 'newsrooms', newsroom: 'newsrooms',
};
const SEG_LABEL = { 'kyc-fraud': 'KYC / Fraud', 'trust-safety': 'Trust & Safety', newsrooms: 'Newsrooms' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function parse(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front-matter`);
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const k = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (k) fm[k[1].trim()] = k[2].trim().replace(/^(['"])(.*)\1$/, '$2');
  }
  for (const f of ['title', 'description', 'slug', 'segment', 'date'])
    if (!fm[f]) throw new Error(`${file}: front-matter field "${f}" missing`);
  fm.date = String(fm.date).slice(0, 10);
  fm.seg = SEGMENTS[fm.segment.toLowerCase()] || null;
  // The page renders the title as <h1>; drop a leading '# <title>' line so it is not shown twice.
  const body = m[2].replace(/^\s*#\s+(.*)\r?\n/, (all, t) => (t.trim().replace(/^"|"$/g, '') === fm.title ? '' : all));
  return { ...fm, body };
}

function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u.replace(/&amp;/g, '&')}">${t}</a>`);
}

function md(src) {
  const out = []; let para = []; let list = null;
  const flushP = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  const flushL = () => { if (list) { out.push(`<${list.t}>${list.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${list.t}>`); list = null; } };
  for (const line of src.split(/\r?\n/)) {
    let m;
    if (!line.trim()) { flushP(); flushL(); continue; }
    if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
      flushP(); flushL();
      const lvl = Math.max(2, m[1].length); // the page h1 is the title
      out.push(`<h${lvl}>${inline(m[2])}</h${lvl}>`); continue;
    }
    if ((m = line.match(/^\s*[-*]\s+(.*)$/)) || (m = line.match(/^\s*\d+[.)]\s+(.*)$/))) {
      flushP();
      const t = /^\s*\d/.test(line) ? 'ol' : 'ul';
      if (!list || list.t !== t) { flushL(); list = { t, items: [] }; }
      list.items.push(m[1]); continue;
    }
    if ((m = line.match(/^>\s?(.*)$/))) { flushP(); flushL(); out.push(`<blockquote><p>${inline(m[1])}</p></blockquote>`); continue; }
    if (list && /^\s{2,}/.test(line)) { list.items[list.items.length - 1] += ' ' + line.trim(); continue; }
    flushL(); para.push(line.trim());
  }
  flushP(); flushL();
  return out.join('\n');
}

const SVG = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs><symbol id="eye" viewBox="0 0 1024 1024"><path fill="currentColor" d="M512,320C340.6,320 196.4,420.2 128,512c68.4,91.8 212.6,192 384,192s315.6,-100.2 384,-192C827.6,420.2 683.4,320 512,320zM512,640c-70.7,0 -128,-57.3 -128,-128s57.3,-128 128,-128s128,57.3 128,128S582.7,640 512,640zM512,448c-35.3,0 -64,28.7 -64,64s28.7,64 64,64s64,-28.7 64,-64S547.3,448 512,448z"/></symbol></defs>
</svg>`;

function page({ title, description, urlPath, type, jsonld, main }) {
  const url = SITE + urlPath;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Mirage by Astra">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}/og-image.png">
<meta name="theme-color" content="#fbfbfd">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="stylesheet" href="/styles.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>\n` : ''}</head>
<body>
${SVG}
<header class="legal-nav">
  <div class="nav-in">
    <a class="brand" href="/" aria-label="Mirage by Astra, home">
      <span class="squircle"><svg aria-hidden="true"><use href="#eye"/></svg></span>
      <span class="brand-name">Mirage</span>
      <span class="brand-by">by Astra</span>
    </a>
    <span class="legal-nav-links"><a class="back" href="/resources">Resources</a><a class="back" href="/">&larr; Back to site</a></span>
  </div>
</header>

<main id="main" class="pilot-page seg-page res-page">
${main}
</main>

<footer class="footer">
  <div class="wrap foot-in">
    <span class="brand"><span class="squircle sm"><svg aria-hidden="true"><use href="#eye"/></svg></span><span><b>Mirage</b> by Astra</span></span>
    <div class="foot-links"><a href="/">Home</a><a href="/kyc-fraud">KYC / Fraud</a><a href="/trust-safety">Trust &amp; Safety</a><a href="/newsrooms">Newsrooms</a><a href="/resources">Resources</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/cookies">Cookies</a></div>
    <span class="foot-copy">Mirage 1.2 · © 2026 Astra</span>
  </div>
</footer>
</body>
</html>
`;
}

const fmtDate = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const CTA = `<section class="seg-block seg-ask center" aria-labelledby="h-cta">
      <h2 id="h-cta">Try Mirage on your own clips</h2>
      <p>Mirage gives a triage signal, not proof. Clips are deleted within 25 hours.</p>
      <p><a class="pill cta-strong" href="/pilot">Start a free 14-day pilot</a></p>
      <p class="sample-link"><a href="/sample-report">See a sample report</a></p>
    </section>`;

// ---- build
const articles = fs.existsSync(SRC)
  ? fs.readdirSync(SRC).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => parse(path.join(SRC, f)))
  : [];
articles.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const a of articles) {
  const urlPath = `/resources/${a.slug}`;
  const segLink = a.seg ? `<p class="res-seg"><a href="/${a.seg}">Mirage for ${esc(SEG_LABEL[a.seg])} &rarr;</a></p>` : '';
  const main = `  <article class="wrap pilot-wrap res-article">
    <div class="section-head">
      <p class="eyebrow"><a href="/resources">Resources</a>${a.seg ? ` · ${esc(SEG_LABEL[a.seg])}` : ''}</p>
      <h1 class="pilot-title">${esc(a.title)}</h1>
      <p class="res-date"><time datetime="${a.date}">${fmtDate(a.date)}</time></p>
    </div>
    <div class="res-body">
${md(a.body)}
    </div>
    ${segLink}
    ${CTA}
  </article>`;
  const jsonld = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: a.title, description: a.description, datePublished: a.date,
    url: SITE + urlPath, mainEntityOfPage: SITE + urlPath,
    publisher: { '@type': 'Organization', name: 'Mirage', url: SITE + '/' },
  };
  fs.writeFileSync(path.join(OUT, `${a.slug}.html`),
    page({ title: `${a.title} — Mirage by Astra`, description: a.description, urlPath, type: 'article', jsonld, main }));
}

const list = articles.length
  ? `<ul class="res-list">
${articles.map((a) => `      <li><a href="/resources/${a.slug}"><span class="res-meta"><time datetime="${a.date}">${fmtDate(a.date)}</time>${a.seg ? ` · ${esc(SEG_LABEL[a.seg])}` : ''}</span><strong>${esc(a.title)}</strong><span>${esc(a.description)}</span></a></li>`).join('\n')}
    </ul>`
  : '';
fs.writeFileSync(path.join(OUT, 'index.html'), page({
  title: 'Resources — Mirage by Astra',
  description: 'Guides for KYC, trust and safety and newsroom teams on triaging suspected AI video with Mirage: a triage signal, not proof.',
  urlPath: '/resources', type: 'website', jsonld: null,
  main: `  <div class="wrap pilot-wrap">
    <div class="center section-head">
      <p class="eyebrow">Resources</p>
      <h1 class="pilot-title">Guides for teams checking video.</h1>
    </div>
    ${list}
    ${CTA}
  </div>`,
}));

// sitemap block
const smPath = path.join(PUB, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8').replace(/\s*<!--RESOURCES-->[\s\S]*?<!--\/RESOURCES-->/, '');
const today = new Date().toISOString().slice(0, 10);
const block = ['  <!--RESOURCES-->', `  <url><loc>${SITE}/resources</loc><lastmod>${articles[0]?.date || today}</lastmod></url>`,
  ...articles.map((a) => `  <url><loc>${SITE}/resources/${a.slug}</loc><lastmod>${a.date}</lastmod></url>`), '  <!--/RESOURCES-->'].join('\n');
sm = sm.replace('</urlset>', block + '\n</urlset>');
fs.writeFileSync(smPath, sm);

// segment pages: link to matching article only if it exists
for (const seg of ['kyc-fraud', 'trust-safety', 'newsrooms']) {
  const f = path.join(PUB, `${seg}.html`);
  let s = fs.readFileSync(f, 'utf8');
  const hit = articles.find((a) => a.seg === seg);
  const html = hit ? `<!--RESOURCE-LINK--><p class="sample-link"><a href="/resources/${hit.slug}">Read: ${esc(hit.title)}</a></p><!--/RESOURCE-LINK-->` : '<!--RESOURCE-LINK--><!--/RESOURCE-LINK-->';
  s = s.replace(/<!--RESOURCE-LINK-->(?:[\s\S]*?<!--\/RESOURCE-LINK-->)?/, html);
  fs.writeFileSync(f, s);
}
console.log(`resources: ${articles.length} article(s): ${articles.map((a) => a.slug).join(', ') || '(none)'}`);
