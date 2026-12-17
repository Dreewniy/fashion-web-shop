import { Link } from 'react-router-dom';
import MenSweatersData from './MenSweaters'
import './MenSweaters.css'
import { categories } from '../Shop/ProductsData';

export default function Sweaters() {
  return (
    <section className="sweaters-page">
      <header className="sweaters-head">
        <h1>SWEATERS</h1>
        <p>Men's sweaters collection</p>
        <p>Free delivery on orders over $100</p>
      </header>

      <div className="sweaters-grid">
        {MenSweatersData.map((item, i) => (
          <article
            className="Sweaters-Men"
            key={i}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="sweaters-img">
              <Link to={`/shop/sweaters/${categories.sweaters[i].id}`}>
              <img src={item.img} alt={item.text} />
              </Link>
            </div>
            <div className="sweaters-text">
              <h3>{item.text}</h3>
              <p>{item.subtitle}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}