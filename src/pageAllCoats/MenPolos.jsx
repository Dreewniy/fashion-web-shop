import { Link } from 'react-router-dom';
import MenPolos from './MenPolosData'
import './MenPolos.css'
import { categories } from '../Shop/ProductsData';

export default function Polos() {
  return (
    <section className="polos">
      <header className="polos-head">
        <h1>POLOS</h1>
        <p>Men's polo collection</p>
        <p>Free delivery on orders over $100</p>
      </header>

      <div className="polos-grid">
        {MenPolos.map((item, i) => (
          <article
            className="polo-card"
            key={i}
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            <div className="polo-img-wrap">
              <Link to={`/shop/polos/${categories.polos[i].id}`}>
              <img src={item.img} alt={item.text} />
              </Link>
            </div>
            <div className="polo-info">
              <h3>{item.text}</h3>
              <p>{item.subtitle}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}