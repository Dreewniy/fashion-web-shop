import newVibesDat from '../newVibes/Newvibes'
import m1top from '../assets/modelsCoths/m1top.jpg'
import m1bottom from '../assets/modelsCoths/m1bottom.jpg'
import m2Top from '../assets/modelsCoths/m2Top.jpg'
import m2Bottom from '../assets/modelsCoths/m2Bottom.jpg'
import m3Top from '../assets/modelsCoths/m3Top.jpg'
import m3Bottom from '../assets/modelsCoths/m3Bottom.jpg'
import m4Outer from '../assets/modelsCoths/m4Outer.jpg'
import m4Bottom from '../assets/modelsCoths/m4Bottom.jpg'
import m5Bottom from '../assets/modelsCoths/m5Bottom.jpg'
import m5Top from '../assets/modelsCoths/m5Top.jpg'
import m6Outer from '../assets/modelsCoths/m6Outer.jpg'
import m6Top from '../assets/modelsCoths/m6Top.jpg'
import m7Outer from '../assets/modelsCoths/m7Outer.jpg'
import m7Bottom from '../assets/modelsCoths/m7Bottom.jpg'
import m8Outer from '../assets/modelsCoths/m8Outer.jpg'
import m8Bottom from '../assets/modelsCoths/m8Bottom.jpg'
import m9Top from '../assets/modelsCoths/m9Top.jpg'
import m9Bottom from '../assets/modelsCoths/m9Bottom.jpg'
import m10Bottom from '../assets/modelsCoths/m10Bottom.jpg'
import m10Top from '../assets/modelsCoths/m10Top.jpg'

const OutfitsData = {
    'model-1': {
        title: 'Black Longsleeve & Blue Jeans',
        text: 'A black longsleeve and blue jeans.',
        category: 'casual',
        items: [
            { name: 'Longsleeve', text: 'A fitted black longsleeve. An everyday basic.', img: m1top, price: 29, text1: '29$' },
            { name: 'Blue Jeans', text: 'Relaxed-fit blue jeans with a classic rise.', img: m1bottom, price: 59, text1: '59$' },
        ],
    },
    'model-2': {
        title: 'Black Longsleeve & Blue Jeans',
        text: 'A black longsleeve and blue jeans.',
        category: 'casual',
        items: [
            { name: 'Longsleeve', text: 'A fitted black longsleeve. An everyday basic.', img: m2Top, price: 29, text1: '29$' },
            { name: 'Blue Jeans', text: 'Relaxed-fit blue jeans with a classic rise.', img: m2Bottom, price: 59, text1: '59$' },
        ],
    },
    'model-4': {
        title: 'White Tank & Wide Jeans',
        text: 'A white tank top and wide-leg jeans.',
        category: 'summer',
        items: [
            { name: 'White Tank', text: 'A white tank in soft cotton. Simple cut, comfortable in the heat.', img: m4Outer, price: 19, text1: '19$' },
            { name: 'Wide Jeans', text: 'Light blue wide-leg jeans. Lightweight denim with loose legs.', img: m4Bottom, price: 55, text1: '55$' },
        ],
    },
    'model-3': {
        title: 'White Top & Dark Jeans',
        text: 'A light white top and dark jeans.',
        category: 'minimal',
        items: [
            { name: 'White Top', text: 'A white top with a V-neckline and soft draping. Light fabric, clean silhouette.', img: m3Top, price: 25, text1: '25$' },
            { name: 'Dark Jeans', text: 'Relaxed-fit dark blue jeans. Sturdy denim with no distressing, goes with any top.', img: m3Bottom, price: 59, text1: '59$' },
        ],
    },
    'model-5': {
        title: 'Leather Jacket & Black Top',
        text: 'An oversized leather jacket and a black top.',
        category: 'street',
        items: [
            { name: 'Leather Jacket', text: 'An oversized black faux-leather jacket. Sturdy, with a soft sheen.', img: m5Top, price: 99, text1: '99$' },
            { name: 'Black Top', text: 'A simple black top. Looks great under a jacket.', img: m5Bottom, price: 22, text1: '22$' },
        ],
    },
    'model-6': {
        title: 'Navy Blazer & Light Jeans',
        text: 'A navy blazer and light jeans.',
        category: 'smart',
        items: [
            { name: 'Navy Blazer', text: 'An oversized navy blazer with straight shoulders. Works with both jeans and trousers.', img: m6Outer, price: 89, text1: '89$' },
            { name: 'Light Jeans', text: 'Relaxed-fit light jeans in a washed-out denim.', img: m6Top, price: 55, text1: '55$' },
        ],
    },
    'model-7': {
        title: 'Black Blazer & Washed Denim',
        text: 'A black blazer and washed-out jeans.',
        category: 'smart',
        items: [
            { name: 'Black Blazer', text: 'A black blazer with a sharp cut. Minimal, with no extra details.', img: m7Outer, price: 89, text1: '89$' },
            { name: 'Washed Jeans', text: 'Wide washed-out jeans with a soft worn-in effect.', img: m7Bottom, price: 59, text1: '59$' },
        ],
    },
    'model-8': {
        title: 'Leather Jacket & Black Pants',
        text: 'A leather jacket and loose black pants.',
        category: 'street',
        items: [
            { name: 'Leather Jacket', text: 'A relaxed-fit black leather jacket. Can also be worn draped over the shoulders.', img: m8Outer, price: 99, text1: '99$' },
            { name: 'Black Pants', text: 'Loose black pants with a high rise and wide legs.', img: m8Bottom, price: 49, text1: '49$' },
        ],
    },
    'model-9': {
        title: 'Grey Tank & Dark Denim',
        text: 'A grey tank top and straight-leg dark jeans.',
        category: 'casual',
        items: [
            { name: 'Grey Tank', text: 'A simple grey tank in soft knit fabric. Easy to wear every day.', img: m9Top, price: 20, text1: '20$' },
            { name: 'Dark Denim', text: 'Straight-leg dark jeans. Sturdy denim with a classic rise.', img: m9Bottom, price: 55, text1: '55$' },
        ],
    },
    'model-10': {
        title: 'White Cami & Ripped Jeans',
        text: 'A white lace cami and ripped jeans.',
        category: 'summer',
        items: [
            { name: 'White Cami', text: 'A white cami with lace trim. Light and delicate.', img: m10Top, price: 24, text1: '24$' },
            { name: 'Ripped Jeans', text: 'Light blue jeans with a distressed finish and ripped details.', img: m10Bottom, price: 59, text1: '59$' },
        ],
    },
}

// Default values for models that don't have an entry in OutfitsData yet
const defaultOutfit = {
    title: 'New Look',
    text: '',
    category: 'casual',
    items: [],
}

function addModelInfo(data) {
    return data.map((model) => ({
        ...defaultOutfit,
        ...OutfitsData[model.id],
         ...model,
    }))
}

export const models = addModelInfo(newVibesDat)