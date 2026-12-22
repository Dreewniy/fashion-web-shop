import bestseller1 from '../assets/bestSaller/bestseller1.jpg'
import bestseller2 from '../assets/bestSaller/bestseller2.jpg';
import bestseller3 from '../assets/bestSaller/bestseller3.jpg'
import bestseller5 from '../assets/bestSaller/bestseller5.jpg';

export const bestsellerProducts = [
  {
    id: 1,
    modelId: 'model-1',
    category: 'street',
    name: "JACKET",
    price: "$999",
    image: bestseller1,
    className: "product-jacket",
  },
  {
    id: 2,
    modelId: 'model-2',
    category: 'street',
    name: "BAG",
    price: "$1299",
    image: bestseller2,
    className: "product-bag",
  },
  {
    id: 3,
    modelId: 'model-3',
    category: 'minimal',
    name: "GLASSES",
    price: "$759",
    image: bestseller3,
    className: "product-glasses",
  },
  {
    id: 4,
    modelId: 'model-4',
    category: 'casual',
    name: "LONGSLEEVE",
    price: "$459",
    image: bestseller5,
    className: "product-longsleeve",
  },
];