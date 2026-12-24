import { Link } from "react-router-dom";
import { CandyCaneIcon, GingerbreadIcon, OrnamentIcon } from "./WinterIcons";

const WHATSAPP_URL =
  "https://wa.me/201558408406?text=Hello%20SOLVIXY%2C%20I%27d%20like%20to%20know%20more%20about%20your%20Christmas%20offers.";

export function SeasonOffers() {
  return (
    <section className="winter-offers-section" id="season-offers" aria-labelledby="season-offers-title">
      <div className="wrap">
        <div className="winter-offers-card">
          <div className="winter-offers-top-accent" aria-hidden="true" />
          <div className="winter-offers-motifs" aria-hidden="true">
            <OrnamentIcon variant="red" className="winter-offers-ornament-a" />
            <OrnamentIcon variant="gold" className="winter-offers-ornament-b" />
            <GingerbreadIcon className="winter-offers-gingerbread" />
            <CandyCaneIcon className="winter-offers-candycane" />
          </div>
          <div className="winter-offers-content">
            <span className="winter-offers-eyebrow">SEASON OFFERS</span>
            <h2 id="season-offers-title" className="winter-offers-title">
              Make this season your next big step.
            </h2>
            <p className="winter-offers-body">
              Year-end is the perfect moment to start. We&apos;re preparing special Christmas offers on
              web, data and AI projects. Get in touch to find out what&apos;s available for you.
            </p>
            <div className="winter-offers-actions">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="v5-btn-primary winter-offers-primary"
              >
                Ask about the offers ↗
              </a>
              <Link to="/contact" className="v5-btn-secondary winter-offers-secondary">
                Start a project
              </Link>
            </div>
            <p className="winter-offers-note">Offer details are shared directly with you.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
