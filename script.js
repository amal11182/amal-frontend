// SVG illustrations per product id (kept on the front-end, data comes from the API)
const PRODUCT_SVGS = {
  foundation: `
    <svg viewBox="0 0 150 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="75" cy="182" rx="38" ry="6" fill="#FFC9DF"/>
      <rect x="35" y="60" width="80" height="112" rx="16" fill="#FFB3D1"/>
      <rect x="35" y="60" width="80" height="112" rx="16" fill="url(#glassGrad)" fill-opacity="0.5"/>
      <rect x="42" y="72" width="18" height="88" rx="9" fill="#FFFFFF" fill-opacity="0.45"/>
      <rect x="46" y="20" width="58" height="46" rx="10" fill="#FF6FA5"/>
      <rect x="46" y="20" width="58" height="46" rx="10" fill="#FF3E8A" fill-opacity="0.15"/>
      <rect x="60" y="8" width="30" height="16" rx="6" fill="#D6266B"/>
      <circle cx="75" cy="120" r="20" fill="#FFFFFF"/>
      <text x="75" y="126" font-family="Arial" font-size="12" font-weight="bold" fill="#D6266B" text-anchor="middle">AB</text>
      <defs>
        <linearGradient id="glassGrad" x1="35" y1="60" x2="115" y2="172" gradientUnits="userSpaceOnUse">
          <stop stop-color="#ffffff"/>
          <stop offset="1" stop-color="#FF6FA5"/>
        </linearGradient>
      </defs>
    </svg>`,
  mascara: `
    <svg viewBox="0 0 150 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="75" cy="182" rx="30" ry="6" fill="#FFC9DF"/>
      <rect x="63" y="10" width="24" height="70" rx="10" fill="#5A2340"/>
      <rect x="66" y="4" width="18" height="14" rx="4" fill="#D6266B"/>
      <rect x="70" y="80" width="10" height="70" fill="#5A2340"/>
      <path d="M65 150 Q75 178 85 150 Z" fill="#5A2340"/>
      <circle cx="70" cy="30" r="2" fill="#FF9CC3"/>
      <circle cx="80" cy="45" r="2" fill="#FF9CC3"/>
      <circle cx="72" cy="60" r="2" fill="#FF9CC3"/>
      <rect x="60" y="8" width="30" height="8" rx="4" fill="#FF6FA5"/>
    </svg>`,
  lipstick: `
    <svg viewBox="0 0 150 190" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="75" cy="182" rx="26" ry="6" fill="#FFC9DF"/>
      <path d="M60 40 Q75 10 90 40 L90 60 L60 60 Z" fill="#FF3E8A"/>
      <path d="M60 40 Q75 20 90 40" fill="#FF6FA5"/>
      <rect x="55" y="60" width="40" height="30" rx="4" fill="#FFD6E8"/>
      <rect x="52" y="90" width="46" height="70" rx="10" fill="#FF6FA5"/>
      <rect x="52" y="90" width="46" height="24" rx="10" fill="#FFFFFF" fill-opacity="0.35"/>
      <rect x="60" y="130" width="30" height="4" rx="2" fill="#FFFFFF" fill-opacity="0.5"/>
      <rect x="60" y="140" width="30" height="4" rx="2" fill="#FFFFFF" fill-opacity="0.5"/>
    </svg>`
};

function renderProductCard(product) {
  const shadeDots = product.shades
    .map((color) => `<span style="background:${color};"></span>`)
    .join('');

  return `
    <div class="product-card">
      ${product.badge ? `<div class="ribbon">${product.badge}</div>` : ''}
      ${PRODUCT_SVGS[product.id] || ''}
      <h3>${product.name}</h3>
      <p class="desc">${product.desc}</p>
      <div class="shades">${shadeDots}</div>
      <div class="price-row"><span class="price">$${product.price}</span></div>
      <button class="add-btn" type="button">Add to Bag</button>
    </div>
  `;
}

async function loadProducts() {
  const container = document.getElementById('product-row');
  try {
    const res = await fetch('/api/products');
    if (!res.ok) throw new Error('Request failed');
    const products = await res.json();
    container.innerHTML = products.map(renderProductCard).join('');
  } catch (err) {
    container.innerHTML = '<p style="text-align:center; grid-column:1/-1;">Could not load products right now 💔</p>';
    console.error('Failed to load products:', err);
  }
}

function setupNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const messageEl = document.getElementById('newsletter-message');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput.value })
      });
      const data = await res.json();

      messageEl.style.display = 'block';
      if (res.ok) {
        messageEl.textContent = data.message;
        submitBtn.textContent = 'Welcome! ✓';
        emailInput.disabled = true;
      } else {
        messageEl.textContent = data.error || 'Something went wrong.';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Sign Me Up';
      }
    } catch (err) {
      messageEl.style.display = 'block';
      messageEl.textContent = 'Network error — please try again.';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign Me Up';
      console.error('Newsletter signup failed:', err);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  setupNewsletterForm();
});
