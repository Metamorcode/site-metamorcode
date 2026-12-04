import { Link } from "react-router-dom";
import { useLang } from "@/i18n";
import illustration from "@/assets/site/brand/idosa.svg";
import butterfly from "@/assets/site/brand/borboleta.png";
import Icon from "./Icon";

// Topo da página inicial: azul-noite, lilás e azul-lavanda, com a ilustração vetorial da senhora idosa.
export default function HomeHero() {
  const { t } = useLang();
  const h = t.home.hero;
  return (
    <section className="mc-nhero" aria-labelledby="mc-nhero-title">
      <span className="mc-nhero__rail" aria-hidden="true" />
      <span className="mc-nhero__word" aria-hidden="true">META</span>
      <div className="mc-nhero__art" aria-hidden="false">
        <span className="mc-nhero__band" aria-hidden="true" />
        <span className="mc-nhero__arc" aria-hidden="true" />
        <img className="mc-nhero__img" src={illustration} alt={h.illustrationAlt} width="1214" height="1295" fetchpriority="high" />
      </div>
      <div className="mc-container mc-nhero__grid">
        <div className="mc-nhero__text">
          <p className="mc-nhero__label">
            <Icon name="globe" size={18} stroke={1.8} />
            <span>{h.label1}<br />{h.label2}</span>
          </p>
          <h1 id="mc-nhero-title">
            {h.titleA} <em>{h.titleEm}</em>
          </h1>
          <p className="mc-nhero__lead">{h.lead}</p>
          <div className="mc-nhero__actions">
            <Link className="mc-nbtn" to="#contacto">{t.common.demo}</Link>
            <Link className="mc-nbtn-round" to="#produto" aria-label={h.secondary}>
              <Icon name="arrow" size={20} stroke={2.4} />
            </Link>
            <span className="mc-nhero__people">
              <span className="mc-nhero__dots" aria-hidden="true"><i /><i /></span>
              <span>{h.people1}<br />{h.people2}</span>
            </span>
          </div>
          <dl className="mc-nhero__stats">
            <div className="mc-nstat">
              <dt>{h.stat1Label}</dt>
              <dd>{h.stat1Value}</dd>
            </div>
            <div className="mc-nstat mc-nstat--fill">
              <dt>{h.stat2Label}</dt>
              <dd>{h.stat2Value}</dd>
            </div>
          </dl>
        </div>
        <aside className="mc-nhero__metric">
          <div className="mc-nhero__fin">
            <span className="mc-nhero__logo" style={{ "--logo": `url(${butterfly})` }} aria-hidden="true" />
            <p><strong>{h.finTitle}</strong>{h.finText}</p>
          </div>
          <p className="mc-nhero__impact"><strong>{h.impactTitle}</strong>{h.impactText}</p>
        </aside>
      </div>
    </section>
  );
}
