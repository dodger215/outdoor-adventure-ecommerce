import './style.css';
import { cartStore } from './store.js';

lucide.createIcons();
cartStore.updateBadge();

const API = 'https://dummyjson.com/products';
const grid = document.getElementById('productGrid');
const filterCats = document.getElementById('filterCats');
const loadMoreBtn = document.getElementById('loadMore');

let skip = 0, LIMIT = 12;
let currentCat = new URLSearchParams(window.location.search).get('category') || '';

const catList = [
  { slug: '', label: 'ALL GEAR' },
  { slug: 'sports-accessories', label: 'EQUIPMENT' },
  { slug: 'sunglasses', label: 'EYEWEAR' },
  { slug: 'mens-shoes', label: 'FOOTWEAR' },
  { slug: 'mens-watches', label: 'SURVIVAL TECH' }
];

function renderCats() {
  filterCats.innerHTML = catList.map(c => `
    <button class="btn-solid" data-slug="${c.slug}" style="padding:0.5rem 1.5rem; font-size:1rem; ${c.slug === currentCat ? '' : 'background:transparent; border:1px solid var(--primary); color:var(--primary)'}">
      ${c.label}
    </button>
  `).join('');
  
  filterCats.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      currentCat = e.target.dataset.slug;
      const url = new URL(window.location);
      currentCat ? url.searchParams.set('category', currentCat) : url.searchParams.delete('category');
      window.history.pushState({}, '', url);
      renderCats();
      loadProducts(true);
    });
  });
}

async function loadProducts(reset = false) {
  if (reset) { skip = 0; grid.innerHTML = `<div style="grid-column:1/-1;display:flex;"><div class="loader"></div></div>`; loadMoreBtn.style.display = 'none'; }
  try {
    const url = currentCat ? `${API}/category/${currentCat}?limit=${LIMIT}&skip=${skip}` : `${API}?limit=${LIMIT}&skip=${skip}`;
    const res = await fetch(url);
    const data = await res.json();
    if (reset) grid.innerHTML = '';
    
    data.products.forEach(p => {
      const card = document.createElement('div');
      card.className = 'gear-card';
      const pJson = JSON.stringify(p).replace(/'/g, "&#39;");
      card.innerHTML = `
        <a href="/product.html?id=${p.id}" style="text-decoration:none; color:inherit; display:block">
          <div class="gear-img"><img src="${p.thumbnail}" alt="${p.title}"></div>
          <div class="gear-info">
            <p class="gear-cat">${p.category.replace('-',' ')}</p>
            <h3 class="gear-title">${p.title}</h3>
            <p class="gear-price">$${p.price}</p>
          </div>
        </a>
        <button onclick='window.addToCart(${pJson})' class="gear-add"><i data-lucide="plus"></i></button>
      `;
      grid.appendChild(card);
    });
    lucide.createIcons();
    skip += LIMIT;
    loadMoreBtn.style.display = skip < data.total ? 'inline-block' : 'none';
  } catch (e) {
    grid.innerHTML = '<p style="text-align:center; width:100%">Comms Failure. Retrying...</p>';
  }
}

window.addToCart = p => cartStore.addToCart(p);
loadMoreBtn.addEventListener('click', () => loadProducts(false));

document.addEventListener('DOMContentLoaded', () => {
  renderCats();
  loadProducts(true);
});
