
import { createContext, useContext, useEffect, useState } from 'react'
import { AuthContext, request } from './LoginContext'

export const CartContextUsers = createContext()

export function CartProviderUser({ children }) {
    const { user } = useContext(AuthContext)

    const [items, setItems] = useState([])

    // Загружаем корзину конкретного пользователя
    useEffect(() => {
        let cancelled = false

        setItems([])

        if (!user) return

        async function loadCart() {
            const result = await request('GET', '/api/cart')

            console.log('LOADED USER CART:', result)

            if (!cancelled && result.ok) {
                setItems(result.items || [])
            }
        }

        loadCart()

        return () => {
            cancelled = true
        }
    }, [user?.id])

    // Обновление корзины после запроса
    async function apply(method, path, body) {
        const result = await request(method, path, body)

        console.log('CART API RESULT:', result)

        if (result.ok) {
            setItems(result.items || [])
        }

        return result
    }

    // Добавление товара
    async function addToCart(productId, quantity = 1) {
        if (!user) {
            return {
                ok: false,
                needLogin: true
            }
        }

        console.log('ADDING PRODUCT:', productId)
        console.log('USER ID:', user.id)

        return apply('POST', '/api/cart', {
            productId: String(productId),
            quantity
        })
    }

    // Изменение количества
    async function setQuantity(productId, quantity) {
        if (quantity <= 0) {
            return removeFromCart(productId)
        }

        return apply(
            'PATCH',
            `/api/cart/${encodeURIComponent(productId)}`,
            { quantity }
        )
    }

    // Удаление одного товара
    async function removeFromCart(productId) {
        return apply(
            'DELETE',
            `/api/cart/${encodeURIComponent(productId)}`
        )
    }

    // Очистка корзины пользователя
    async function clearCart() {
        return apply('DELETE', '/api/cart')
    }

    const totalCount = items.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
    )

    return (
        <CartContextUsers.Provider
            value={{
                items,
                totalCount,
                addToCart,
                setQuantity,
                removeFromCart,
                clearCart
            }}
        >
            {children}
        </CartContextUsers.Provider>
    )
}
