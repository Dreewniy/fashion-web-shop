import MenCoatsData from './CoatsMenData'
import './Coats.css'
import { Link } from 'react-router-dom';
import { categories } from '../Shop/ProductsData';
export default function Coats() {
  return (
    <section className="coats">
      <header className="coats-head">
        <h1>COATS</h1>
        <p>Men's coats and jackets collection</p>
        <p>Free delivery on orders over $100</p>
      </header>

      {MenCoatsData.map((item, i) => (
        <article
          className="coats-card"
          key={i}
          style={{ animationDelay: `${i * 0.06}s` }}
        >
          <div className="coats-img-wrap">
            <Link to={`/shop/coats/${categories.coats[i].id}`}>
            <img src={item.img} alt={item.text} />
            </Link>
          </div>
          <div className="coats-info">
            <h3>{item.text}</h3>
            <p>{item.subtitle}</p>
          </div>
        </article>
      ))}
    </section>
  );
}