import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { instagram, looks } from '../data/looks.js'
import './Pages.css'

function Arrow() {
  return <span className="page-arrow" aria-hidden="true">↗</span>
}

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-masthead">
        <Reveal>
          <p className="eyebrow">A LITTLE ABOUT HENZO / NAGERCOIL</p>
          <h1>Wear it<br /><em>your way.</em></h1>
          <p>Good clothes should feel like an expression, not a set of rules.</p>
        </Reveal>
        <span className="about-large-mark" aria-hidden="true">H.</span>
      </section>

      <section className="about-story">
        <Reveal className="about-story-image">
          <img src={looks[0].image} alt={looks[0].alt} />
          <span>HENZO CLOTHING / THE EVERYDAY EDIT</span>
        </Reveal>
        <Reveal className="about-story-copy">
          <p className="eyebrow">A NOTE FROM HENZO</p>
          <h2>Getting dressed<br />is <em>personal.</em></h2>
          <p>Some days call for something simple. Some days you want a little more character. Henzo brings together pieces for both—clothes to make your own, and to wear your way.</p>
          <a className="text-link" href={instagram} target="_blank" rel="noreferrer">FOLLOW THE HENZO STORY <Arrow /></a>
        </Reveal>
      </section>

      <section className="about-belief">
        <Reveal>
          <p className="eyebrow">OUR POINT OF VIEW</p>
          <h2>Not dressed up.<br /><em>Just yourself.</em></h2>
          <p>Choose what feels right. Wear it wherever the day takes you. That&apos;s the whole idea.</p>
        </Reveal>
        <div className="belief-note" aria-hidden="true">HENZO<br />NAGERCOIL<br /><span>08° 11′ N</span></div>
      </section>

      <Reveal className="about-end">
        <div className="about-end-copy">
          <p className="eyebrow">YOUR TURN</p>
          <h2>Make it<br /><em>your Henzo.</em></h2>
          <Link className="button-link" to="/collection">EXPLORE THE COLLECTION <Arrow /></Link>
        </div>
        <div className="about-end-image">
          <img src={looks[2].image} alt={looks[2].alt} loading="lazy" />
        </div>
      </Reveal>
    </main>
  )
}
