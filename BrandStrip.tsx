const brands = ["ROLEX", "OMEGA", "CARTIER", "TAG HEUER", "TUDOR", "LONGINES"];
export default function BrandStrip() {
  return <section className="brand-strip section-pad"><p className="eyebrow">THE NAMES THAT SHAPE TIME</p><div className="brand-list">{brands.map((brand) => <span key={brand}>{brand}</span>)}</div><p className="micro-note">A selection of independent icons and celebrated maisons.</p></section>;
}
