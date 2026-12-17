import { Link } from 'react-router-dom';
import MenTrousersAll from './MenTrousersData'
import './MenTrousers.css'
import { categories } from '../Shop/ProductsData';

export default function Trousers() {
  return (
    <section className="trousers-page">
      <header className="trousers-head">
        <h1>TROUSERS</h1>
        <p>Men's trousers collection</p>
        <p>Free delivery on orders over $100</p>
      </header>

      <div className="trousers-grid">
        {MenTrousersAll.map((item, i) => (
          <article
            className="Trousers"
            key={i}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="Trousers__photo">
              <Link to={`/shop/trousers/${categories.trousers[i].id}`}>
              <img src={item.img} alt={item.text} />
              </Link>
            </div>
            <h4>{item.text}</h4>
            <p>{item.subtitle}</p>
          </article>
        ))}
      </div>
    </section>
  );
}