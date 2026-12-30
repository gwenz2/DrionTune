import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const siteDir = __dirname;
const docsDir = join(rootDir, 'docs');

const siteData = JSON.parse(readFileSync(join(siteDir, 'data', 'site.json'), 'utf8'));
const baseLayout = readFileSync(join(siteDir, 'layouts', 'base.html'), 'utf8');
const navPartial = readFileSync(join(siteDir, 'partials', 'nav.html'), 'utf8');
const footerPartial = readFileSync(join(siteDir, 'partials', 'footer.html'), 'utf8');
const ctaBandPartial = readFileSync(join(siteDir, 'partials', 'cta-band.html'), 'utf8');

function replaceTokens(template, tokens) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    if (Object.prototype.hasOwnProperty.call(tokens, key)) {
      return String(tokens[key]);
    }
    throw new Error(`Unresolved template placeholder: {{${key}}}`);
  });
}

function extractBlock(source, marker) {
  const startTag = `<!-- ${marker} -->`;
  const endTag = `<!-- /${marker} -->`;
  const startIdx = source.indexOf(startTag);
  if (startIdx === -1) return { extracted: '', rest: source };
  const endIdx = source.indexOf(endTag, startIdx);
  if (endIdx === -1) {
    throw new Error(`Unclosed block marker: ${marker}`);
  }
  const extracted = source.slice(startIdx + startTag.length, endIdx).trimEnd();
  const rest = (source.slice(0, startIdx) + source.slice(endIdx + endTag.length)).replace(/^\r?\n/, '');
  return { extracted: extracted.replace(/^\r?\n/, ''), rest };
}

// 1. Concatenate modular CSS into docs/assets/site.css
const cssOrder = ['tokens.css', 'base.css', 'components.css', 'pages.css'];
const combinedCss = cssOrder
  .map((file) => `/* === ${file} === */\n` + readFileSync(join(siteDir, 'styles', file), 'utf8').trim())
  .join('\n\n') + '\n';

mkdirSync(join(docsDir, 'assets'), { recursive: true });
writeFileSync(join(docsDir, 'assets', 'site.css'), combinedCss, 'utf8');

// 2. Copy site.js into docs/assets/site.js
const siteJs = readFileSync(join(siteDir, 'scripts', 'site.js'), 'utf8');
writeFileSync(join(docsDir, 'assets', 'site.js'), siteJs, 'utf8');

