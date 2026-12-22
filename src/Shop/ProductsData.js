
import MenTrousersAll from '../pageAllCoats/MenTrousersData'
import MenSweatersData from '../pageAllCoats/MenSweaters'
import MenShoesData from '../pageAllCoats/MenShous'
import MenPolos from '../pageAllCoats/MenPolosData'
import MenJeansData from '../pageAllCoats/MenJeansData'
import MenCoatsData from  '../pageAllCoats/CoatsMenData'
import WomenJeansData from '../allPageWomen/Jeans'
import WomenShoesData from '../allPageWomen/Shoes'
import WomenSweatersData from '../allPageWomen/Sweaters'
import WomenTrousers from '../allPageWomen/Trousers'
import WomenCoatsData from '../allPageWomen/Coats'
import WomenLongSleeveData from '../allPageWomen/LongeSleeve'
import KidsCoatsData from '../kidsImg/Kids'
import { beautyCategories } from '../beauty/Beauty'
import { models } from './ModelData'


function addProductInfo(products, category) {
    return products.map((product, index) => ({
        ...product,
        id: `${category}-${index + 1}`,
        category,
        price: Number(
            String(product.text1 ?? product.subtitle ?? '')
                .replace(/[^\d.]/g, '')
                
        ) || 0,
        
    }))
}
function addOutfitParts(list) {
    return list.flatMap((model) =>
        model.items.map((item, index) => ({
            ...item,                                  // img, price, text1 come from here
            id: `${model.id}-part-${index + 1}`,
            category: 'outfits',
            text: item.name,                          // product title, e.g. "Longsleeve"
            subtitle: model.title,                    // e.g. "Black Longsleeve & Blue Jeans"
            description: item.text,                   // keep the long description
            modelId: model.id,
            price: item.price ?? 0,
            text1: item.text1 ?? `${item.price ?? 0}$`,
            subtitle: item.text1 ?? `${item.price}$`,
            
        }))
    )
}

export const categories = {
     ...beautyCategories, 
     modelsdata: addOutfitParts(models, 'modelsdata'),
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
        list.map(product => ({
            ...product,
            category,
            
        }))
)
    

export const products = allProducts
