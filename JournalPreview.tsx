const stories = [
  { category: "THE GUIDE", title: "A first look at the world of mechanical watches", time: "5 MIN READ", image: "photo-1434056886845-dac89ffe9b56" },
  { category: "STYLE NOTES", title: "Finding the right watch for every occasion", time: "4 MIN READ", image: "photo-1522312346375-d1a52e2b99b3" },
];
export default function JournalPreview() {
  return <section className="journal section-pad" id="journal"><div className="section-heading reveal"><div><p className="eyebrow">THE LUXOR JOURNAL</p><h2>Time well<br /><em>considered.</em></h2></div><a className="text-link" href="#journal">Explore the journal <span>↗</span></a></div><div className="journal-grid">{stories.map((s) => <article className="journal-card reveal" key={s.title}><div className="journal-image" style={{ backgroundImage: `url(https://images.unsplash.com/${s.image}?auto=format&fit=crop&w=1000&q=85)` }} /><div className="journal-meta"><span>{s.category}</span><span>{s.time}</span></div><h3>{s.title}</h3><a href="#journal" aria-label={`Read ${s.title}`}>Read story ↗</a></article>)}</div></section>;
}
