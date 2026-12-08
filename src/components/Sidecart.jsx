import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaPlus, FaMinus, FaShoppingBag, FaTrash } from 'react-icons/fa';
import {
  toggleCart, addToCart, decrement, removeItem, selectCartDetailed, selectTotals,
} from '../store/store';

export default function Sidecart() {
  const dispatch = useDispatch();
  const open = useSelector((s) => s.shop.cartOpen);
  const cart = useSelector(selectCartDetailed);
  const totals = useSelector(selectTotals);
  const close = () => dispatch(toggleCart(false));

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="backdrop"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="drawer right"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
          >
            <div className="drawer-head">
              <h3>Your bag <span className="muted" style={{ fontSize: '1rem' }}>({totals.count})</span></h3>
              <button className="icon-btn" onClick={close} aria-label="Close cart"><FaTimes /></button>
            </div>
            <div className="drawer-body">
              {cart.length === 0 ? (
                <div className="empty">
                  <div className="big"><FaShoppingBag /></div>
                  <p>Your bag is empty.<br />Let's fix that.</p>
                  <Link to="/products" className="btn btn-primary" onClick={close} style={{ marginTop: '1rem' }}>
                    Browse products
                  </Link>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cart.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      className="mini-item"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 60 }}
                    >
                      <img src={item.image} alt={item.title} />
                      <div className="info">
                        <div className="title">{item.title}</div>
                        <div className="qty">
                          <button onClick={() => dispatch(decrement(item.id))} aria-label="Decrease"><FaMinus /></button>
                          <span>{item.count}</span>
                          <button onClick={() => dispatch(addToCart(item.id))} aria-label="Increase"><FaPlus /></button>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div className="price" style={{ fontSize: '1.05rem' }}>${item.total}</div>
                        <button
                          className="muted"
                          onClick={() => dispatch(removeItem(item.id))}
                          aria-label="Remove"
                          style={{ marginTop: '.4rem' }}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
            {cart.length > 0 && (
              <div className="drawer-foot">
                <div className="row-between">
                  <span className="muted">Total (incl. tax)</span>
                  <span className="price">${totals.total}</span>
                </div>
                <Link to="/cart" className="btn btn-primary" style={{ justifyContent: 'center' }} onClick={close}>
                  View cart &amp; checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
