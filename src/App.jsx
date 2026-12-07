import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei'
import { StoreProvider } from './context/StoreProvider.jsx'
import { useStore } from './context/useStore.js'
import { COLOR_SWATCHES, products } from './data/products.js'
import { ProductModel, ModelErrorBoundary, ModelLoading } from './components/ProductModel.jsx'
import './App.css'

function StoreHeader({ onCartOpen }) {
  const { cart } = useStore()

  return (
    <header className="store-header">
      <a className="brand" href="/" aria-label="Near Form home">
        <span className="brand-wordmark">near form<span>.</span></span>
        <span className="brand-caption">INDEPENDENT CLOTHING · ISSUE 01</span>
      </a>
      <div className="header-note">MADE FOR THE IN-BETWEEN</div>
      <button className="cart-trigger" onClick={onCartOpen} aria-label={`Open bag, ${cart.length} items`}>
        <span>YOUR BAG</span>
        <span className="cart-count">{String(cart.length).padStart(2, '0')}</span>
      </button>
    </header>
  )
}

function ProductIndex() {
  const { selectedProduct, selectProduct } = useStore()

  return (
    <nav className="product-index" aria-label="Collection">
      <div className="index-label">THE<br />COLLECTION</div>
      <div className="index-list">
        {products.map((product, index) => (
          <button
            className={`index-item ${selectedProduct.id === product.id ? 'is-selected' : ''}`}
            key={product.id}
            onClick={() => selectProduct(product)}
            aria-pressed={selectedProduct.id === product.id}
          >
            <span className="index-number">0{index + 1}</span>
            <span>{product.category}</span>
            <span className="index-marker" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div className="index-footnote">3 PIECES<br />ONE SMALL WARDROBE</div>
    </nav>
  )
}

function ProductStage() {
  const { selectedProduct, selectedColor } = useStore()
  const [isDragging, setIsDragging] = useState(false)
  const reducedMotion = useReducedMotion()

  return (
    <section className="stage" aria-label="Interactive 3D product viewer">
      <div className="stage-graphic" aria-hidden="true">
        <span className="graphic-ring" />
        <span className="graphic-crosshair">+</span>
        <span className="graphic-vertical">N.F. — GARMENT STUDIES</span>
      </div>
      <div className="stage-topline">
        <span>OBJECT STUDY <b>/{String(products.indexOf(selectedProduct) + 1).padStart(2, '0')}</b></span>
        <span>TURN TO INSPECT <i>↻</i></span>
      </div>
      <div className="stage-canvas">
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.1, 4.8], fov: 34 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 6, 4]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} />
          <directionalLight position={[-4, 2, -3]} intensity={0.8} color="#c2d5d1" />
          <Environment preset="studio" />
          <ContactShadows position={[0, -1.05, 0]} opacity={0.36} scale={5} blur={2.5} far={3} />
          <ModelErrorBoundary key={selectedProduct.modelPath} fallbackType={selectedProduct.fallback} color={selectedColor}>
            <Suspense fallback={<ModelLoading />}>
              <ProductModel product={selectedProduct} color={selectedColor} reducedMotion={reducedMotion} />
            </Suspense>
          </ModelErrorBoundary>
          <OrbitControls
            makeDefault
            enablePan={false}
            minDistance={2.4}
            maxDistance={7}
            autoRotate={!isDragging && !reducedMotion}
            autoRotateSpeed={0.55}
            onStart={() => setIsDragging(true)}
            onEnd={() => setIsDragging(false)}
          />
        </Canvas>
      </div>
      <div className="stage-bottomline">
        <span>DRAG TO TURN · SCROLL TO COME CLOSER</span>
        <span>01 — 03</span>
      </div>
    </section>
  )
}

