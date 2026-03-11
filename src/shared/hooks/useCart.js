/**
 * useCart
 * ─────────────────────────────────────────────
 * Reusable hook for add-to-cart state.
 * Keeps quantities keyed by item.id.
 *
 * Returns
 * ───────
 * quantities        { [id]: number }
 * totalItems        total count of all units in cart
 * cartItems         array of { item, qty } for items with qty > 0
 * getQty(id)        quantity of a specific item
 * increment(item)   add 1 unit
 * decrement(id)     remove 1 unit (removes key when reaches 0)
 * clearCart()       reset everything
 */
import { useState, useCallback, useMemo } from 'react'

const useCart = () => {
    const [quantities, setQuantities] = useState({})

    const increment = useCallback((item) => {
        setQuantities(prev => ({
            ...prev,
            [item.id]: (prev[item.id] || 0) + 1,
        }))
    }, [])

    const decrement = useCallback((id) => {
        setQuantities(prev => {
            const current = prev[id] || 0
            if (current <= 1) {
                const next = { ...prev }
                delete next[id]
                return next
            }
            return { ...prev, [id]: current - 1 }
        })
    }, [])

    const clearCart = useCallback(() => setQuantities({}), [])

    const getQty = useCallback(
        (id) => quantities[id] || 0,
        [quantities]
    )

    const totalItems = useMemo(
        () => Object.values(quantities).reduce((s, n) => s + n, 0),
        [quantities]
    )

    const cartItems = useMemo(
        () =>
            Object.entries(quantities)
                .filter(([, qty]) => qty > 0)
                .map(([id, qty]) => ({ id, qty })),
        [quantities]
    )

    return {
        quantities,
        totalItems,
        cartItems,
        getQty,
        increment,
        decrement,
        clearCart,
    }
}

export default useCart