// 3. Route table
const routes = [
  {
    src: 'index.html',
    out: 'index.html',
    assetPrefix: '',
    activeNav: '',
    title: 'DrionTune — Non-Root ADB & Shizuku Game Booster for Android',
    description: 'Non-root Wireless ADB & Shizuku game booster for 3GB–6GB RAM Android. Freeze background apps to 0% CPU/RAM, scale GPU via wm size, and auto-close ADB.',
    canonical: `${siteData.siteUrl}/`,
    sitemap: { loc: `${siteData.siteUrl}/`, priority: '1.0', changefreq: 'weekly' },
  },
  {
    src: 'guide.html',
    out: 'guide.html',
    assetPrefix: '',
    activeNav: 'guide',
    title: 'Setup Guide & Step 3 Fix — DrionTune',
    description: 'Step-by-step setup guide for DrionTune on Android (Direct Wireless ADB, Shizuku, 1-Click Activator) and Windows PC, plus fixes for Step 3 Pending by phone brand.',
    canonical: `${siteData.siteUrl}/guide.html`,
    sitemap: { loc: `${siteData.siteUrl}/guide.html`, priority: '0.9', changefreq: 'weekly' },
  },
  {
    src: 'patch-notes.html',
    out: 'patch-notes.html',
    assetPrefix: '',
    activeNav: 'patch-notes',
    title: `Patch Notes v${siteData.version} (v1.2.2 → v${siteData.version}) — DrionTune`,
    description: `Full DrionTune v${siteData.version} release patch notes: Direct Wireless ADB, 1-Click Activator, Real-Time FPS Overlay, Anti-Cheat Safe Mode, and major v${siteData.version} speed fixes.`,
    canonical: `${siteData.siteUrl}/patch-notes.html`,
    sitemap: { loc: `${siteData.siteUrl}/patch-notes.html`, priority: '0.8', changefreq: 'monthly' },
  },
  {
    src: 'fix-lag-4gb-ram.html',
    out: 'fix-lag-4gb-ram.html',
    assetPrefix: '',
    activeNav: 'guide',
    title: 'Fix MLBB & CODM Lag on 4GB RAM Android (No Root) — DrionTune',
    description: 'Practical no-root checklist to stop frame drops, stutter, and RAM kills in Mobile Legends, CODM, and PUBG on 4GB RAM Android phones using DrionTune.',
    canonical: `${siteData.siteUrl}/fix-lag-4gb-ram.html`,
    sitemap: { loc: `${siteData.siteUrl}/fix-lag-4gb-ram.html`, priority: '0.8', changefreq: 'monthly' },
  },
  {
    src: 'android-10-usb-adb.html',
    out: 'android-10-usb-adb.html',
    assetPrefix: '',
    activeNav: 'guide',
    title: 'Android 8–10 USB & PC ADB Setup Guide — DrionTune',
    description: 'How to activate DrionTune on Android 8, 9, and 10 phones without Wireless Debugging using the 1-Click WebUSB Activator, OTG, or DrionTune PC Edition.',
    canonical: `${siteData.siteUrl}/android-10-usb-adb.html`,
    sitemap: { loc: `${siteData.siteUrl}/android-10-usb-adb.html`, priority: '0.8', changefreq: 'monthly' },
  },
  {
    src: 'activate.html',
    out: 'activate.html',
    assetPrefix: '',
    activeNav: 'activate',
    title: 'DrionTune — 1-Click USB Activator',
    description: 'Activate DrionTune on Android 8–16 in one click via WebUSB from a PC or another Android phone (OTG). No download required.',
    canonical: `${siteData.siteUrl}/activate.html`,
    sitemap: { loc: `${siteData.siteUrl}/activate.html`, priority: '0.8', changefreq: 'monthly' },
  },
  {
    src: 'activate.html',
    out: 'activate/index.html',
    assetPrefix: '../',
    activeNav: 'activate',
    title: 'DrionTune — 1-Click USB Activator',
    description: 'Activate DrionTune on Android 8–16 in one click via WebUSB from a PC or another Android phone (OTG). No download required.',
    canonical: `${siteData.siteUrl}/activate.html`,
  },
  {
    src: 'privacy.html',
    out: 'privacy.html',
    assetPrefix: '',
    activeNav: '',
    title: 'Privacy Policy — DrionTune',
    description: 'DrionTune Privacy Policy covering local Shizuku telemetry, Unity Ads, Gumroad Pro license verification, and DrionTune Pay.',
    canonical: `${siteData.siteUrl}/privacy.html`,
    sitemap: { loc: `${siteData.siteUrl}/privacy.html`, priority: '0.3', changefreq: 'yearly' },
  },
  {
    src: 'privacy-play.html',
    out: 'privacy-play.html',
    assetPrefix: '',
    activeNav: '',
    title: 'Privacy Policy (Google Play) — DrionTune',
    description: 'Privacy Policy for DrionTune on Google Play (com.balajedrion.driontune): local Shizuku/ADB processing and Unity Ads SDK disclosures.',
    canonical: `${siteData.siteUrl}/privacy-play.html`,
    sitemap: { loc: `${siteData.siteUrl}/privacy-play.html`, priority: '0.3', changefreq: 'yearly' },
  },
  {
    src: 'play.html',
    out: 'play.html',
    assetPrefix: '',
    activeNav: '',
    title: 'DrionTune (Google Play) — Android System & Game Utility',
    description: 'Official information and support page for DrionTune on Google Play (com.balajedrion.driontune).',
    canonical: `${siteData.siteUrl}/play.html`,
    sitemap: { loc: `${siteData.siteUrl}/play.html`, priority: '0.5', changefreq: 'monthly' },
  },
  {
    src: 'terms.html',
    out: 'terms.html',
    assetPrefix: '',
    activeNav: '',
    title: 'Terms of Use — DrionTune',
    description: 'DrionTune Terms of Use covering Shizuku/ADB system modifications, Pro licenses, refunds, and non-affiliation.',
    canonical: `${siteData.siteUrl}/terms.html`,
    sitemap: { loc: `${siteData.siteUrl}/terms.html`, priority: '0.3', changefreq: 'yearly' },
  },
  {
    src: 'feedback.html',
    out: 'feedback.html',
    assetPrefix: '',
    activeNav: '',
    title: 'Quick Feedback — DrionTune',
    description: 'Tell us if DrionTune is already good or needs another update. Takes 15 seconds—no login required.',
    canonical: `${siteData.siteUrl}/feedback.html`,
    sitemap: { loc: `${siteData.siteUrl}/feedback.html`, priority: '0.5', changefreq: 'monthly' },
  },
  {
    src: 'feedback.html',
    out: 'feedback/index.html',
    assetPrefix: '../',
    activeNav: '',
    title: 'Quick Feedback — DrionTune',
    description: 'Tell us if DrionTune is already good or needs another update. Takes 15 seconds—no login required.',
    canonical: `${siteData.siteUrl}/feedback.html`,
  },
];

