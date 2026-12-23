import bestseller1 from '../assets/bestSaller/bestseller1.jpg';
import bestseller2 from '../assets/bestSaller/bestseller2.jpg';
import bestseller3 from '../assets/bestSaller/bestseller3.jpg';
import bestseller5 from '../assets/bestSaller/bestseller5.jpg';

import m1top from '../assets/bestSallerModel/m1top.jpg';
import m1bottom from '../assets/bestSallerModel/m1bottom.jpg';
import m2Top from '../assets/bestSallerModel/m2top.jpg';
import m3Top from '../assets/bestSallerModel/m3top.jpg';
import m3Bottom from '../assets/bestSallerModel/m3bottom.jpg';
import m4top from '../assets/bestSallerModel/m4top.jpg';
import m4bottom from '../assets/bestSallerModel/m4bottom.jpg';

export const bestsellerProducts = [
    {
        id: 1,
        modelId: 'model-1',
        category: 'street',
        name: 'GLASSES',
        price: '$759',
        image: bestseller1,
        className: 'product-glasses',
        items: [
            { id: 'model-1-part-1', name: 'GLASSES', text: 'Silver sport sunglasses', img: m1top, price: 759, text1: '$759' },
            { id: 'model-1-part-2', name: 'SILVER FRAME', text: 'Wraparound frame with dark lenses', img: m1bottom, price: 759, text1: '$759' },
        ],
    },
    {
        id: 2,
        modelId: 'model-2',
        category: 'street',
        name: 'BAG',
        price: '$1299',
        image: bestseller2,
        className: 'product-bag',
        items: [
            { id: 'model-2-part-1', name: 'BAG', text: 'Large black tote bag', img: m2Top, price: 1299, text1: '$1299' },
        ],
    },
    {
        id: 3,
        modelId: 'model-3',
        category: 'minimal',
        name: 'JACKET',
        price: '$999',
        image: bestseller3,
        className: 'product-jacket',
        items: [
            { id: 'model-3-part-1', name: 'JACKET', text: 'Light grey hooded jacket', img: m3Top, price: 999, text1: '$999' },
            { id: 'model-3-part-2', name: 'BOTTOM', text: 'Bottom from this look', img: m3Bottom, price: 59, text1: '$59' },
        ],
    },
    {
        id: 4,
        modelId: 'model-4',
        category: 'casual',
        name: 'LONGSLEEVE',
        price: '$459',
        image: bestseller5,
        className: 'product-longsleeve',
        items: [
            { id: 'model-4-part-1', name: 'LONGSLEEVE', text: 'Oversized printed longsleeve', img: m4top, price: 459, text1: '$459' },
            { id: 'model-4-part-2', name: 'SKIRT', text: 'Dark grey bubble skirt', img: m4bottom, price: 55, text1: '$55' },
        ],
    },
];


export function Bestsellerdata(data) {
    return data.flatMap((model) =>
        model.items.map((item) => ({
            ...item,
            modelId: model.modelId,
            category: 'bestseller',
            link: `/shop/bestseller/${item.id}`,
        }))
    );
}

export const bestsellerParts = Bestsellerdata(bestsellerProducts);