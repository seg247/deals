#!/usr/bin/env node
// generateDealPage.js
// Called by the bot to generate a deal landing page and push to GitHub Pages.
// Usage: node generateDealPage.js --asin B0XXXXX --title "Product Name" --price "$18.XX" --source "@thefreebieguy" --badge "🔥 Hot Deal" --image "https://..."

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const args = process.argv.slice(2);
const get = (flag) => { const i = args.indexOf(flag); return i !== -1 ? args[i + 1] : null; };

const asin    = get('--asin');
const title   = get('--title')  || 'Amazon Deal';
const price   = get('--price')  || '';
const source  = get('--source') || '';
const badge   = get('--badge')  || '🔥 Hot Deal';
const imageUrl = get('--image') || `https://images-na.ssl-images-amazon.com/images/P/${asin}.01._SCLZZZZZZZ_.jpg`;
const affiliateTag = 'noya0b-20';
const siteBase = 'https://seg247.github.io/deals';
const repoDir = path.join(__dirname);

if (!asin) { console.error('--asin is required'); process.exit(1); }

const amazonUrl = `https://www.amazon.com/dp/${asin}?tag=${affiliateTag}`;
const pageUrl   = `${siteBase}/deals/${asin}.html`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} – Shopping With Noya</title>

  <meta property="og:title" content="${badge}: ${title}" />
  <meta property="og:description" content="Tap to grab this deal on Amazon before it's gone! 🛒" />
  <meta property="og:image" content="${imageUrl}" />
  <meta property="og:url" content="${pageUrl}" />
  <meta property="og:type" content="website" />

  <meta http-equiv="refresh" content="2;url=${amazonUrl}" />

  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#0f0f0f;color:#f5f5f5;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center}
    .logo{font-size:2.5rem;margin-bottom:8px}
    .brand{font-size:1rem;color:#888;margin-bottom:32px;font-weight:600;letter-spacing:.5px;text-transform:uppercase}
    .card{background:#1e1e1e;border-radius:18px;overflow:hidden;border:1px solid #2e2e2e;max-width:420px;width:100%;box-shadow:0 12px 40px rgba(0,0,0,.5)}
    .card img{width:100%;height:240px;object-fit:contain;background:#fff;padding:16px}
    .card-body{padding:20px}
    .badge{display:inline-block;background:#ff6b35;color:#fff;font-size:.75rem;font-weight:700;padding:4px 10px;border-radius:20px;text-transform:uppercase;margin-bottom:12px}
    h1{font-size:1.1rem;line-height:1.5;font-weight:700;margin-bottom:10px}
    .price{font-size:1.4rem;font-weight:800;color:#ff6b35;margin-bottom:6px}
    .source{font-size:.8rem;color:#666;margin-bottom:16px}
    .redirect-msg{font-size:.85rem;color:#888;margin-bottom:16px}
    .redirect-msg span{color:#ff6b35;font-weight:700}
    .progress-bar{width:100%;height:4px;background:#2e2e2e;border-radius:2px;overflow:hidden;margin-bottom:20px}
    .progress-fill{height:100%;background:linear-gradient(90deg,#ff6b35,#f7931e);border-radius:2px;animation:fill 2s linear forwards}
    @keyframes fill{from{width:0%}to{width:100%}}
    .cta-btn{display:block;background:linear-gradient(135deg,#ff6b35,#f7931e);color:#fff;text-align:center;padding:14px;border-radius:10px;font-weight:800;font-size:1rem;text-decoration:none}
    .disclosure{margin-top:20px;font-size:.75rem;color:#555}
    .telegram-link{margin-top:32px;font-size:.85rem;color:#888}
    .telegram-link a{color:#5b9cf6;text-decoration:none;font-weight:600}
  </style>
</head>
<body>
  <div class="logo">🛍️</div>
  <div class="brand">Shopping With Noya</div>
  <div class="card">
    <img src="${imageUrl}" alt="${title}" />
    <div class="card-body">
      <span class="badge">${badge}</span>
      <h1>${title}</h1>
      ${price ? `<div class="price">${price}</div>` : ''}
      ${source ? `<div class="source">via ${source}</div>` : ''}
      <div class="redirect-msg">Redirecting to Amazon in <span>2 seconds…</span></div>
      <div class="progress-bar"><div class="progress-fill"></div></div>
      <a class="cta-btn" href="${amazonUrl}">🛒 Grab This Deal on Amazon →</a>
    </div>
  </div>
  <div class="disclosure">#ad — As an Amazon Associate I earn from qualifying purchases.</div>
  <div class="telegram-link">📲 More deals → <a href="https://t.me/shoppingwithnoya">t.me/shoppingwithnoya</a></div>
</body>
</html>`;

const outPath = path.join(repoDir, 'deals', `${asin}.html`);
fs.mkdirSync(path.join(repoDir, 'deals'), { recursive: true });
fs.writeFileSync(outPath, html);
console.log(`[PageGen] ✅ Generated: ${outPath}`);
console.log(`[PageGen] 🔗 URL will be: ${pageUrl}`);

// Git commit + push
try {
  process.env.PATH += ';C:\\Program Files\\Git\\cmd';
  execSync(`git -C "${repoDir}" add deals/${asin}.html`, { stdio: 'inherit' });
  execSync(`git -C "${repoDir}" commit -m "deal: add page for ASIN ${asin}"`, { stdio: 'inherit' });
  execSync(`git -C "${repoDir}" push`, { stdio: 'inherit' });
  console.log(`[PageGen] 🚀 Pushed to GitHub Pages!`);
} catch (e) {
  console.error('[PageGen] ⚠️  Git push failed:', e.message);
}

// Output the page URL for the bot to use
console.log(`DEAL_PAGE_URL=${pageUrl}`);
