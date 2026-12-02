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

// ── Build playground cards ────────────────────────────────────────────────────
const cards = items.map((item, idx) => {
  const entryNum = String(16 - idx).padStart(4, '0');
  const dateStr = item.date || `01.01.${String(item.year).slice(-2)}`;
  const footer = item.shopItem
    ? `<div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--line); display:flex; justify-content:space-between; align-items:center;">
              <span class="shop-edition-badge">${item.shopEdition}</span>
              <a href="${item.inquiryLink}" class="pg-shop-btn">
                <span>Inquire Print</span>
                <span class="shahi-arrow">&nearr;</span>
              </a>
            </div>`
    : `<div class="pg-foot">
              <span>${item.studio}</span>
              <span class="shahi-arrow">&nearr;</span>
            </div>`;

  return `      <article class="pg-card-rich" data-category="${item.category}">
        <div class="pg-preview">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
        </div>
        <div class="pg-meta-body">
          <div class="pg-cat-row">
            <span class="entry-index">${entryNum} &middot; ${item.tags.join(' &middot; ')}</span>
            <span class="pg-year entry-date">${dateStr}</span>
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
