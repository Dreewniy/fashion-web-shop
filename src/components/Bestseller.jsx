import "./Bestseller.css";

// PRODUCT IMAGES
import bestseller1 from '../assets/bestSaller/bestseller1.jpg'
import bestseller2 from '../assets/bestSaller/bestseller2.jpg';
import bestseller3 from '../assets/bestSaller/bestseller3.jpg'
import bestseller4 from '../assets/bestSaller/bestseller4.jpg';
import bestseller5 from '../assets/bestSaller/bestseller5.jpg'

// EDITORIAL IMAGES
import editorial1 from '../assets/bestSaller/ editorial1.jpg';
import editorial2 from '../assets/bestSaller/ editorial2.jpg';
import editorial3 from '../assets/bestSaller/ editorial3.jpg';
import { Link } from "react-router-dom";

const bestsellerProducts = [
  {
    id: 1,
    name: "JACKET",
    price: "$999",
    image: bestseller1,
    className: "product-jacket",
  },
  {
    id: 2,
    name: "BAG",
    price: "$1299",
    image: bestseller2,
    className: "product-bag",
  },
  {
    id: 3,
    name: "GLASSES",
    price: "$759",
    image: bestseller3,
    className: "product-glasses",
  },
  {
    id: 4,
    name: "LONGSLEEVE",
    price: "$459",
    image: bestseller4,
    className: "product-longsleeve",
  },
  {
    id: 5,
    name: "LONGSLEEVE",
    price: "$459",
    image: bestseller5,
    className: "product-longsleeve",
  },
];

const editorialImages = [
  {
    id: 1,
    image: editorial1,
    alt: "SAKO editorial fashion portrait",
    className: "editorial-small-top",
  },
  {
    id: 2,
    image: editorial2,
    alt: "SAKO footwear editorial",
    className: "editorial-small-bottom",
  },
  {
    id: 3,
    image: editorial3,
    alt: "SAKO fashion campaign",
    className: "editorial-large",
  },
];

function ProductCard({ product }) {
  return (
    <article
      className={`bestseller-product ${product.className}`}
    >
      <a
        href="/shop"
        className="bestseller-product-image"
        aria-label={`${product.name} ${product.price}`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        <span className="product-favorite" aria-hidden="true">
          ♥
        </span>
      </a>

      <div className="bestseller-product-info">
        <span>{product.name}</span>
        <span>{product.price}</span>
      </div>
    </article>
  );
}

function Bestseller() {
  return (
    <section className="bestseller">
      <div className="bestseller-inner">
        <h2 className="bestseller-title">Bestseller Now</h2>

        <div className="bestseller-layout">
          {bestsellerProducts.map((product) => (
            <ProductCard
              product={product}
              key={product.id}
            />
          ))}
<Link
    to="/buynow"
    className="bestseller-buy"
    style={{ position: "relative", zIndex: 9999 }}
>
    <span>BUY NOW</span>
    <span className="buy-arrow">→</span>
</Link>
        </div>

        <div className="bestseller-editorial">
          <div className="editorial-left">
            {editorialImages.slice(0, 2).map((item) => (
              <div className={item.className} key={item.id}>
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <div className="editorial-right">
            <img
              src={editorialImages[2].image}
              alt={editorialImages[2].alt}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Bestseller;
