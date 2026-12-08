import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import { Page, PageHero, Reveal } from '../components/Fx';

const info = [
  { icon: <FaEnvelope />, label: 'Email', value: 'hello@techshop.dev' },
  { icon: <FaPhoneAlt />, label: 'Phone', value: '+1 (555) 010-2030' },
  { icon: <FaMapMarkerAlt />, label: 'Studio', value: '221 Circuit Ave, Silicon City' },
];

export default function ContactPage() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/xnqnpqeg', {
        method: 'POST',
        body: new FormData(e.target),
        headers: { Accept: 'application/json' },
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <Page>
      <PageHero
        crumb="Contact"
        title={<>Let's <span className="grad-text">talk</span></>}
        subtitle="Questions about an order or a product? We usually reply within a few hours."
      />
      <section className="container" style={{ paddingBottom: 60 }}>
        <div className="contact-grid">
          <Reveal className="contact-info glass">
            <h3>Get in touch</h3>
            {info.map((i, idx) => (
              <motion.div
                key={i.label}
                className="item"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + idx * 0.1 }}
              >
                <span className="ico">{i.icon}</span>
                <div>
                  <div className="muted" style={{ fontSize: '.8rem' }}>{i.label}</div>
                  <div>{i.value}</div>
                </div>
              </motion.div>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div key="ok" className="empty glass" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                  <div className="big" style={{ color: '#34d399' }}><FaCheckCircle /></div>
                  <h3>Message sent!</h3>
                  <p>Thanks for reaching out. We'll be in touch soon.</p>
                </motion.div>
              ) : (
                <motion.form key="form" className="contact-form glass" onSubmit={submit} exit={{ opacity: 0, scale: 0.95 }}>
                  <div className="two">
                    <input className="input" name="name" placeholder="Your name" required />
                    <input className="input" type="email" name="email" placeholder="Email address" required />
                  </div>
                  <input className="input" name="subject" placeholder="Subject" />
                  <textarea className="input" name="message" placeholder="How can we help?" required />
                  {status === 'error' && (
                    <p style={{ color: '#f9a8d4', margin: 0 }}>Something went wrong. Please try again.</p>
                  )}
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    className="btn btn-primary"
                    style={{ justifyContent: 'center' }}
                    disabled={status === 'sending'}
                  >
                    <FaPaperPlane /> {status === 'sending' ? 'Sending…' : 'Send message'}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </section>
    </Page>
  );
}
