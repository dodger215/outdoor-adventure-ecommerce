import './style.css';

AOS.init({ duration: 800, once: true });
lucide.createIcons();
const API = 'https://dummyjson.com/products';

async function initProducts() {
  const grid = document.getElementById('productGrid');
  try {
    const res = await fetch(`${API}/category/sports-accessories?limit=4`);
    const res2 = await fetch(`${API}/category/sunglasses?limit=4`);
    const data1 = await res.json();
    const data2 = await res2.json();
    
    const products = [...data1.products, ...data2.products];
    
    grid.innerHTML = products.map((p, i) => `
      <div class="gear-card" data-aos="fade-up" data-aos-delay="${(i%4)*100}">
        <div class="gear-img">
          <img src="${p.thumbnail}" alt="${p.title}">
        </div>
        <div class="gear-info">
          <p class="gear-cat">${p.category.replace('-',' ')}</p>
          <h3 class="gear-title">${p.title}</h3>
          <p class="gear-price">$${p.price}</p>
        </div>
        <button class="gear-add"><i data-lucide="plus"></i></button>
      </div>
    `).join('');
    lucide.createIcons();
  } catch (e) {
    grid.innerHTML = '<p style="text-align:center; width:100%">Failed to load equipment.</p>';
  }
}

document.addEventListener('DOMContentLoaded', initProducts);
