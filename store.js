export const cartStore = {
  getCart()  { return JSON.parse(localStorage.getItem('maison-cart')) || []; },
  saveCart(c){ localStorage.setItem('maison-cart', JSON.stringify(c)); },
  addToCart(product, quantity = 1) {
    const cart = this.getCart();
    const ex = cart.find(i => i.id === product.id);
    if (ex) ex.quantity += quantity;
    else cart.push({ ...product, quantity });
    this.saveCart(cart); this.updateBadge();
    this._toast(`Added to collection`);
  },
  removeFromCart(id) { this.saveCart(this.getCart().filter(i => i.id !== id)); this.updateBadge(); },
  updateQuantity(id, qty) {
    const cart = this.getCart();
    const item = cart.find(i => i.id === id);
    if (item) { item.quantity = Math.max(1, qty); this.saveCart(cart); this.updateBadge(); }
  },
  updateBadge() {
    const count = this.getCart().reduce((s, i) => s + i.quantity, 0);
    document.querySelectorAll('.cart-badge').forEach(b => { b.textContent = count; });
  },
  formatPrice(p) { return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(p); },
  _toast(msg) {
    const t = document.createElement('div'); t.className = 'toast';
    t.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>${msg}`;
    document.body.appendChild(t);
    setTimeout(() => { t.style.opacity='0'; t.style.transition='opacity .3s'; setTimeout(()=>t.remove(),300); }, 2500);
  }
};
