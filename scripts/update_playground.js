/**
 * update_playground.js
 * Reads data/playground.json and injects pg-card-rich cards into playground.html
 * between <!-- PLAYGROUND_PLACEHOLDER_START --> and <!-- PLAYGROUND_PLACEHOLDER_END -->.
 *
 * Run: node scripts/update_playground.js
 */

const fs   = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'playground.json');
const htmlPath = path.join(__dirname, '..', 'playground.html');

const items = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// ── Build playground cards (2x2 minimal 3:1 image-to-content) ─────────────────
const cards = items.map((item, idx) => {
  const entryNum = String(idx + 1).padStart(2, '0');
  const footer = item.shopItem
    ? `<div style="margin-top:8px; padding-top:8px; border-top:1px dashed var(--line-strong); display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <span style="font-family:var(--font-mono); font-size:10.5px; color:var(--ink-muted);">${item.shopEdition}</span>
              <a href="${item.inquiryLink}" style="font-family:var(--font-mono); font-size:11px; color:var(--accent);">Inquire &rarr;</a>
            </div>`
    : '';

  return `      <article class="pg-card-rich" data-category="${item.category}">
        <div class="pg-preview">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
        </div>
        <div class="pg-meta-body">
          <div class="pg-cat-row">
            <span style="color:var(--accent); font-weight:600;">${entryNum}</span>
            <span>${item.year}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          ${footer}
        </div>
      </article>`;
}).join('\n\n');

// ── Inject into HTML ──────────────────────────────────────────────────────────
let html = fs.readFileSync(htmlPath, 'utf8');

const markerRegex = /<!-- PLAYGROUND_PLACEHOLDER_START -->[\s\S]*?<!-- PLAYGROUND_PLACEHOLDER_END -->/;

if (markerRegex.test(html)) {
  html = html.replace(markerRegex, `<!-- PLAYGROUND_PLACEHOLDER_START -->\n${cards}\n      <!-- PLAYGROUND_PLACEHOLDER_END -->`);
  fs.writeFileSync(htmlPath, html, 'utf8');
  console.log(`✅  Injected ${items.length} playground cards into playground.html`);
} else {
  console.error('❌  <!-- PLAYGROUND_PLACEHOLDER_START --> ... <!-- PLAYGROUND_PLACEHOLDER_END --> not found in playground.html');
  process.exit(1);
}
