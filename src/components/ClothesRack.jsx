import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import ProductImage from './ProductImage.jsx'
import { products } from '../data/looks.js'
import { useBag } from '../context/useBag.js'
import './ClothesRack.css'

export default function ClothesRack() {
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const activeIndexRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const [travel, setTravel] = useState(0)
  const reduceMotion = useReducedMotion()
  const { addItem, items } = useBag()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const trackX = useTransform(scrollYProgress, [0, 1], [0, -travel])

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (reduceMotion || !viewport || !track) {
      setTravel(0)
      return
    }

    const measureTravel = () => {
      setTravel(Math.max(0, track.scrollWidth - viewport.clientWidth))
    }
    const observer = new ResizeObserver(measureTravel)
    observer.observe(viewport)
    observer.observe(track)
    measureTravel()

    return () => observer.disconnect()
  }, [reduceMotion])

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (reduceMotion) return
    const nextIndex = Math.min(products.length - 1, Math.floor(progress * products.length))
    if (activeIndexRef.current === nextIndex) return
    activeIndexRef.current = nextIndex
    setActiveIndex(nextIndex)
  })

  const activeProduct = products[activeIndex]

  return (
    <section
      className={`rack-scroll-section ${reduceMotion ? 'rack-is-static' : ''}`}
      ref={sectionRef}
      style={reduceMotion ? undefined : { height: `calc(100svh + ${travel}px)` }}
      aria-label={reduceMotion ? 'Henzo collection lookbook' : 'Scroll through the Henzo collection lookbook'}
    >
      <div className="rack-sticky">
        <div className="rack-topline">
          <span>THE HENZO EDIT <b>—</b> {activeProduct.number} / 10</span>
          <span>{reduceMotion ? 'THE COLLECTION' : 'SCROLL TO MOVE'} <i aria-hidden="true">↓</i></span>
        </div>
        <div className="rack-viewport" ref={viewportRef}>
          <motion.div
            className="rack-track"
            ref={trackRef}
            style={reduceMotion ? undefined : { x: trackX }}
          >
            {products.map((product, index) => {
              const isInBag = items.some((item) => item.number === product.number)
              return (
                <article className={`rack-look rack-look-${index + 1}`} key={product.number}>
                  <div className="rack-photo">
                    <svg className="rack-hanger" viewBox="0 0 84 54" aria-hidden="true">
                      <path d="M42 8c0-6 10-6 10 0 0 4-6 5-6 9v2L5 46c-2 2-1 5 2 5h70c3 0 4-3 2-5L42 19" />
                    </svg>
                    <span className="rack-photo-number">{product.number} / 10</span>
                    <ProductImage product={product} loading={index > 1 ? 'lazy' : 'eager'} />
                    <motion.button
                      className={`rack-add ${isInBag ? 'is-added' : ''}`}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      aria-pressed={isInBag}
                      onClick={() => addItem(product)}
                    >
                      {isInBag ? 'IN YOUR BAG' : 'ADD TO BAG'} <span aria-hidden="true">{isInBag ? '✓' : '+'}</span>
                    </motion.button>
                  </div>
                  <div className="rack-caption">
                    <div>
                      <span>{product.number} / {product.category.toUpperCase()}</span>
                      <h2>{product.family}</h2>
                      <p>{product.variant} / {product.note}</p>
                    </div>
                    <a href={product.post} target="_blank" rel="noreferrer" aria-label={`View ${product.name} on Instagram`}>
                      VIEW LOOK <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              )
            })}
          </motion.div>
        </div>
        <div className="rack-bottomline">
          <span>TEN PIECES. YOUR OWN WAY.</span>
          <span>HENZO CLOTHING <b>✳</b></span>
        </div>
        <div className="rack-progress" aria-hidden="true">
          <motion.span style={reduceMotion ? undefined : { scaleX: scrollYProgress }} />
        </div>
        <AnimatePresence mode="wait" initial={false}>
          {!reduceMotion && (
            <motion.span
              className="rack-current-look"
              key={activeProduct.number}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              PRODUCT {activeProduct.number}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
