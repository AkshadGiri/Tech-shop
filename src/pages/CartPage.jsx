import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus, FaTrash, FaLock, FaShoppingBag, FaCheckCircle } from 'react-icons/fa';
import { Page, PageHero } from '../components/Fx';
import {
  addToCart, decrement, removeItem, clearCart, selectCartDetailed, selectTotals,
} from '../store/store';

const FREE_SHIP_AT = 150;

export default function CartPage() {
  const dispatch = useDispatch();
  const cart = useSelector(selectCartDetailed);
  const t = useSelector(selectTotals);
  const [ordered, setOrdered] = useState(false);
  const pct = Math.min(100, (t.subTotal / FREE_SHIP_AT) * 100);

  const checkout = () => {
    setOrdered(true);
    dispatch(clearCart());
  };

  return (
    <Page>
      <PageHero crumb="Cart" title={<>Your <span className="grad-text">bag</span></>} />
      <section className="container" style={{ paddingBottom: 60 }}>
        <AnimatePresence mode="wait">
          {ordered ? (
            <motion.div key="done" className="empty glass" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <motion.div
                className="big"
                style={{ color: '#34d399' }}
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.2 }}
              >
                <FaCheckCircle />
              </motion.div>
              <h2>Order placed! 🎉</h2>
              <p>This is a demo store, so no payment was taken. Thanks for trying it out!</p>
              <Link to="/products" className="btn btn-primary" style={{ marginTop: '1rem' }}>Keep shopping</Link>
            </motion.div>
          ) : cart.length === 0 ? (
            <motion.div key="empty" className="empty glass" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="big"><FaShoppingBag /></div>
              <h2>Your bag is empty</h2>
              <p>Looks like you haven't added anything yet.</p>
              <Link to="/products" className="btn btn-primary" style={{ marginTop: '1rem' }}>Browse products</Link>
            </motion.div>
          ) : (
            <motion.div key="list" className="cart-layout" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div>
                <AnimatePresence initial={false}>
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      className="cart-row glass"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -80 }}
                    >
                      <Link to={`/products/${item.id}`}><img src={item.image} alt={item.title} /></Link>
                      <div>
                        <h4>{item.title}</h4>
                        <span className="muted" style={{ fontSize: '.85rem' }}>${item.price} each</span>
                      </div>
                      <div className="qty">
                        <button onClick={() => dispatch(decrement(item.id))} aria-label="Decrease"><FaMinus /></button>
                        <span>{item.count}</span>
                        <button onClick={() => dispatch(addToCart(item.id))} aria-label="Increase"><FaPlus /></button>
                      </div>
                      <span className="price" style={{ fontSize: '1.2rem' }}>${item.total}</span>
                      <button className="icon-btn" onClick={() => dispatch(removeItem(item.id))} aria-label="Remove item">
                        <FaTrash />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <button className="btn btn-danger" onClick={() => dispatch(clearCart())}>Clear cart</button>
              </div>

              <aside className="summary glass">
                <h3>Order summary</h3>
                <div>
                  <div className="muted" style={{ fontSize: '.85rem', marginBottom: '.5rem' }}>
                    {pct >= 100
                      ? '🎉 You unlocked free shipping!'
                      : `Add $${(FREE_SHIP_AT - t.subTotal).toFixed(2)} more for free shipping`}
                  </div>
                  <div className="progress">
                    <motion.div animate={{ width: `${pct}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
                  </div>
                </div>
                <div className="line"><span>Subtotal</span><span>${t.subTotal}</span></div>
                <div className="line"><span>Tax (20%)</span><span>${t.tax}</span></div>
                <div className="line"><span>Shipping</span><span>{pct >= 100 ? 'Free' : 'Calculated at checkout'}</span></div>
                <div className="line total">
                  <span>Total</span>
                  <motion.span key={t.total} initial={{ scale: 1.2, color: '#22d3ee' }} animate={{ scale: 1, color: '#eef0ff' }}>
                    ${t.total}
                  </motion.span>
                </div>
                <motion.button whileTap={{ scale: 0.96 }} className="btn btn-primary" style={{ justifyContent: 'center' }} onClick={checkout}>
                  <FaLock /> Checkout
                </motion.button>
              </aside>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </Page>
  );
}
