import { configureStore, createSlice } from '@reduxjs/toolkit';
import { items } from './productData';

const prices = items.map((i) => i.price);
const MIN = Math.min(...prices);
const MAX = Math.max(...prices);

const loadCart = () => {
  try {
    const c = JSON.parse(localStorage.getItem('cart'));
    return Array.isArray(c) ? c : [];
  } catch {
    return [];
  }
};

const shop = createSlice({
  name: 'shop',
  initialState: {
    cart: loadCart(),
    sidebarOpen: false,
    cartOpen: false,
    toast: null,
    filters: { search: '', company: 'all', price: MAX, shipping: false, sort: 'featured' },
  },
  reducers: {
    toggleSidebar: (s, a) => { s.sidebarOpen = a.payload ?? !s.sidebarOpen; },
    toggleCart: (s, a) => { s.cartOpen = a.payload ?? !s.cartOpen; },
    addToCart: (s, a) => {
      const id = a.payload;
      const found = s.cart.find((i) => i.id === id);
      if (found) found.count += 1;
      else s.cart.push({ id, count: 1 });
      const p = items.find((i) => i.id === id);
      s.toast = { id: Date.now(), text: `${p.title} added to cart` };
    },
    decrement: (s, a) => {
      const found = s.cart.find((i) => i.id === a.payload);
      if (!found) return;
      found.count -= 1;
      if (found.count <= 0) s.cart = s.cart.filter((i) => i.id !== a.payload);
    },
    removeItem: (s, a) => { s.cart = s.cart.filter((i) => i.id !== a.payload); },
    clearCart: (s) => { s.cart = []; },
    setFilter: (s, a) => { s.filters[a.payload.name] = a.payload.value; },
    resetFilters: (s) => {
      s.filters = { search: '', company: 'all', price: MAX, shipping: false, sort: 'featured' };
    },
    clearToast: (s) => { s.toast = null; },
  },
});

export const {
  toggleSidebar, toggleCart, addToCart, decrement, removeItem,
  clearCart, setFilter, resetFilters, clearToast,
} = shop.actions;

export const store = configureStore({ reducer: { shop: shop.reducer } });

store.subscribe(() => {
  localStorage.setItem('cart', JSON.stringify(store.getState().shop.cart));
});

export const PRICE_MIN = MIN;
export const PRICE_MAX = MAX;
export const companies = [...new Set(items.map((i) => i.company))];

// selectors
export const selectCartDetailed = (st) =>
  st.shop.cart
    .map((c) => {
      const p = items.find((i) => i.id === c.id);
      return p ? { ...p, count: c.count, total: +(p.price * c.count).toFixed(2) } : null;
    })
    .filter(Boolean);

export const selectTotals = (st) => {
  const list = selectCartDetailed(st);
  const subTotal = +list.reduce((a, i) => a + i.total, 0).toFixed(2);
  const tax = +(subTotal * 0.2).toFixed(2);
  return {
    count: list.reduce((a, i) => a + i.count, 0),
    subTotal,
    tax,
    total: +(subTotal + tax).toFixed(2),
  };
};

export const filterProducts = (f) => {
  const q = f.search.trim().toLowerCase();
  let out = items.filter(
    (i) =>
      i.price <= Number(f.price) &&
      (f.company === 'all' || i.company === f.company) &&
      (!f.shipping || i.freeShipping) &&
      (!q || i.title.toLowerCase().includes(q) || i.company.toLowerCase().includes(q))
  );
  if (f.sort === 'low') out = [...out].sort((a, b) => a.price - b.price);
  if (f.sort === 'high') out = [...out].sort((a, b) => b.price - a.price);
  if (f.sort === 'name') out = [...out].sort((a, b) => a.title.localeCompare(b.title));
  return out;
};
