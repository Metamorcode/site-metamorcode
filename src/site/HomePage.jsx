import { useLang } from "@/i18n";
import { usePageMeta } from "./SiteLayout";
import HomeHero from "./HomeHero";
import ProductTour from "./ProductTour";
import Ecosystem from "./Ecosystem";
import DemoForm from "./DemoForm";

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
        <figure className="mc-container">
          <blockquote>{h.quote.text}</blockquote>
          <figcaption>{h.quote.author}</figcaption>
        </figure>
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
        <p className="mc-note">{h.pricing.note1}<br />{h.pricing.note2}</p>
      </section>

      <DemoForm />
    </>
  );
}
