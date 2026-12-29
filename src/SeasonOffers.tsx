import { Link } from "react-router-dom";
import { CandyCaneIcon, GingerbreadIcon, OrnamentIcon } from "./WinterIcons";
import { useLocale } from "./locale";

const ENGLISH_WHATSAPP_URL =
  "https://wa.me/201558408406?text=Hello%20SOLVIXY%2C%20I%27d%20like%20to%20know%20more%20about%20your%20Christmas%20offers.";
const ARABIC_WHATSAPP_URL =
  "https://wa.me/201558408406?text=" +
  encodeURIComponent("مرحبًا SOLVIXY، أود معرفة المزيد عن عروضكم الموسمية.");

export function SeasonOffers() {
  const locale = useLocale();
  const arabic = locale === "ar";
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
            <span className="winter-offers-eyebrow">{arabic ? "عروض الموسم" : "SEASON OFFERS"}</span>
            <h2 id="season-offers-title" className="winter-offers-title">
              {arabic ? "اجعل هذا الموسم انطلاقتك القادمة." : "Make this season your next big step."}
            </h2>
            <p className="winter-offers-body">
              {arabic
                ? "نهاية العام فرصة مثالية للبدء. نجهّز عروضًا موسمية لمشاريع الويب والبيانات والذكاء الاصطناعي. تواصل معنا لمعرفة ما يناسبك."
                : "Year-end is the perfect moment to start. We're preparing special Christmas offers on web, data and AI projects. Get in touch to find out what's available for you."}
            </p>
            <div className="winter-offers-actions">
              <a
                href={arabic ? ARABIC_WHATSAPP_URL : ENGLISH_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button primary winter-offers-primary"
              >
                {arabic ? "اسأل عن العروض ↗" : "Ask about the offers ↗"}
              </a>
              <Link to={arabic ? "/ar/contact" : "/contact"} className="button secondary winter-offers-secondary">
                {arabic ? "ابدأ مشروعًا" : "Start a project"}
              </Link>
            </div>
            <p className="winter-offers-note">{arabic ? "نشارك تفاصيل العرض مباشرة معك." : "Offer details are shared directly with you."}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
