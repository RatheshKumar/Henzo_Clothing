import { Link } from 'react-router-dom'
import ClothesRack from '../components/ClothesRack.jsx'
import Reveal from '../components/Reveal.jsx'
import './Pages.css'

function Arrow() {
  return <span className="page-arrow" aria-hidden="true">↗</span>
}

export default function CollectionPage() {
  return (
    <main className="collection-page">
      <section className="collection-masthead">
        <Reveal>
          <p className="eyebrow">HENZO CLOTHING / THE CURRENT EDIT</p>
          <h1>Find your<br /><em>own rhythm.</em></h1>
          <div className="collection-intro">
            <p>Everyday pieces with a little more character. Scroll through the edit and save the looks you want to ask us about.</p>
            <span>TEN COLOURWAYS / THE HENZO EDIT</span>
          </div>
        </Reveal>
      </section>
      <ClothesRack />
      <Reveal className="collection-outro">
        <p className="eyebrow">NEED A CLOSER LOOK?</p>
        <h2>Let&apos;s find<br /><em>your fit.</em></h2>
        <p>Ask us about sizing, availability and the details behind any look.</p>
        <Link className="button-link" to="/contact">COME FIND HENZO <Arrow /></Link>
      </Reveal>
    </main>
  )
}
