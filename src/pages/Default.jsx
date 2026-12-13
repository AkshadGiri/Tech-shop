import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome } from 'react-icons/fa';
import { Page } from '../components/Fx';

export default function Default() {
  return (
    <Page>
      <section className="hero" style={{ justifyContent: 'center', textAlign: 'center' }}>
        <div className="container">
          <motion.h1
            className="grad-text"
            style={{ fontSize: 'clamp(6rem, 20vw, 12rem)', lineHeight: 1 }}
            animate={{ y: [0, -16, 0], rotate: [0, -2, 2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            404
          </motion.h1>
          <h2 style={{ margin: '1rem 0' }}>Lost in cyberspace</h2>
          <p className="muted" style={{ marginBottom: '2rem' }}>The page you're looking for doesn't exist or has moved.</p>
          <Link to="/" className="btn btn-primary"><FaHome /> Back home</Link>
        </div>
      </section>
    </Page>
  );
}
