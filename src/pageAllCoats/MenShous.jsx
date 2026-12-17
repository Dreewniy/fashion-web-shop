import { Link } from 'react-router-dom';
import MenShoesData from './MenShous'
import './MenShous.css'
import { categories } from '../Shop/ProductsData';

export default function Shoes() {
  return (
    <section className="shoes">
      <header className="shoes-head">
        <h1>SHOES</h1>
        <p>Men's shoes collection</p>
        <p>Free delivery on orders over $100</p>
      </header>

      <div className="shoes-grid">
        {MenShoesData.map((item, i) => (
          <article
            className="shoes-card"
            key={i}
            style={{ animationDelay: `${i * 0.06}s` }}
          >
            <div className="shoes-img-wrap">
              <Link to={`/shop/shoes/${categories.shoes[i].id}`}>
              <img src={item.img} alt={item.text} />
              </Link>
            </div>
            <div className="shoes-info">
              <h3>{item.text}</h3>
              <p>{item.subtitle}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}