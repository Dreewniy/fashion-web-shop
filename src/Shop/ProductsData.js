import MenTrousersAll from '../pageAllCoats/MenTrousersData'
import MenSweatersData from '../pageAllCoats/MenSweaters'
import MenShoesData from '../pageAllCoats/MenShous'
import MenPolos from '../pageAllCoats/MenPolosData'
import MenJeansData from '../pageAllCoats/MenJeansData'
import MenCoatsData from '../pageAllCoats/CoatsMenData'
import WomenJeansData from '../allPageWomen/Jeans'
import WomenShoesData from '../allPageWomen/Shoes'
import WomenSweatersData from '../allPageWomen/Sweaters'
import WomenTrousers from '../allPageWomen/Trousers'
import WomenCoatsData from '../allPageWomen/Coats'
import WomenLongSleeveData from '../allPageWomen/LongeSleeve'
import KidsCoatsData from '../kidsImg/Kids'
import { beautyCategories } from '../beauty/Beauty'
import { models } from './ModelData'
import { bestsellerParts } from '../data/bestsellerData'

function addProductInfo(products, category) {
    return products.map((product, index) => ({
        ...product,
        id: `${category}-${index + 1}`,
        category,
        price: Number(
            String(product.text1 ?? product.subtitle ?? '').replace(/[^\d.]/g, '')
        ) || 0,
    }))
}

function addOutfitParts(list) {
    return list.flatMap((model) =>
        model.items.map((item, index) => ({
            ...item,
            id: `${model.id}-part-${index + 1}`,
            category: 'outfits',
            text: item.name,
            subtitle: item.text1 ?? `${item.price ?? 0}$`,
            description: item.text,
            modelId: model.id,
            price: item.price ?? 0,
            text1: item.text1 ?? `${item.price ?? 0}$`,
        }))
    )
}

function addBestsellerInfo(parts) {
    return parts.map((part) => ({
        ...part,
        text: part.name,          // название
        subtitle: part.text1,     // цена
        description: part.text,   // описание
    }))
}

export const categories = {
    ...beautyCategories,
    bestseller: addBestsellerInfo(bestsellerParts),
    modelsdata: addOutfitParts(models),
    kidscoatsdata: addProductInfo(KidsCoatsData, 'kidscoatsdata'),
    womenlongsleeve: addProductInfo(WomenLongSleeveData, 'womenlongsleeve'),
    womencoats: addProductInfo(WomenCoatsData, 'womencoats'),
    womentrousers: addProductInfo(WomenTrousers, 'womentrousers'),
    womensweaters: addProductInfo(WomenSweatersData, 'womensweaters'),
    womenshoes: addProductInfo(WomenShoesData, 'womenshoes'),
    jeanswomen: addProductInfo(WomenJeansData, 'jeanswomen'),
    trousers: addProductInfo(MenTrousersAll, 'trousers'),
    jeans: addProductInfo(MenJeansData, 'jeans'),
    sweaters: addProductInfo(MenSweatersData, 'sweaters'),
    polos: addProductInfo(MenPolos, 'polos'),
    shoes: addProductInfo(MenShoesData, 'shoes'),
    coats: addProductInfo(MenCoatsData, 'coats'),
}

export const allProducts = Object.entries(categories).flatMap(
    ([category, list]) =>
        list.map((product) => ({
            ...product,
            category,
        }))
)

export const products = allProducts