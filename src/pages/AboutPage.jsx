import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaLeaf, FaHandshake, FaRocket } from 'react-icons/fa';
import { Page, PageHero, Reveal, Counter, spotlight } from '../components/Fx';
import aboutBcg from '../images/aboutBcg.jpeg';

const values = [
  { icon: <FaRocket />, title: 'Speed', text: 'Orders ship within 24 hours from our local warehouses.' },
  { icon: <FaHandshake />, title: 'Honesty', text: 'Fair prices, real reviews and no hidden fees.' },
  { icon: <FaLeaf />, title: 'Sustainability', text: 'Recyclable packaging and carbon-neutral delivery.' },
];

export default function AboutPage() {
  return (
    <Page>
      <PageHero
        crumb="About"
        title={<>We <span className="grad-text">love</span> great tech</>}
        subtitle="A small team on a big mission: making premium gadgets accessible."
      />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="container split">
          <Reveal>
            <motion.div className="img-frame" whileHover={{ scale: 1.02 }} transition={{ duration: 0.5 }}>
              <img src={aboutBcg} alt="Our team at work" />
            </motion.div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="sec-head" style={{ textAlign: 'left', margin: '0 0 1rem' }}>
              <span className="kicker">Our story</span>
              <h2>Built by people who geek out over gadgets</h2>
            </div>
            <p>
              TechShop started in a tiny garage with one idea: buying tech should feel exciting, not stressful.
              We test every product we sell, keep our catalog tight, and only stock what we'd happily use ourselves.
            </p>
            <p>
              Today we ship to thousands of customers, but the promise is the same: honest advice, fast
              delivery and support from people who actually care.
            </p>
            <div className="counters">
              <div className="glass"><Counter to={12000} suffix="+" /><span>Customers</span></div>
              <div className="glass"><Counter to={98} suffix="%" /><span>Satisfaction</span></div>
              <div className="glass"><Counter to={24} suffix="h" /><span>Dispatch</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="sec-head">
            <span className="kicker">Our values</span>
            <h2>What we <span className="grad-text">stand for</span></h2>
          </Reveal>
          <div className="features">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.12}>
                <motion.div className="feature glass" onMouseMove={spotlight} whileHover={{ y: -6 }}>
                  <div className="ico">{v.icon}</div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
          <Reveal style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/products" className="btn btn-primary">Explore the shop <FaArrowRight /></Link>
          </Reveal>
        </div>
      </section>
    </Page>
  );
}