// 4. Render all routes
const builtFiles = [];
for (const route of routes) {
  const rawPage = readFileSync(join(siteDir, 'pages', route.src), 'utf8');
  const { extracted: extraHeadRaw, rest: afterHead } = extractBlock(rawPage, 'EXTRA_HEAD');
  const { extracted: extraScriptsRaw, rest: pageBodyRaw } = extractBlock(afterHead, 'EXTRA_SCRIPTS');

  const navState = {
    currentFeatures: '',
    currentGuide: route.activeNav === 'guide' ? ' aria-current="page"' : '',
    currentActivate: route.activeNav === 'activate' ? ' aria-current="page"' : '',
    currentPatchNotes: route.activeNav === 'patch-notes' ? ' aria-current="page"' : '',
    currentPricing: '',
  };

  const baseTokens = {
    ...siteData,
    assetPrefix: route.assetPrefix,
    ...navState,
  };

  const renderedNav = replaceTokens(navPartial, baseTokens);
  const renderedFooter = replaceTokens(footerPartial, baseTokens);
  const renderedCtaBand = replaceTokens(ctaBandPartial, baseTokens);

  const pageTokens = {
    ...baseTokens,
    ctaBand: renderedCtaBand,
  };

  const renderedContent = replaceTokens(pageBodyRaw, pageTokens).trimEnd();
  const renderedExtraHead = extraHeadRaw ? replaceTokens(extraHeadRaw, pageTokens) : '';
  const renderedExtraScripts = extraScriptsRaw ? replaceTokens(extraScriptsRaw, pageTokens) : '';

  const html = replaceTokens(baseLayout, {
    ...pageTokens,
    title: route.title,
    description: route.description,
    canonical: route.canonical,
    extraHead: renderedExtraHead,
    nav: renderedNav,
    content: renderedContent,
    footer: renderedFooter,
    extraScripts: renderedExtraScripts,
  });

  const outPath = join(docsDir, route.out);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, 'utf8');
  builtFiles.push(route.out);
}

// 5. Generate docs/sitemap.xml
const sitemapUrls = routes
  .filter((r) => r.sitemap)
  .map(
    (r) => `  <url>
    <loc>${r.sitemap.loc}</loc>
    <lastmod>${siteData.updatedDate}</lastmod>
    <changefreq>${r.sitemap.changefreq}</changefreq>
    <priority>${r.sitemap.priority}</priority>
  </url>`
  )
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`;
writeFileSync(join(docsDir, 'sitemap.xml'), sitemapXml, 'utf8');

// 6. Remove legacy docs/styles.css if no HTML file references it
const legacyCssPath = join(docsDir, 'styles.css');
if (existsSync(legacyCssPath)) {
  const anyRef = builtFiles.some((f) =>
    readFileSync(join(docsDir, f), 'utf8').includes('styles.css')
  );
  if (!anyRef) {
    rmSync(legacyCssPath);
    console.log('Removed legacy docs/styles.css');
  }
}

console.log(`Built ${builtFiles.length} HTML files, docs/assets/site.css, docs/assets/site.js, and docs/sitemap.xml`);
for (const f of builtFiles) {
  console.log(`  - docs/${f}`);
}
