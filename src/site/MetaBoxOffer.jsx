import { useLang } from "@/i18n";
import Icon from "./Icon";
import { metabox } from "./images";

// Destaque da MetaBox na secção de preços: foto, preços, biometria e instalações reais.
export default function MetaBoxOffer() {
  const { t } = useLang();
  const m = t.home.metabox;
  return (
    <div className="mc-mbox">
      <div className="mc-mbox__main">
        <div className="mc-mbox__media">
          <img src={metabox.product} alt={m.alt} width="1200" height="397" loading="lazy" />
        </div>
        <div className="mc-mbox__body">
          <span className="mc-mbox__tag">{m.tag}</span>
          <h3>{m.title}</h3>
          <p className="mc-mbox__text">{m.text}</p>
          <div className="mc-mbox__prices">
            <div><strong>{m.buy}</strong><span>{m.buyLabel}</span></div>
            <span className="mc-mbox__or">{m.or}</span>
            <div><strong>{m.rent}</strong><span>{m.rentLabel}</span></div>
          </div>
          <p className="mc-mbox__vat">{m.vat}</p>
          <p className="mc-mbox__bio"><Icon name="fingerprint" size={20} stroke={1.8} />{m.bio}</p>
          <ul className="mc-mbox__features">
            {m.features.map((f) => (
              <li key={f}><Icon name="check" size={16} stroke={2.4} />{f}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mc-mbox__use">
        <p className="mc-mbox__use-title">{m.inUse}</p>
        <ul className="mc-mbox__photos">
          {metabox.photos.map((src, i) => (
            <li key={src}>
              <img src={src} alt={`${m.photoAlt} ${m.places[i]}`} width="720" height="720" loading="lazy" />
              <span>{m.places[i]}</span>
            </li>
          ))}
        </ul>
        <p className="mc-mbox__more">{m.more}</p>
      </div>
    </div>
  );
}
