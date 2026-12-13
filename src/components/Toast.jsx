import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck } from 'react-icons/fa';
import { clearToast, toggleCart } from '../store/store';

export default function Toast() {
  const toast = useSelector((s) => s.shop.toast);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => dispatch(clearToast()), 2600);
    return () => clearTimeout(t);
  }, [toast, dispatch]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          className="toast"
          role="status"
          initial={{ opacity: 0, y: 40, x: '-50%', scale: 0.9 }}
          animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
          exit={{ opacity: 0, y: 30, x: '-50%' }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        >
          <span className="ok"><FaCheck /></span>
          {toast.text}
          <button
            onClick={() => {
              dispatch(toggleCart(true));
              dispatch(clearToast());
            }}
          >
            View
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
