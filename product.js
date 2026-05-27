import './style.css';
import { cartStore } from './store.js';

lucide.createIcons();
cartStore.updateBadge();

const container = document.getElementById('productContainer');
const id = new URLSearchParams(window.location.search).get('id');
let qty = 1;

async function load() {
  if (!id) return;
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const p = await res.json();
    document.title = `${p.title} - SUMMIT`;
    
    const pJson = JSON.stringify(p).replace(/'/g, "&#39;");
    
    container.innerHTML = `
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:4rem; align-items:center;">
        <div style="background:#222; padding:4rem; display:flex; align-items:center; justify-content:center; position:relative;">
          <img src="${p.thumbnail}" alt="${p.title}" style="width:100%; max-height:500px; object-fit:contain; filter:drop-shadow(0 20px 30px rgba(0,0,0,0.5));">
        </div>
        <div>
          <p class="gear-cat" style="font-size:1rem; margin-bottom:1rem;">${p.category}</p>
          <h1 class="heading" style="font-size:3.5rem; margin-bottom:1.5rem; line-height:1.1">${p.title}</h1>
          <p style="font-size:2.5rem; font-weight:700; color:var(--primary); margin-bottom:1.5rem;">$${p.price}</p>
          <div style="border-left:4px solid var(--primary); padding-left:1.5rem; margin-bottom:3rem;">
            <p style="color:var(--text-mut); font-size:1.125rem; line-height:1.6; margin:0;">${p.description}</p>
          </div>
          
          <div style="display:flex; gap:1.5rem; align-items:center;">
            <div style="display:flex; align-items:center; border:2px solid #333; height:3.5rem;">
              <button onclick="window.updateQty(-1)" style="width:3rem; background:transparent; border:none; color:var(--text-main); font-size:1.5rem; cursor:pointer">-</button>
              <span id="qtyDisplay" style="width:3rem; text-align:center; font-weight:700; font-size:1.25rem;">1</span>
              <button onclick="window.updateQty(1)" style="width:3rem; background:transparent; border:none; color:var(--text-main); font-size:1.5rem; cursor:pointer">+</button>
            </div>
            <button onclick='window.addToCart(${pJson})' class="btn-solid" style="flex:1; height:3.5rem; display:flex; justify-content:center; align-items:center; gap:0.5rem;">
              <i data-lucide="shopping-bag" style="width:20px"></i> ADD TO LOADOUT
            </button>
          </div>
        </div>
      </div>
    `;
    lucide.createIcons();
  } catch (e) {
    container.innerHTML = '<p>Signal lost.</p>';
  }
}

window.updateQty = d => { qty = Math.max(1, qty + d); document.getElementById('qtyDisplay').textContent = qty; };
window.addToCart = p => { cartStore.addToCart(p, qty); qty = 1; document.getElementById('qtyDisplay').textContent = 1; };

document.addEventListener('DOMContentLoaded', load);
