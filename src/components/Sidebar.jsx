import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaArrowRight, FaBolt } from 'react-icons/fa';
import { toggleSidebar } from '../store/store';
import { linkData } from '../store/linkData';

const links = [...linkData, { id: 9, text: 'Cart', path: '/cart' }];

export default function Sidebar() {
  const dispatch = useDispatch();
  const open = useSelector((s) => s.shop.sidebarOpen);
  const close = () => dispatch(toggleSidebar(false));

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
            className="drawer left"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
          >
            <div className="drawer-head">
              <div className="logo"><span className="logo-mark"><FaBolt /></span>Menu</div>
              <button className="icon-btn" onClick={close} aria-label="Close menu"><FaTimes /></button>
            </div>
            <div className="drawer-body">
              {links.map((l, i) => (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1 }}
                >
                  <NavLink to={l.path} end={l.path === '/'} className="side-link" onClick={close}>
                    {l.text} <FaArrowRight style={{ fontSize: '1rem', opacity: 0.5 }} />
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