function ProductDetails({ onAddToCart }) {
  const { selectedProduct, selectedColor, setSelectedColor, selectedSize, setSelectedSize } = useStore()
  const colorName = COLOR_SWATCHES.find((swatch) => swatch.hex === selectedColor)?.name

  return (
    <aside className="product-panel">
      <div className="product-meta"><span>{selectedProduct.tag}</span><span>NO. 0{products.indexOf(selectedProduct) + 1}</span></div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          className="product-copy"
          key={selectedProduct.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <h2>{selectedProduct.name}</h2>
          <p>{selectedProduct.description}</p>
        </motion.div>
      </AnimatePresence>

      <div className="price-line"><span>THE PIECE</span><strong>${selectedProduct.price.toFixed(2)}</strong></div>

      <section className="choice-section">
        <div className="choice-heading"><span>01 — COLOUR</span><span className="choice-value">{colorName}</span></div>
        <div className="swatch-list" role="group" aria-label="Choose a color">
          {COLOR_SWATCHES.map((swatch) => (
            <button
              key={swatch.hex}
              className={`swatch ${selectedColor === swatch.hex ? 'is-selected' : ''}`}
              style={{ '--swatch-color': swatch.hex }}
              onClick={() => setSelectedColor(swatch.hex)}
              aria-label={swatch.name}
              aria-pressed={selectedColor === swatch.hex}
              title={swatch.name}
            />
          ))}
        </div>
      </section>

      <section className="choice-section size-section">
        <div className="choice-heading"><span>02 — SIZE</span><span className="size-note">REGULAR FIT</span></div>
        <div className="size-list" role="group" aria-label="Choose a size">
          {['S', 'M', 'L', 'XL'].map((size) => (
            <button
              key={size}
              className={`size-option ${selectedSize === size ? 'is-selected' : ''}`}
              onClick={() => setSelectedSize(size)}
              aria-pressed={selectedSize === size}
            >
              {size}
            </button>
          ))}
        </div>
      </section>

      <button className="add-button" onClick={onAddToCart}>
        <span>ADD TO BAG</span><span>—</span><span>${selectedProduct.price.toFixed(2)} <i>↗</i></span>
      </button>
      <p className="shipping-note">A little note: shipping is on us over $150.</p>
    </aside>
  )
}

function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart } = useStore()
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            className="drawer-scrim"
            aria-label="Close shopping bag"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
          >
            <div className="drawer-header">
              <div><span className="drawer-label">YOUR SELECTION</span><h2 id="cart-title">The bag <span>({cart.length})</span></h2></div>
              <button className="drawer-close" onClick={onClose} aria-label="Close shopping bag">×</button>
            </div>
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart"><span>—</span><p>Nothing in here just yet.</p><button onClick={onClose}>BACK TO THE COLLECTION ↗</button></div>
              ) : cart.map((item) => (
                <article className="cart-item" key={item.cartId}>
                  <div className="cart-item-swatch" style={{ backgroundColor: item.color }} />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.colorName} <span>·</span> Size {item.size}</p>
                    <button className="remove-item" onClick={() => removeFromCart(item.cartId)}>REMOVE</button>
                  </div>
                  <strong>${item.price.toFixed(2)}</strong>
                </article>
              ))}
            </div>
            <div className="drawer-total">
              <div className="total-line"><span>SUBTOTAL</span><strong>${total.toFixed(2)}</strong></div>
              <p>Shipping and taxes worked out at checkout.</p>
              <button className="checkout-button" disabled={cart.length === 0}>CONTINUE TO CHECKOUT <span>↗</span></button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

function Storefront() {
  const { addToCart } = useStore()
  const [cartOpen, setCartOpen] = useState(false)

  function handleAddToCart() {
    addToCart()
    setCartOpen(true)
  }

  return (
    <div className="store-shell">
      <StoreHeader onCartOpen={() => setCartOpen(true)} />
      <section className="editorial-intro" aria-label="Collection introduction">
        <div>
          <p className="intro-kicker">A SMALL WARDROBE STUDY <span>— SPRING / 26</span></p>
          <h1>For the long<br /><em>way round.</em></h1>
        </div>
        <div className="intro-note">
          <span className="note-mark" aria-hidden="true">✳</span>
          <p>Good clothes for ordinary days. Three familiar shapes, made to be reached for again.</p>
          <span className="note-signoff">A NOTE FROM NEAR FORM</span>
        </div>
      </section>
      <main className="store-layout" id="collection">
        <ProductIndex />
        <ProductStage />
        <ProductDetails onAddToCart={handleAddToCart} />
      </main>
      <footer className="page-footer">
        <span>NEAR FORM — CLOTHING FOR KEEPING</span>
        <span>THOUGHTFULLY MADE · WORN OFTEN</span>
        <span>EST. 2026</span>
      </footer>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <Storefront />
      </StoreProvider>
    </MotionConfig>
  )
}
