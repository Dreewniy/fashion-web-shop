import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState([])

    // ДОБАВИТЬ товар
    function addToCart(product) {
        // 1. Делаем "имя" товара: название + размер, например "Wide trousers-M"
        const key = product.text + '-' + product.selectedSize

        // 2. Ищем в корзине товар с таким же именем
        const existing = cart.find(item => item.key === key)

        // 3. Если нашли, увеличиваем ему quantity. Если нет, добавляем новый
        const newCart = existing
            ? cart.map(item =>
                item.key === key ? { ...item, quantity: item.quantity + 1 } : item
              )
            : [...cart, { ...product, key: key, quantity: 1 }]

        // 4. Сохраняем
        setCart(newCart)
    }

    // ИЗМЕНИТЬ количество (delta = +1 или -1)
    function changeQuantity(key, delta) {
        const newCart = cart.map(item =>
            item.key === key
                ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                : item
        )
        setCart(newCart)
    }

    // УДАЛИТЬ товар
    function removeFromCart(key) {
        const newCart = cart.filter(item => item.key !== key)
        setCart(newCart)
    }

    // ПОСЧИТАТЬ общее число штук
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0)

    return (
        <CartContext.Provider
            value={{ cart, addToCart, changeQuantity, removeFromCart, totalCount }}
        >
            {children}
        </CartContext.Provider>
    )
}