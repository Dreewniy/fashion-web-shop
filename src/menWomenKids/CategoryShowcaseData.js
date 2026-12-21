// Картинки для карточек. Если какая-то не подходит, замените файл на другой из assets.
import menCoats from '../assets/coats.png'
import menJeans from '../assets/jeans.png'
import menPolos from '../assets/polos.png'
import menShoes from '../assets/shoes.png'
import menSweaters from '../assets/sweaters.png'
import menTrousers from '../assets/trousers.png'

import womenCoats from '../assets/coatsGirl.png'
import womenJeans from '../assets/girlJeans.png'
import womenLongSleeve from '../assets/longeSleeve.png'
import womenShoes from '../assets/girlShoes.png'
import womenSweaters from '../assets/girlSweeter.png'
import womenTrousers from '../assets/girlTrouser.png'

import kidsCoats from '../assets/KidsCoats/k1.jpg'

// key: Men / Women / Kids
// allTo: страница всей группы (используется, если не нашли ссылку в MenWomenKidsData)
// items: подкатегории. to = адрес страницы с товарами ЭТОЙ подкатегории.
export const GROUPS = [
    {
        key: 'men',
        label: 'Men',
        allTo: '/men',
        items: [
            { name: 'Coats',    img: menCoats,    to: '/coats' },
            { name: 'Jeans',    img: menJeans,    to: '/menjeans' },
            { name: 'Polos',    img: menPolos,    to: '/menpolos' },
            { name: 'Shoes',    img: menShoes,    to: '/menshous' },
            { name: 'Sweaters', img: menSweaters, to: '/mensweaters' },
            { name: 'Trousers', img: menTrousers, to: '/mentrousers' },
        ],
    },
    {
        key: 'women',
        label: 'Women',
        allTo: '/women',
        items: [
            { name: 'Coats',        img: womenCoats,      to: '/girlcoats' },
            { name: 'Jeans',        img: womenJeans,      to: '/girljeans' },
            { name: 'Long Sleeve',  img: womenLongSleeve, to: '/girllongsleeve' },
            { name: 'Shoes',        img: womenShoes,      to: '/girlshoes' },
            { name: 'Sweaters',     img: womenSweaters,   to: '/girlsweaters' },
            { name: 'Trousers',     img: womenTrousers,   to: '/girltrousers' },
        ],
    },
    {
        key: 'kids',
        label: 'Kids',
        allTo: '/kids',
        items: [
            { name: 'Coats', img: kidsCoats, to: '/kids' },
        ],
    },
]