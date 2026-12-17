import HairData from './HairData'
import BodyData from './BodyData'
import FaceData from './FaceData'

function addProductInfo(products, category) {
    return products.map((product, index) => ({
        ...product,
        id: `${category}-${index + 1}`,
        category,
        price: Number(String(product.cost).replace(/[^\d.]/g, '')) || 0,
    }))
}

export const beautyCategories = {
    hair: addProductInfo(HairData, 'hair'),
    body: addProductInfo(BodyData, 'body'),
    face: addProductInfo(FaceData, 'face'),
}

export const allBeauty = Object.values(beautyCategories).flat()