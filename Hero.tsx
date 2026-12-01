"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-content">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>THE ART OF EVERY SECOND</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .35 }}>Beyond time.<br /><em>Beyond ordinary.</em></motion.h1>
        <motion.p className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .85 }}>A considered collection of exceptional timepieces.<br />Chosen for the moments that define you.</motion.p>
        <motion.a href="#collections" className="button button-gold" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>Discover the collection <span>↗</span></motion.a>
      </div>
      <div className="hero-meta"><span>01 / 04</span><span>CURATED TIMEPIECES</span><span>SCROLL TO EXPLORE ↓</span></div>
      <div className="hero-vertical">LUXURY IS IN THE DETAILS</div>
    </section>
  );
}
