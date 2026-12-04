import { useLang } from "@/i18n";
import { usePageMeta } from "./SiteLayout";
import HomeHero from "./HomeHero";
import ProductTour from "./ProductTour";
import Ecosystem from "./Ecosystem";
import DemoForm from "./DemoForm";
import { photos } from "./images";
import Icon from "./Icon";
import MetaBoxOffer from "./MetaBoxOffer";

export default function HomePage() {
  usePageMeta("home");
  const { t } = useLang();
  const h = t.home;
  return (
    <>
      <HomeHero />

      <ProductTour />
      <Ecosystem />

      <section id="resultados" className="mc-quote">
        <div className="mc-container mc-quote__grid">
          <div className="mc-quote__media">
            <span className="mc-quote__band" aria-hidden="true" />
            <span className="mc-quote__arc" aria-hidden="true" />
            <img src={photos.edu} alt={h.quote.author} width="540" height="575" loading="lazy" />
            <span className="mc-quote__logo">
              <img src={photos.cuidarDeSi} alt="Cuidar de Si, apoio domiciliário" width="320" height="286" loading="lazy" />
            </span>
          </div>
          <figure className="mc-quote__body">
            <span className="mc-quote__mark" aria-hidden="true">“</span>
            <blockquote>
              <p className="mc-quote__lead">{h.quote.lead}</p>
              <p className="mc-quote__text">{h.quote.text}</p>
            </blockquote>
            <figcaption className="mc-quote__author">
              <span className="mc-quote__line" aria-hidden="true" />
              <span>{h.quote.author}</span>
            </figcaption>
            <ul className="mc-quote__points">
              {h.quote.points.map((p) => (
                <li key={p}><Icon name="check" size={16} stroke={2.4} />{p}</li>
              ))}
            </ul>
          </figure>
        </div>
      </section>

      <section id="precos" className="mc-section mc-container">
        <div className="mc-center">
          <h2 className="mc-h2">{h.pricing.title}</h2>
          <p className="mc-lead mc-lead--center">{h.pricing.text}</p>
        </div>
        <div className="mc-tiers">
          {h.pricing.prices.map(([price, setup], i) => (
            <div key={i} className={"mc-tier" + (i === 1 ? " is-popular" : "")}>
              {i === 1 && <span className="mc-tier__tag">{h.pricing.popular}</span>}
              <div className="mc-tier__name">{h.pricing.tiers[i]}</div>
              <div className="mc-tier__price">
                <strong>{price}</strong> <span>{h.pricing.month}</span>
              </div>
              <div className="mc-tier__setup">{h.pricing.setup}: {setup}</div>
            </div>
          ))}
        </div>
        <p className="mc-note">{h.pricing.note1} {h.pricing.note2}</p>
        <MetaBoxOffer />
      </section>

      <DemoForm />
    </>
  );
}
