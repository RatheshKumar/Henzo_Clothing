import { useCallback, useMemo, useState } from 'react'
import { COLOR_SWATCHES, products } from '../data/products.js'
import { StoreContext } from './StoreContext.js'

export function StoreProvider({ children }) {
  const [selectedProduct, setSelectedProduct] = useState(products[0])
  const [selectedColor, setSelectedColor] = useState(products[0].defaultColor)
  const [selectedSize, setSelectedSize] = useState('M')
  const [cart, setCart] = useState([])

  const selectProduct = useCallback((product) => {
    setSelectedProduct(product)
    setSelectedColor(product.defaultColor)
  }, [])

  const addToCart = useCallback(() => {
    const colorName = COLOR_SWATCHES.find((swatch) => swatch.hex === selectedColor)?.name ?? 'Custom'
    setCart((items) => [
      ...items,
      {
        cartId: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        productId: selectedProduct.id,
        name: selectedProduct.name,
        price: selectedProduct.price,
        color: selectedColor,
        colorName,
        size: selectedSize,
      },
    ])
  }, [selectedColor, selectedProduct, selectedSize])

  const removeFromCart = useCallback((cartId) => {
    setCart((items) => items.filter((item) => item.cartId !== cartId))
  }, [])

  const value = useMemo(() => ({
    selectedProduct,
    selectProduct,
    selectedColor,
    setSelectedColor,
    selectedSize,
    setSelectedSize,
    cart,
    addToCart,
    removeFromCart,
  }), [
    selectedProduct,
    selectProduct,
    selectedColor,
    selectedSize,
    cart,
    addToCart,
    removeFromCart,
  ])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
