import './style.css';
import { cartStore } from './store.js';

lucide.createIcons();
cartStore.updateBadge();

const cartItems = document.getElementById('cartItems');
const subTotal = document.getElementById('subTotal');
const totalAmt = document.getElementById('totalAmt');

function render() {
  const cart = cartStore.getCart();
  if (!cart.length) {
    cartItems.innerHTML = '<div style="background:var(--bg-panel); padding:4rem; text-align:center;"><p style="font-size:1.25rem; color:var(--text-mut); margin-bottom:2rem;">Loadout empty.</p><a href="/products.html" class="btn-solid">Armory</a></div>';
    document.getElementById('cartLayout').style.gridTemplateColumns = '1fr';
    document.getElementById('cartLayout').children[1].style.display = 'none';
    return;
  }
  
  document.getElementById('cartLayout').style.gridTemplateColumns = '2fr 1fr';
  document.getElementById('cartLayout').children[1].style.display = 'block';

  let sub = 0;
  cartItems.innerHTML = cart.map(item => {
    sub += item.price * item.quantity;
    return `
      <div style="display:flex; align-items:center; gap:2rem; padding:1.5rem; margin-bottom:1rem; background:var(--bg-panel);">
        <div style="width:100px; height:100px; display:flex; align-items:center; justify-content:center; background:#222;">
          <img src="${item.thumbnail}" style="width:100%; height:100%; object-fit:contain; filter:grayscale(20%)">
        </div>
        <div style="flex:1">
          <h3 class="heading" style="font-size:1.25rem; margin-bottom:0.25rem;">${item.title}</h3>
          <p style="color:var(--text-mut); font-weight:600;">$${item.price}</p>
        </div>
        <div style="display:flex; align-items:center; border:1px solid #333;">
          <button onclick="window.updateQty(${item.id}, ${item.quantity-1})" style="width:2.5rem; height:2.5rem; background:transparent; border:none; color:var(--text-main); cursor:pointer;">-</button>
          <span style="width:2rem; text-align:center; font-weight:700;">${item.quantity}</span>
          <button onclick="window.updateQty(${item.id}, ${item.quantity+1})" style="width:2.5rem; height:2.5rem; background:transparent; border:none; color:var(--text-main); cursor:pointer;">+</button>
        </div>
        <button onclick="window.removeItem(${item.id})" style="background:transparent; border:none; color:#ef4444; cursor:pointer; margin-left:1rem;"><i data-lucide="trash-2"></i></button>
      </div>
    `;
  }).join('');
  lucide.createIcons();
  
  subTotal.textContent = `$${sub.toFixed(2)}`;
  totalAmt.textContent = `$${sub.toFixed(2)}`;
}

window.updateQty = (id, q) => { if(q>=1) { cartStore.updateQuantity(id, q); render(); }};
window.removeItem = id => { cartStore.removeFromCart(id); render(); };

document.addEventListener('DOMContentLoaded', render);
