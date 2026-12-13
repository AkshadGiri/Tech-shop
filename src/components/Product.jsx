import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaEye, FaShoppingBag } from 'react-icons/fa';
import { addToCart } from '../store/store';

export default function Product({ product, index = 0 }) {
  const dispatch = useDispatch();
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };
  const url = `/products/${product.id}`;

  return (
    <motion.div
      className="card"
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        ref={ref}
        className="card-inner"
        style={{ rotateX, rotateY }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="card-tags">
          {product.featured && <span className="chip-tag hot">Hot</span>}
          {product.freeShipping && <span className="chip-tag green">Free ship</span>}
        </div>
        <div className="quick">
          <Link to={url} aria-label={`View ${product.title}`}><FaEye /></Link>
        </div>
        <Link to={url} className="card-media">
          <img src={product.image} alt={product.title} loading="lazy" />
        </Link>
        <div className="card-body">
          <span className="brand">{product.company}</span>
          <h3><Link to={url}>{product.title}</Link></h3>
          <div className="card-foot">
            <span className="price">${product.price}</span>
            <motion.button
              className="add-btn"
              whileTap={{ scale: 0.8, rotate: -12 }}
              onClick={() => dispatch(addToCart(product.id))}
              aria-label={`Add ${product.title} to cart`}
            >
              <FaShoppingBag />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
