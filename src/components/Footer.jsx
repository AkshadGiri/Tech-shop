import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBolt, FaGithub, FaTwitter, FaLinkedin, FaInstagram, FaArrowRight, FaCheck } from 'react-icons/fa';

const socials = [
  { Icon: FaGithub, url: 'https://github.com', label: 'GitHub' },
  { Icon: FaTwitter, url: 'https://twitter.com', label: 'Twitter' },
  { Icon: FaLinkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
  { Icon: FaInstagram, url: 'https://instagram.com', label: 'Instagram' },
];

export default function Footer() {
  const [done, setDone] = useState(false);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo"><span className="logo-mark"><FaBolt /></span>Tech<span className="grad-text">Shop</span></div>
            <p className="muted" style={{ lineHeight: 1.7, marginTop: '1rem', maxWidth: 280 }}>
              Curated gadgets, cameras and computers, delivered fast and easy to return.
            </p>
            <div className="socials">
              {socials.map(({ Icon, url, label }) => (
                <a key={label} href={url} target="_blank" rel="noreferrer" className="icon-btn" aria-label={label}><Icon /></a>
              ))}
            </div>
          </div>
          <div>
            <h5>Shop</h5>
            <ul>
              <li><Link to="/products">All products</Link></li>
              <li><Link to="/cart">Cart</Link></li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h5>Stay in the loop</h5>
            {done ? (
              <p className="muted"><FaCheck style={{ color: 'var(--cyan)' }} /> You're subscribed. Thanks!</p>
            ) : (
              <form className="newsletter" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
                <input className="input" type="email" required placeholder="you@email.com" aria-label="Email" />
                <button className="add-btn" aria-label="Subscribe" style={{ flexShrink: 0 }}><FaArrowRight /></button>
              </form>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} TechShop. All rights reserved.</span>
          <span>Built with React · Redux Toolkit · Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
