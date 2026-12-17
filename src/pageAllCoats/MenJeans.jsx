
import MenJeansData from './MenJeansData'
import './MenJeans.css'
import { Link } from 'react-router-dom';
import { categories } from '../Shop/ProductsData';

export default function Jeans() {
  return (
    <section className="jeans-page">
      <header className="jeans-head">
        <h1>JEANS</h1>
        <p>Men's jeans collection</p>
        <p>Free delivery on orders over $100</p>
      </header>

      <div className="jeans-grid">
        {MenJeansData.map((item, i) => (
          <article
          
            className="Jeans-Men"
            key={i}
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="Jeans-Men__photo">
              <Link to={`/shop/jeans/${categories.jeans[i].id}`}>
              <img src={item.img} alt={item.text} />
              </Link>
            </div>
            <h3>{item.text}</h3>
            <p>{item.subtitle}</p>
          </article>
        ))}
      </div>
    </section>
  );
}