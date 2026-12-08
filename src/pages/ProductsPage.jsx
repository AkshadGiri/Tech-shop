import React, { useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaUndo } from 'react-icons/fa';
import { Page, PageHero } from '../components/Fx';
import Product from '../components/Product';
import {
  setFilter, resetFilters, filterProducts, companies, PRICE_MIN, PRICE_MAX,
} from '../store/store';

export default function ProductsPage() {
  const dispatch = useDispatch();
  const f = useSelector((s) => s.shop.filters);
  const list = useMemo(() => filterProducts(f), [f]);
  const set = (name, value) => dispatch(setFilter({ name, value }));

  return (
    <Page>
      <PageHero
        crumb="Products"
        title={<>Our <span className="grad-text">collection</span></>}
        subtitle="Search, filter and sort to find exactly what you need."
      />
      <section className="container" style={{ paddingBottom: 60 }}>
        <div className="shop-layout">
          <motion.aside
            className="filters glass"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div>
              <label className="lbl" htmlFor="search">Search</label>
              <div className="search-wrap">
                <FaSearch />
                <input
                  id="search"
                  className="input"
                  placeholder="Try “camera” or “dell”"
                  value={f.search}
                  onChange={(e) => set('search', e.target.value)}
                />
              </div>
            </div>

            <div>
              <span className="lbl" style={{ display: 'block' }}>Brand</span>
              <div className="pills">
                {['all', ...companies].map((c) => (
                  <button key={c} className={`pill ${f.company === c ? 'on' : ''}`} onClick={() => set('company', c)}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="lbl" htmlFor="price">
                Max price: <span style={{ color: 'var(--text)' }}>${f.price}</span>
              </label>
              <input
                id="price"
                type="range"
                min={PRICE_MIN}
                max={PRICE_MAX}
                value={f.price}
                onChange={(e) => set('price', Number(e.target.value))}
              />
              <div className="row-between muted" style={{ fontSize: '.8rem' }}>
                <span>${PRICE_MIN}</span><span>${PRICE_MAX}</span>
              </div>
            </div>

            <div
              className="switch"
              role="switch"
              aria-checked={f.shipping}
              tabIndex={0}
              onClick={() => set('shipping', !f.shipping)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && set('shipping', !f.shipping)}
            >
              <span>Free shipping only</span>
              <span className={`track ${f.shipping ? 'on' : ''}`}>
                <motion.span className="knob" animate={{ x: f.shipping ? 20 : 0 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
              </span>
            </div>

            <button className="btn btn-ghost" style={{ justifyContent: 'center' }} onClick={() => dispatch(resetFilters())}>
              <FaUndo /> Reset filters
            </button>
          </motion.aside>

          <div>
            <div className="toolbar">
              <span className="muted">
                Showing <strong style={{ color: 'var(--text)' }}>{list.length}</strong> product{list.length !== 1 && 's'}
              </span>
              <select className="input" value={f.sort} onChange={(e) => set('sort', e.target.value)} aria-label="Sort products">
                <option value="featured">Sort: Featured</option>
                <option value="low">Price: Low → High</option>
                <option value="high">Price: High → Low</option>
                <option value="name">Name: A → Z</option>
              </select>
            </div>

            {list.length === 0 ? (
              <motion.div className="empty glass" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="big">🔍</div>
                <h3>No matches found</h3>
                <p>Try a different search or loosen your filters.</p>
                <button className="btn btn-primary" onClick={() => dispatch(resetFilters())} style={{ marginTop: '1rem' }}>
                  Reset filters
                </button>
              </motion.div>
            ) : (
              <motion.div layout className="products-grid">
                <AnimatePresence mode="popLayout">
                  {list.map((p, i) => <Product key={p.id} product={p} index={i} />)}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </Page>
  );
}
