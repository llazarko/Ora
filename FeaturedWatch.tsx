import { ArrowUpRight } from "lucide-react";
export default function FeaturedWatch() {
  return <section className="featured-watch section-pad" id="featured">
    <div className="featured-image reveal"><div className="featured-image-inner" /><span className="image-index">L / 001 — EDITOR'S SELECTION</span></div>
    <div className="featured-copy reveal"><p className="eyebrow">THE LUXOR EDIT · NO. 001</p><h2>An icon<br />on your <em>wrist.</em></h2><p className="body-copy">Some watches tell the time. Others become part of your story. Explore a considered selection of pieces where precision, proportion and personality meet.</p>
      <div className="spec-row"><span>DESIGN</span><b>Enduring form</b></div><div className="spec-row"><span>CRAFT</span><b>Made to be admired</b></div><div className="spec-row"><span>CHARACTER</span><b>Distinctly yours</b></div>
      <a href="#collections" className="button button-outline">Explore the edit <ArrowUpRight size={16} /></a>
    </div>
  </section>;
}
