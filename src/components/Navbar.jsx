import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaShoppingBag, FaBolt, FaCompass } from 'react-icons/fa';
import { toggleSidebar, toggleCart, selectTotals } from '../store/store';
import { linkData } from '../store/linkData';
import { startTour } from './Tour';

export default function Navbar() {
  const dispatch = useDispatch();
  const { count } = useSelector(selectTotals);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <motion.header
      className={`nav ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container nav-inner">
        <Link to="/" className="logo" data-tour="logo">
          <span className="logo-mark"><FaBolt /></span>
          Tech<span className="grad-text">Shop</span>
        </Link>

        <nav className="nav-links" data-tour="nav">
          {linkData.map((l) => (
            <NavLink key={l.id} to={l.path} end={l.path === '/'} className="nav-link">
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="nav-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  {l.text}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="btn btn-ghost"
            style={{ padding: '.6rem 1rem' }}
            onClick={startTour}
            data-tour="tour-btn"
            aria-label="Start guided tour"
          >
            <FaCompass /> <span className="tour-btn-label">Tour</span>
          </button>
          <button className="icon-btn" onClick={() => dispatch(toggleCart())} aria-label="Open cart" data-tour="cart">
            <FaShoppingBag />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  className="badge"
                  initial={{ scale: 0.3 }}
                  animate={{ scale: [1.5, 1] }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button className="icon-btn menu-btn" onClick={() => dispatch(toggleSidebar())} aria-label="Open menu">
            <FaBars />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
