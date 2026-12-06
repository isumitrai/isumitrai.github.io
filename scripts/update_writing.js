/**
 * update_writing.js
 * Reads data/writing.json and injects article cards into writing.html
 * between <!-- WRITING_PLACEHOLDER_START --> and <!-- WRITING_PLACEHOLDER_END -->.
 *
 * Run: node scripts/update_writing.js
 */

const fs   = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'writing.json');
const htmlPath = path.join(__dirname, '..', 'writing.html');

const articles = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

function formatDate(isoStr) {
  const d = new Date(isoStr);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yy = String(d.getFullYear()).slice(-2);
  return `${dd}.${mm}.${yy}`;
}

// ── Build article cards ───────────────────────────────────────────────────────
const cats = ['Design', 'AI & Design', 'Craft'];
const cards = articles.map((a, idx) => {
  const entryNum = a.serial || String(articles.length - idx).padStart(4, '0');
  const activeCat = cats.includes(a.category) ? a.category : 'Design';

  return `      <button type="button" class="note-card" onclick="openGardenNote('${a.id}')">
        <div>
          <div class="note-card-meta">
            <span class="note-card-date">${formatDate(a.date)}</span>
            <span class="note-card-serial">${entryNum}</span>
          </div>
          <h2 class="note-card-title" style="margin-top: 10px;">${a.title}</h2>
        </div>
        <div>
          <div class="note-card-divider">
            <p class="note-card-summary">${a.intro}</p>
          </div>
          <div class="note-cat-row" style="margin-top: 14px;">
            ${cats.map(c => `<span class="note-cat-cell${c === activeCat ? ' is-active' : ''}">${c}</span>`).join('\n            ')}
          </div>
        </div>
      </button>`;
}).join('\n\n');

// ── Inject into HTML ──────────────────────────────────────────────────────────
let html = fs.readFileSync(htmlPath, 'utf8');

const markerRegex = /<!-- WRITING_PLACEHOLDER_START -->[\s\S]*?<!-- WRITING_PLACEHOLDER_END -->/;

if (markerRegex.test(html)) {
  html = html.replace(markerRegex, `<!-- WRITING_PLACEHOLDER_START -->\n${cards}\n      <!-- WRITING_PLACEHOLDER_END -->`);
  fs.writeFileSync(htmlPath, html, 'utf8');
  console.log(`✅  Injected ${articles.length} articles into writing.html`);
} else {
  console.error('❌  <!-- WRITING_PLACEHOLDER_START --> ... <!-- WRITING_PLACEHOLDER_END --> not found in writing.html');
  process.exit(1);
}
