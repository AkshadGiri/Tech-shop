import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { FaShoppingBag, FaArrowLeft, FaTruck, FaUndo, FaShieldAlt } from 'react-icons/fa';
import { Page, Reveal } from '../components/Fx';
import Product from '../components/Product';
import { addToCart } from '../store/store';
import { items } from '../store/productData';
import Default from './Default';

const EASE = [0.22, 1, 0.36, 1];

export default function SingleProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = items.find((i) => String(i.id) === id);
  if (!product) return <Default />;

  const related = items.filter((i) => i.id !== product.id && i.company === product.company)
    .concat(items.filter((i) => i.id !== product.id && i.company !== product.company))
    .slice(0, 3);

  return (
    <Page>
      <section className="container" style={{ paddingTop: 'calc(var(--nav-h) + 50px)' }}>
        <Link to="/products" className="crumbs" style={{ alignItems: 'center' }}>
          <FaArrowLeft /> Back to products
        </Link>
        <div className="single">
          <motion.div
            className="single-media glass"
            initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <motion.img
              src={product.image}
              alt={product.title}
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15, ease: EASE }}>
            <span className="brand" style={{ color: 'var(--cyan)', letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 600, fontSize: '.8rem' }}>
              {product.company}
            </span>
            <h1>{product.title}</h1>
            <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="price">${product.price}</span>
              {product.freeShipping && <span className="chip-tag green">Free shipping</span>}
              {product.featured && <span className="chip-tag hot">Bestseller</span>}
            </div>
            <p className="desc">{product.description}</p>
            <div className="perks">
              <div><FaTruck />{product.freeShipping ? 'Free delivery' : 'Fast delivery'}</div>
              <div><FaUndo />30-day returns</div>
              <div><FaShieldAlt />1-year warranty</div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <motion.button whileTap={{ scale: 0.94 }} className="btn btn-primary" onClick={() => dispatch(addToCart(product.id))}>
                <FaShoppingBag /> Add to cart
              </motion.button>
              <Link to="/cart" className="btn btn-ghost">Go to cart</Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <span className="kicker">You may also like</span>
            <h2>Related <span className="grad-text">products</span></h2>
          </Reveal>
          <div className="products-grid">
            {related.map((p, i) => <Product key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>
    </Page>
  );
}
