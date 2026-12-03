import { Link } from "react-router-dom";
import { useLang, useLocalPath } from "@/i18n";
import { CtaBand, usePageMeta } from "./SiteLayout";
import { photos } from "./images";
import Icon from "./Icon";

const VALUE_ICONS = ["chat", "rules", "heart", "shield"];

export default function CompanyPage() {
  usePageMeta("company");
  const { t } = useLang();
  const path = useLocalPath();
  const c = t.company;
  return (
    <>
      <section className="mc-chero mc-dark">
        <div className="mc-container mc-chero__inner">
          <div className="mc-chero__text">
            <p className="mc-kicker">{c.kicker}</p>
            <h1>{c.title}</h1>
            <p className="mc-lead">{c.text}</p>
            <div className="mc-row">
              <Link className="mc-btn" to={path("/") + "#contacto"}>{t.common.demo}</Link>
              <Link className="mc-btn mc-btn--outline" to={path("/") + "#ecossistema"}>{c.products}</Link>
            </div>
          </div>
          <div className="mc-chero__media">
            <img src={photos.domicilio} alt={c.heroAlt} width="1600" height="1066" />
            <div className="mc-badge">
              <span><Icon name="users" size={22} stroke={2} /></span>
              <div>
                <strong>{c.badge.value}</strong>
                <small>{c.badge.label}</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mc-band">
        <div className="mc-section mc-container mc-media-split">
          <img src={photos.lar} alt={c.story.imgAlt} className="mc-photo mc-photo--43" loading="lazy" width="1600" height="1066" />
          <div>
            <h2 className="mc-h2">{c.story.title}</h2>
            <div className="mc-prose">
              {c.story.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <figure className="mc-testimonial">
              <blockquote>{t.home.quote.text}</blockquote>
              <figcaption>{t.home.quote.author}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="mc-stats">
        <dl className="mc-container mc-stats__grid">
          {c.numbers.map((n) => (
            <div key={n.label}>
              <dt>{n.label}</dt>
              <dd>{n.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mc-section mc-container">
        <div className="mc-center">
          <h2 className="mc-h2">{c.values.title}</h2>
          <p className="mc-lead mc-lead--center">{c.values.text}</p>
        </div>
        <div className="mc-values">
          {c.values.items.map((v, i) => (
            <div key={v.title}>
              <span className="mc-values__icon"><Icon name={VALUE_ICONS[i]} size={28} /></span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mc-band">
        <div className="mc-section mc-container">
          <h2 className="mc-h2">{c.journey.title}</h2>
          <ol className="mc-journey">
            {c.journey.items.map((j, i) => (
              <li key={j.title} className={i === c.journey.items.length - 1 ? "is-future" : undefined}>
                <span>{j.when}</span>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="parcerias" className="mc-section mc-container mc-media-split mc-media-split--reverse">
        <div>
          <h2 className="mc-h2">{c.porto.title}</h2>
          <div className="mc-prose">
            <p>{c.porto.p1}</p>
            <p>{c.porto.p2}</p>
          </div>
          <Link className="mc-btn" to={path("/") + "#contacto"}>{c.porto.cta}</Link>
        </div>
        <img src={photos.porto} alt={c.porto.imgAlt} className="mc-photo mc-photo--1610" loading="lazy" width="1600" height="899" />
      </section>

      <CtaBand />
    </>
  );
}
