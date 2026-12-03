import { Link } from "react-router-dom";
import { useLang } from "@/i18n";
import illustration from "@/assets/site/brand/idosa.svg";
import Icon from "./Icon";

// Topo da página inicial: fundo azul-noite com a ilustração vetorial da senhora idosa.
export default function HomeHero() {
  const { t } = useLang();
  const h = t.home.hero;
  return (
    <section className="mc-nhero" aria-labelledby="mc-nhero-title">
      <img className="mc-nhero__img" src={illustration} alt={h.illustrationAlt} width="951" height="816" fetchpriority="high" />
      <div className="mc-container mc-nhero__grid">
        <div className="mc-nhero__text">
          <h1 id="mc-nhero-title">
            {h.titleA} <em>{h.titleEm}</em>
          </h1>
          <p className="mc-nhero__lead">{h.lead}</p>
          <div className="mc-nhero__actions">
            <Link className="mc-nbtn" to="#contacto">
              {t.common.demo} <Icon name="arrow" size={20} stroke={2.2} />
            </Link>
            <Link className="mc-nhero__watch" to="#produto">
              <span className="mc-nhero__play" aria-hidden="true"><Icon name="play" size={18} stroke={0} /></span>
              {h.secondary}
            </Link>
          </div>
          <dl className="mc-nhero__stats">
            <div className="mc-nstat">
              <dt>{h.stat1Label}</dt>
              <dd>300+</dd>
              <Icon name="users" size={16} stroke={1.6} />
            </div>
            <div className="mc-nstat">
              <dt>{h.stat2Label}</dt>
              <dd>{h.stat2Value}</dd>
              <Icon name="trend" size={18} stroke={1.8} />
            </div>
          </dl>
        </div>
        <aside className="mc-nhero__metric">
          <span className="mc-nhero__bars" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          <p><strong>−75%</strong> {h.metricLabel}</p>
          <hr />
          <p className="mc-nhero__impact"><strong>{h.impactTitle}.</strong> {h.impactText}</p>
        </aside>
      </div>
    </section>
  );
}
