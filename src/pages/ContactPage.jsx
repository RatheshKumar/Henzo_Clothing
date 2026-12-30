import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { instagram } from '../data/looks.js'
import './Pages.css'

const mapLink = 'https://maps.google.com/?q=Krishnan+Kovil+Vadasery+Nagercoil'

function Arrow() {
  return <span className="page-arrow" aria-hidden="true">↗</span>
}

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-masthead">
        <Reveal>
          <p className="eyebrow">HENZO CLOTHING / NAGERCOIL</p>
          <h1>We&apos;re right<br /><em>here.</em></h1>
          <p>Questions about a piece? Want to find us in person? We&apos;d love to hear from you.</p>
        </Reveal>
        <span className="contact-index" aria-hidden="true">HC—01</span>
      </section>

      <section className="contact-layout">
        <Reveal className="contact-message">
          <p className="eyebrow">01 / TALK TO HENZO</p>
          <h2>Good clothes.<br /><em>Good conversation.</em></h2>
          <p>Ask us about fit, price or what&apos;s in store. Send a message and we&apos;ll help you find the right piece.</p>
          <a className="button-link contact-message-cta" href={instagram} target="_blank" rel="noreferrer">
            MESSAGE US ON INSTAGRAM <Arrow />
          </a>
          <span className="contact-response-note">DM @HENZO__CLOTHINGS</span>
        </Reveal>

        <Reveal className="contact-location">
          <div className="contact-location-art" aria-hidden="true">
            <svg viewBox="0 0 540 310">
              <path d="M25 218h113l45-76h93l36 48h78l44-71h81" />
              <path d="M104 24v74l58 45v82M255 30v112M389 29v90l66 69v95" />
              <circle cx="276" cy="166" r="13" />
              <circle cx="276" cy="166" r="28" />
              <circle cx="276" cy="166" r="45" />
            </svg>
            <span>08° 11′ N&nbsp; / &nbsp;77° 25′ E</span>
            <strong>VADASERY</strong>
          </div>
          <div className="contact-address">
            <div>
              <p className="eyebrow">02 / COME BY</p>
              <h2>Find us<br /><em>in person.</em></h2>
              <address>Krishnan Kovil,<br />near SP Mall, Vadasery,<br />Nagercoil, Tamil Nadu</address>
            </div>
            <div className="contact-address-actions">
              <a className="text-link" href={mapLink} target="_blank" rel="noreferrer">GET DIRECTIONS <Arrow /></a>
              <span>Message us for current store hours.</span>
            </div>
          </div>
        </Reveal>
      </section>

      <Reveal className="contact-bottom">
        <p className="eyebrow">THE LATEST FROM HENZO</p>
        <h2>See something<br /><em>you like?</em></h2>
        <p>Browse the current edit, then message us to check details and availability.</p>
        <Link className="button-link" to="/collection">EXPLORE THE COLLECTION <Arrow /></Link>
      </Reveal>
    </main>
  )
}
