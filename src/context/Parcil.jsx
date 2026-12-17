import { useContext, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { animate, onScroll } from 'animejs'
import { CartContextUsers } from './CartContextUsers'
import { allProducts } from '../Shop/ProductsData'  // поправь путь, если файл лежит в другом месте
import './Cart.css'

// ------------------------------------------------------------------
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ (вне компонента, чтобы не создавались заново)
// ------------------------------------------------------------------

// Превращает цену-строку ("1,200 $", "35.50$") в число для подсчёта суммы
function toNumber(price) {
    return parseFloat(String(price).replace(/,/g, '').replace(/[^\d.]/g, '')) || 0
}

// Достаёт цену товара. У обычных товаров она в text1, у beauty-товаров
// в cost. Если вашего поля тут нет, допишите его в цепочку.
function getPrice(product) {
    return product.text1 ?? product.cost ?? product.price ?? product.subtitle ?? ''
}

// Ссылка на страницу товара: beauty-товары открываются по /beauty/...,
// остальные по /shop/...
function getProductLink(product) {
    const category = String(product.category).toLowerCase()
    const isBeauty = ['hair', 'body', 'face'].includes(category)

    return isBeauty
        ? `/beauty/${category}/${product.id}`
        : `/shop/${product.category}/${product.id}`
}

function Cart() {
    // --------------------------------------------------------------
    // ДАННЫЕ ИЗ КОНТЕКСТА КОРЗИНЫ
    // items = [{ productId: "hair-1|100", quantity: 2 }, ...] с сервера
    // --------------------------------------------------------------
    const {
        items,
        totalCount,
        setQuantity,
        removeFromCart
    } = useContext(CartContextUsers)

    // --------------------------------------------------------------
    // СБОРКА КОРЗИНЫ ДЛЯ ЭКРАНА
    // Сервер хранит только ключ и количество. Название, фото и цену
    // берём из allProducts по id. Ключ имеет вид "id|размер".
    // --------------------------------------------------------------
    const cart = items.map(item => {
        const [baseId, size] = String(item.productId).split('|')

        const product = allProducts.find(p => String(p.id) === baseId)

        // если товара нет в allProducts, строку пропускаем
        if (!product) return null

        return {
            ...product,
            key: item.productId,      // полный ключ: по нему меняем количество и удаляем
            selectedSize: size || '', // размер или объём из ключа
            quantity: item.quantity
        }
    }).filter(Boolean)

    // --------------------------------------------------------------
    // СОСТОЯНИЕ СТРАНИЦЫ
    // --------------------------------------------------------------
    const [promo, setPromo] = useState('')                  // текст в поле промокода
    const [promoApplied, setPromoApplied] = useState(false) // применён ли промокод
    const [visibleCount, setVisibleCount] = useState(10)    // сколько рекомендаций показано

    // --------------------------------------------------------------
    // АНИМАЦИЯ КАРТОЧЕК РЕКОМЕНДАЦИЙ при прокрутке
    // --------------------------------------------------------------
    useEffect(() => {
        const cards = document.querySelectorAll('.cart-recommend-card:not(.animated)')
        cards.forEach((card, i) => {
            card.classList.add('animated')
            animate(card, {
                opacity: [0, 1],
                translateY: [60, 0],
                duration: 800,
                delay: (i % 5) * 100,
                ease: 'out(3)',
                autoplay: onScroll({ target: card, enter: 'bottom-=50 top' }),
            })
        })
    }, [visibleCount, cart.length])

    // --------------------------------------------------------------
    // РЕКОМЕНДАЦИИ
    // Чем больше совпадений с товарами в корзине, тем выше в списке:
    // та же категория даёт 2 балла, тот же subtitle даёт 1 балл.
    // --------------------------------------------------------------
    const cartNames = cart.map(item => item.text)
    const cartColors = cart.map(item => item.subtitle)

    const cartCategories = allProducts
        .filter(product => cartNames.includes(product.text))
        .map(product => product.category)

    function getScore(product) {
        let score = 0
        if (cartCategories.includes(product.category)) {
            score = score + 2
        }
        if (cartColors.includes(product.subtitle)) {
            score = score + 1
        }
        return score
    }

    const recommended = allProducts
        .filter(product => !cartNames.includes(product.text)) // не показываем то, что уже в корзине
        .map(product => ({ ...product, score: getScore(product) }))
        .sort((a, b) => b.score - a.score)

    // --------------------------------------------------------------
    // ПОДСЧЁТ СУММЫ
    // Цена берётся через getPrice, поэтому работает и для beauty-товаров
    // --------------------------------------------------------------
    let subtotal = 0
    cart.forEach(item => {
        subtotal = subtotal + toNumber(getPrice(item)) * item.quantity
    })

    // Скидка 10% по промокоду SAKO
    let discount = 0
    if (promoApplied) {
        discount = Math.round(subtotal * 0.1)
    }

    const total = (subtotal - discount).toFixed(2)

    function applyPromo() {
        if (promo.trim().toUpperCase() === 'SAKO') {
            setPromoApplied(true)
        } else {
            setPromoApplied(false)
        }
    }

    // --------------------------------------------------------------
    // БЛОК РЕКОМЕНДАЦИЙ (показывается и в пустой, и в полной корзине)
    // --------------------------------------------------------------
    const recommendedBlock = (
        <div>
            <h3 className="cart-recommend-title">RECOMMENDED PRODUCTS</h3>
            <div className="cart-recommend">
                {recommended.slice(0, visibleCount).map(product => (
                    <Link
                        to={getProductLink(product)}
                        className="cart-recommend-card"
                        key={product.id}
                    >
                        <img src={product.img} alt={product.text} />
                        <p className="cart-recommend-name">{product.text}</p>
                        <p className="cart-recommend-price">{getPrice(product)}</p>
                    </Link>
                ))}
            </div>

            {/* Кнопка показывает ещё 10 рекомендаций, пока они не кончились */}
            {visibleCount < recommended.length && (
                <button
                    className="cart-more"
                    onClick={() => setVisibleCount(visibleCount + 10)}
                >
                    SHOW MORE
                </button>
            )}
        </div>
    )

    // --------------------------------------------------------------
    // ПУСТАЯ КОРЗИНА
    // --------------------------------------------------------------
    if (cart.length === 0) {
        return (
            <section className="cart-page">
                <h1 className="cart-title">PARCEL</h1>
                <p className="cart-empty">Your cart is empty</p>
                <Link to="/" className="cart-back">← Back to shop</Link>
                {recommendedBlock}
            </section>
        )
    }

    // --------------------------------------------------------------
    // КОРЗИНА С ТОВАРАМИ
    // --------------------------------------------------------------
    return (
        <section className="cart-page">
            <h1 className="cart-title">PARCEL</h1>

            <div className="cart-layout">

                {/* ЛЕВАЯ ЧАСТЬ: список товаров */}
                <div className="cart-list">
                    {cart.map(item => (
                        <div className="cart-item" key={item.key}>
                            <img className="cart-item-img" src={item.img} alt={item.text} />

                            <div className="cart-item-info">
                                <p className="cart-item-name">{item.text}</p>

                                {/* Для beauty-товаров показываем объём (ml), для одежды размер.
                                    Если subtitle у beauty-товаров дублирует цену, уберите его. */}
                                <p className="cart-item-sub">
                                    {item.subtitle}
                                    {item.selectedSize && (
                                        item.ml
                                            ? ` | ${item.selectedSize} ml`
                                            : ` | Size: ${item.selectedSize}`
                                    )}
                                </p>

                                <p className="cart-item-price">{getPrice(item)}</p>

                                <div className="cart-item-controls">

                                    {/* Количество: изменения идут на сервер по полному ключу */}
                                    <div className="cart-qty">
                                        <button
                                            onClick={() => setQuantity(item.key, item.quantity - 1)}
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() => setQuantity(item.key, item.quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* Удалить товар из корзины */}
                                    <button
                                        className="cart-icon-btn"
                                        onClick={() => removeFromCart(item.key)}
                                        aria-label="Remove"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                             stroke="currentColor" strokeWidth="2">
                                            <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v6M14 10v6" />
                                        </svg>
                                    </button>

                                    {/* Кнопка избранного: пока заглушка без иконки и действия */}
                                    <button className="cart-icon-btn" aria-label="favorites">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                             stroke="currentColor" strokeWidth="2">
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ПРАВАЯ ЧАСТЬ: итоговая сумма */}
                <aside className="cart-summary">
                    <h2 className="cart-summary-title">TOTAL</h2>

                    <div className="cart-row">
                        <span>PRODUCTS</span>
                        <span>{totalCount}</span>
                    </div>
                    <div className="cart-row">
                        <span>SUBTOTAL</span>
                        <span>{subtotal.toFixed(2)}$</span>
                    </div>
                    <div className="cart-row">
                        <span>DISCOUNT</span>
                        <span>{discount.toFixed(2)}$</span>
                    </div>

                    {/* Промокод */}
                    <div className="cart-promo">
                        <input
                            type="text"
                            placeholder="ENTER PROMO CODE"
                            value={promo}
                            onChange={e => setPromo(e.target.value)}
                        />
                        <button onClick={applyPromo}>APPLY</button>
                    </div>

                    <div className="cart-row cart-total">
                        <span>TOTAL</span>
                        <span>{total}$</span>
                    </div>

                    <button className="cart-pay">PROCEED TO CHECKOUT</button>
                </aside>
            </div>

            {recommendedBlock}
        </section>
    )
}

export default Cart