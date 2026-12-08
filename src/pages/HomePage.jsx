import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  FaTruck, FaUndo, FaShieldAlt, FaHeadset, FaArrowRight, FaCompass,
  FaSearch, FaShoppingBag, FaCreditCard, FaBoxOpen,
} from 'react-icons/fa';
import { Page, Reveal, Counter, spotlight } from '../components/Fx';
import Product from '../components/Product';
import { startTour } from '../components/Tour';
import { items } from '../store/productData';

const EASE = [0.22, 1, 0.36, 1];
const headline = ['Next-gen', 'tech,', 'delivered', 'at light speed.'];

const features = [
  { icon: <FaTruck />, title: 'Free shipping', text: 'Free, tracked delivery on loads of items, right to your door.' },
  { icon: <FaUndo />, title: '30-day returns', text: 'Changed your mind? Send it back within 30 days with no questions asked.' },
  { icon: <FaShieldAlt />, title: 'Secure payment', text: 'Bank-grade encryption on every checkout, every time.' },
  { icon: <FaHeadset />, title: '24/7 support', text: 'Real humans ready to help, day or night.' },
];

const steps = [
  { icon: <FaSearch />, title: 'Browse', text: 'Search and filter by brand, price or shipping.' },
  { icon: <FaShoppingBag />, title: 'Add to bag', text: 'One tap adds it. Tweak quantities anytime.' },
  { icon: <FaCreditCard />, title: 'Checkout', text: 'Review totals with tax and pay securely.' },
  { icon: <FaBoxOpen />, title: 'Unbox', text: 'Fast delivery, then enjoy your new gear.' },
];

const brands = ['google', 'samsung', 'htc', 'fuji', 'canon', 'nikon', 'acer', 'hp', 'lenovo', 'dell'];

function Hero() {
  const { scrollY } = useScroll();
  const yOrbit = useTransform(scrollY, [0, 600], [0, 120]);
  const fade = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="hero">
      <div className="container hero-grid">
        <motion.div style={{ opacity: fade }}>
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="dot" /> New arrivals just landed
          </motion.span>
          <h1>
            {headline.map((w, i) => (
              <span className="word" key={w}>
                <motion.span
                  style={{ display: 'inline-block' }}
                  className={i === 3 ? 'grad-text' : ''}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease: EASE }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="lead"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            Phones, cameras and computers from the brands you love, hand-picked and fairly priced,
            shipped fast with hassle-free returns.
          </motion.p>
          <motion.div
            className="hero-cta"
            data-tour="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
          >
            <Link to="/products" className="btn btn-primary">Shop now <FaArrowRight /></Link>
            <button className="btn btn-ghost" onClick={startTour}><FaCompass /> Take a quick tour</button>
          </motion.div>
          <motion.div className="hero-stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
            <div><Counter to={12} suffix="k+" /><span>Happy customers</span></div>
            <div><Counter to={items.length} /><span>Curated products</span></div>
            <div><Counter to={4} suffix=".9★" /><span>Average rating</span></div>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: yOrbit }}>
          <motion.div
            className="orbit"
            initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          >
            <div className="ring" />
            <div className="ring r2" />
            <div className="core">
              <motion.img
                src="/img/product-6.png"
                alt="Featured camera"
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            {[
              { img: '/img/product-0.png', style: { top: '2%', left: '8%' }, d: 0 },
              { img: '/img/product-9.png', style: { bottom: '6%', right: '2%' }, d: 1.2 },
              { img: '/img/product-1.png', style: { bottom: '10%', left: '0%' }, d: 2.1 },
            ].map((c) => (
              <motion.div
                key={c.img}
                className="chip"
                style={c.style}
                animate={{ y: [0, -18, 0], rotate: [-4, 4, -4] }}
                transition={{ duration: 6, repeat: Infinity, delay: c.d, ease: 'easeInOut' }}
              >
                <img src={c.img} alt="" />
              </motion.div>
            ))}
            <motion.div
              className="tag"
              style={{ top: '12%', right: '0%' }}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              🚚 Free shipping
            </motion.div>
            <motion.div
              className="tag"
              style={{ top: '50%', left: '-6%' }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            >
              ⚡ Up to 40% off
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      <div className="scroll-hint"><div className="mouse" />SCROLL</div>
    </section>
  );
}

export default function HomePage() {
  const featured = items.filter((i) => i.featured);

  return (
    <Page>
      <Hero />

      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...brands, ...brands].map((b, i) => <span key={i}>{b} ✦</span>)}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <span className="kicker">Why TechShop</span>
            <h2>Shopping that <span className="grad-text">just works</span></h2>
            <p>Everything you need for a smooth, worry-free purchase, built in from the start.</p>
          </Reveal>
          <div className="features">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.1}>
                <motion.div className="feature glass" onMouseMove={spotlight} whileHover={{ y: -6 }}>
                  <div className="ico">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <Reveal className="sec-head">
            <span className="kicker">How it works</span>
            <h2>From click to doorstep in <span className="grad-text">4 steps</span></h2>
          </Reveal>
          <div className="steps" data-tour="steps">
            <motion.div
              className="line"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: EASE }}
            />
            {steps.map((s, i) => (
              <Reveal key={s.title} className="step" delay={0.2 + i * 0.18}>
                <motion.div className="num" whileHover={{ scale: 1.12, rotate: 8 }}>{s.icon}</motion.div>
                <h4>{i + 1}. {s.title}</h4>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <span className="kicker">Featured</span>
            <h2>Trending <span className="grad-text">right now</span></h2>
            <p>Our most-loved picks this week. Hover to play, tap to add.</p>
          </Reveal>
          <div className="products-grid" data-tour="featured">
            {featured.map((p, i) => <Product key={p.id} product={p} index={i} />)}
          </div>
          <Reveal style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/products" className="btn btn-ghost">View all products <FaArrowRight /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="cta-band glass">
              <h2>Ready to upgrade your setup?</h2>
              <p>Join thousands of happy customers. Free shipping on selected items, every day.</p>
              <Link to="/products" className="btn btn-primary">Start shopping <FaArrowRight /></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Page>
  );
}
