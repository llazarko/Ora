"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, Heart, ShoppingBag, X } from "lucide-react";

const links = ["Watches", "Brands", "Collections", "Our story", "Journal"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a href="#" className="wordmark" aria-label="LUXor home">LUX<span>O</span>R</a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((item) => <a key={item} href={item === "Collections" ? "#collections" : item === "Our story" ? "#story" : item === "Journal" ? "#journal" : "#collections"}>{item}</a>)}
      </nav>
      <div className="header-actions">
        <button aria-label="Search" className="icon-button"><Search size={18} strokeWidth={1.5} /></button>
        <button aria-label="Wishlist" className="icon-button"><Heart size={18} strokeWidth={1.5} /></button>
        <button aria-label="Shopping bag" className="icon-button bag-button"><ShoppingBag size={18} strokeWidth={1.5} /><span>0</span></button>
        <button aria-label={open ? "Close menu" : "Open menu"} className="icon-button mobile-toggle" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .25 }}>
          {links.map((item, i) => <motion.a key={item} href="#collections" onClick={() => setOpen(false)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .05 }}>{item}<span>↗</span></motion.a>)}
          <p>TIME, DISTINCTLY YOURS.</p>
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}
