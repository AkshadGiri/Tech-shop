import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCompass } from 'react-icons/fa';

const STEPS = [
  { target: 'logo', title: 'Welcome to TechShop 👋', text: 'Click the logo anytime to jump back to the home page.' },
  { target: 'nav', title: 'Get around', text: 'Switch between Home, Products, About and Contact here. On mobile, they live in the ☰ menu.' },
  { target: 'hero-cta', title: 'Start shopping', text: '“Shop now” opens the full catalog with search, brand filters, a price slider and sorting.' },
  { target: 'steps', title: 'How it works', text: 'Four simple steps from browsing to delivery, with free shipping on many items and 30-day returns.' },
  { target: 'featured', title: 'Featured picks', text: 'Hover a card for a 3D tilt. Tap the 👁 icon for details, or the bag button to add it to your cart instantly.' },
  { target: 'cart', title: 'Your bag', text: 'The counter updates as you add items. Click it for a quick cart where you can change quantities.' },
  { target: 'tour-btn', title: 'Need a refresher?', text: 'Replay this tour any time from here. Happy shopping! 🚀' },
];

const PAD = 8;
const CARD_H = 230;
export const startTour = () => window.dispatchEvent(new Event('start-tour'));

const findTarget = (name) => {
  let el = document.querySelector(`[data-tour="${name}"]`);
  // nav links are hidden on mobile – point at the hamburger instead
  if (el && el.offsetParent === null && name === 'nav') el = document.querySelector('.menu-btn');
  return el;
};

export default function Tour() {
  const [step, setStep] = useState(-1);
  const [rect, setRect] = useState(null);
  const [welcome, setWelcome] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // First-visit welcome prompt
  useEffect(() => {
    if (localStorage.getItem('tourSeen')) return undefined;
    const t = setTimeout(() => setWelcome(true), 1400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const go = () => {
      setWelcome(false);
      const away = pathname !== '/';
      if (away) navigate('/');
      setTimeout(() => setStep(0), away ? 800 : 50);
    };
    window.addEventListener('start-tour', go);
    return () => window.removeEventListener('start-tour', go);
  }, [navigate, pathname]);

  const finish = useCallback(() => {
    setStep(-1);
    setRect(null);
    localStorage.setItem('tourSeen', '1');
  }, []);

  const next = useCallback(() => {
    if (step >= STEPS.length - 1) finish();
    else setStep(step + 1);
  }, [step, finish]);

  const measure = useCallback(() => {
    if (step < 0) return;
    const el = findTarget(STEPS[step].target);
    if (!el) {
      setRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    setRect({ top: r.top - PAD, left: r.left - PAD, width: r.width + PAD * 2, height: r.height + PAD * 2 });
  }, [step]);

  useLayoutEffect(() => {
    if (step < 0) return undefined;
    const el = findTarget(STEPS[step].target);
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.top < 90 || r.bottom > window.innerHeight - 40) {
        el.scrollIntoView({ behavior: 'smooth', block: r.height > window.innerHeight * 0.6 ? 'start' : 'center' });
      }
    }
    measure();
    const id = setInterval(measure, 100); // follow smooth scroll and layout shifts
    window.addEventListener('resize', measure);
    return () => {
      clearInterval(id);
      window.removeEventListener('resize', measure);
    };
  }, [step, measure]);

  useEffect(() => {
    if (step < 0) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') finish();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') setStep((s) => Math.max(0, s - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step, finish, next]);

  // Position the explanation card next to the highlighted element
  let cardStyle = { top: '50%', left: '50%', transform: 'translate(-50%,-50%)' };
  if (rect) {
    const w = Math.min(360, window.innerWidth * 0.9);
    const left = Math.min(Math.max(12, rect.left + rect.width / 2 - w / 2), window.innerWidth - w - 12);
    const below = rect.top + rect.height + 16;
    if (rect.height > window.innerHeight * 0.55) cardStyle = { bottom: 24, left };
    else if (below + CARD_H < window.innerHeight) cardStyle = { top: below, left };
    else cardStyle = { top: Math.max(12, rect.top - 16 - CARD_H), left };
  }

  const dismissWelcome = () => {
    setWelcome(false);
    localStorage.setItem('tourSeen', '1');
  };

  return (
    <>
      <AnimatePresence>
        {welcome && (
          <motion.div className="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="box glass"
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <motion.div className="em" animate={{ rotate: [0, 14, -8, 14, 0] }} transition={{ duration: 1.2, delay: 0.4 }}>
                👋
              </motion.div>
              <h3>First time here?</h3>
              <p>Take a 30-second guided tour to see how to find products, filter them and check out.</p>
              <div className="btns">
                <button className="btn btn-primary" onClick={startTour}><FaCompass /> Take the tour</button>
                <button className="btn btn-ghost" onClick={dismissWelcome}>I'll explore myself</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {step >= 0 && (
          <>
            <motion.div
              key="spot"
              className="tour-spot"
              initial={{ opacity: 0 }}
              animate={rect ? { opacity: 1, ...rect } : { opacity: 1, top: window.innerHeight / 2, left: window.innerWidth / 2, width: 0, height: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            />
            <div key="blocker" style={{ position: 'fixed', inset: 0, zIndex: 399 }} onClick={finish} />
            <motion.div
              key={`card-${step}`}
              className="tour-card"
              style={cardStyle}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-live="polite"
            >
              <div className="step-of">Step {step + 1} of {STEPS.length}</div>
              <h4>{STEPS[step].title}</h4>
              <p>{STEPS[step].text}</p>
              <div className="tour-actions">
                <div className="tour-dots">
                  {STEPS.map((s, i) => <span key={s.target} className={i === step ? 'on' : ''} />)}
                </div>
                <div style={{ display: 'flex', gap: '.6rem', alignItems: 'center' }}>
                  <button className="skip" onClick={finish}>Skip</button>
                  {step > 0 && <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>Back</button>}
                  <button className="btn btn-primary" onClick={next}>
                    {step === STEPS.length - 1 ? 'Finish' : 'Next'}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
