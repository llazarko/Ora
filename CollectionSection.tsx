const collections = [
  { n: "01", title: "The Classics", desc: "Quiet confidence. Timeless by design.", image: "photo-1523170335258-f5ed11844a49", tag: "REFINED EVERYDAY" },
  { n: "02", title: "Modern Icons", desc: "Distinctive forms for a new era.", image: "photo-1547996160-81dfa63595aa", tag: "CONTEMPORARY" },
  { n: "03", title: "Built to Explore", desc: "Precision made for the unexpected.", image: "photo-1524805444758-089113d48a6d", tag: "SPORT & ADVENTURE" },
];
export default function CollectionSection() {
  return <section className="collections section-pad" id="collections">
    <div className="section-heading reveal"><div><p className="eyebrow">CURATED FOR EVERY CHARACTER</p><h2>Discover your<br /><em>signature.</em></h2></div><a className="text-link" href="#featured">View all collections <span>↗</span></a></div>
    <div className="collection-grid">{collections.map((c) => <a className="collection-card reveal" href="#featured" key={c.n}>
      <div className="collection-image" style={{ backgroundImage: `url(https://images.unsplash.com/${c.image}?auto=format&fit=crop&w=1100&q=85)` }}><span className="collection-number">{c.n}</span><span className="round-arrow">↗</span></div>
      <div className="collection-info"><div><p className="eyebrow">{c.tag}</p><h3>{c.title}</h3><p>{c.desc}</p></div><span className="arrow-line">↗</span></div>
    </a>)}</div>
  </section>;
}
