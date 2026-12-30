import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import ProductImage from '../components/ProductImage.jsx'
import { useBag } from '../context/useBag.js'
import { instagram, looks, products } from '../data/looks.js'
import './Pages.css'

function Arrow() {
  return <span className="page-arrow" aria-hidden="true">↗</span>
}

export default function HomePage() {
  const heroRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const { addItem, items } = useBag()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 38])
  const activeProduct = products[activeIndex]
  const isInBag = items.some((item) => item.number === activeProduct.number)

  const showNextProduct = () => {
    setActiveIndex((index) => (index + 1) % products.length)
  }

  return (
    <main className="home-page">
      <section className="home-hero" ref={heroRef}>
        <div className="home-hero-copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            HENZO CLOTHING <span>—</span> NAGERCOIL, INDIA
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.07, ease: [0.23, 1, 0.32, 1] }}
          >
            Dress like<br />you <em>mean it.</em>
          </motion.h1>
          <motion.p
            className="home-hero-description"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
          >
            Considered pieces for the way you actually live. Discover Henzo&apos;s latest edit.
          </motion.p>
          <motion.div
            className="home-hero-actions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.26 }}
          >
            <Link className="text-link" to="/collection">
              EXPLORE THE COLLECTION <Arrow />
            </Link>
            <span>{activeProduct.number} — 10</span>
          </motion.div>
          <span className="home-edition">EST. IN VADASERY <i>08° 11′ N / 77° 25′ E</i></span>
        </div>

        <div className="home-hero-visual">
          <motion.div
            className="hero-visual-image"
            style={reduceMotion ? undefined : { y: imageY }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.a
                className="hero-look-link"
                href={activeProduct.post}
                key={activeProduct.number}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${activeProduct.name} on Instagram`}
                initial={reduceMotion ? false : { opacity: 0, scale: 1.025 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
              >
                <ProductImage product={activeProduct} className="hero-look-img" loading="eager" fetchPriority="high" />
              </motion.a>
            </AnimatePresence>
          </motion.div>
          <span className="hero-image-index">HENZO / {activeProduct.number}</span>
          <button className="hero-next-look" type="button" onClick={showNextProduct}>
            NEXT PIECE <span aria-hidden="true">↗</span>
          </button>
          <div className="hero-look-meta">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProduct.number}
                initial={reduceMotion ? false : { opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <span>{activeProduct.category.toUpperCase()} / {activeProduct.number}</span>
                <strong>{activeProduct.name}</strong>
              </motion.div>
            </AnimatePresence>
            <motion.button
              className={`hero-add ${isInBag ? 'is-added' : ''}`}
              type="button"
              whileTap={{ scale: 0.96 }}
              aria-pressed={isInBag}
              onClick={() => addItem(activeProduct)}
            >
              {isInBag ? 'IN YOUR BAG' : 'ADD TO BAG'} <span aria-hidden="true">{isInBag ? '✓' : '+'}</span>
            </motion.button>
          </div>
          <span className="hero-image-caption">A CLOSER LOOK AT HENZO</span>
        </div>
      </section>

      <section className="home-manifesto">
        <Reveal className="home-manifesto-inner">
          <p className="eyebrow">A DIFFERENT KIND OF EVERYDAY</p>
          <h2>Good clothes should<br />feel like <em>you.</em></h2>
          <p>Personal style isn&apos;t about dressing for someone else. It&apos;s finding the pieces you reach for, again and again.</p>
        </Reveal>
        <span className="manifesto-index" aria-hidden="true">H.</span>
      </section>

      <section className="home-edit">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">THE CURRENT COLLECTION / 10 PIECES</p>
            <h2>Find your <em>fit.</em></h2>
          </div>
          <Link className="text-link" to="/collection">EXPLORE THE COLLECTION <Arrow /></Link>
        </Reveal>
        <div className="home-look-grid">
          {products.map((product, index) => {
            const productInBag = items.some((item) => item.number === product.number)
            return (
              <Reveal className={`home-look-card home-look-card-${index + 1}`} key={product.number} delay={(index % 4) * 0.045}>
                <a className="home-look-image" href={product.post} target="_blank" rel="noreferrer" aria-label={`View ${product.name} on Instagram`}>
                  <ProductImage product={product} />
                  <span aria-hidden="true">↗</span>
                </a>
                <div className="home-look-caption">
                  <span>{product.number} / {product.category.toUpperCase()}</span>
                  <h3>{product.family}</h3>
                  <p>{product.variant}</p>
                  <motion.button
                    type="button"
                    className={`product-add ${productInBag ? 'is-added' : ''}`}
                    whileTap={{ scale: 0.96 }}
                    aria-pressed={productInBag}
                    onClick={() => addItem(product)}
                  >
                    {productInBag ? 'SAVED TO BAG' : 'ADD TO BAG'} <span aria-hidden="true">{productInBag ? '✓' : '+'}</span>
                  </motion.button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="home-story">
        <Reveal className="home-story-copy">
          <p className="eyebrow">ROOTED IN VADASERY</p>
          <h2>Made for real life.<br /><em>Worn your way.</em></h2>
          <p>From the first cup of coffee to wherever the day takes you. Henzo brings character to the clothes you live in.</p>
          <Link className="text-link text-link-light" to="/about">OUR STORY <Arrow /></Link>
        </Reveal>
        <Reveal className="home-story-image">
          <img src={looks[3].image} alt={looks[3].alt} loading="lazy" />
          <span>HENZO CLOTHING / NAGERCOIL</span>
        </Reveal>
      </section>

      <Reveal className="home-last-call">
        <p className="eyebrow">YOUR NEXT FAVOURITE IS OUT THERE</p>
        <h2>Find your<br /><em>own way.</em></h2>
        <Link className="button-link" to="/collection">STEP INTO THE COLLECTION <Arrow /></Link>
        <a className="last-call-instagram" href={instagram} target="_blank" rel="noreferrer">
          OR FOLLOW THE LATEST ON INSTAGRAM <Arrow />
        </a>
      </Reveal>
    </main>
  )
}
