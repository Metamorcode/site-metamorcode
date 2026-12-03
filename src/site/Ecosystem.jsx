import { useLang } from "@/i18n";
import { brand } from "./images";
import Icon from "./Icon";

// Disposição 3 × 3 com o MetaSenior ao centro.
const TILES = [
  { key: "client", name: "MetaClient", icon: "client", aud: "manage", status: "y2027" },
  { key: "box", name: "MetaBox", icon: "box", aud: "manage", status: "available" },
  { key: "ai", icon: "sparkle", aud: "manage", status: "available" },
  { key: "point", name: "MetaPoint", icon: "pin", aud: "care", status: "y2027" },
  { key: "center" },
  { key: "life", name: "MetaLife", icon: "pulse", aud: "care", status: "y2027" },
  { key: "family", icon: "family", aud: "family", status: "soon" },
  { key: "location", icon: "sensor", aud: "family", status: "soon" },
  { key: "kids", name: "MetaKids", icon: "kid", aud: "family", status: "soon" },
];

export default function Ecosystem() {
  const { t } = useLang();
  const e = t.home.eco;
  return (
    <section id="ecossistema" className="mc-band">
      <div className="mc-section mc-container">
        <div className="mc-center">
          <h2 className="mc-h2">{e.title}</h2>
          <p className="mc-lead mc-lead--center">{e.text}</p>
          <ul className="mc-legend">
            {["manage", "care", "family"].map((a) => (
              <li key={a}><span className={`mc-swatch mc-aud-${a}`} />{e.legend[a]}</li>
            ))}
          </ul>
        </div>
        <div className="mc-eco">
          {TILES.map((tile) =>
            tile.key === "center" ? (
              <div key="center" className="mc-eco__center">
                <img src={brand.butterflyWatermark} alt="" aria-hidden="true" />
                <span className="mc-eco__kicker">{e.center.kicker}</span>
                <div>
                  <strong>MetaSenior</strong>
                  <span>{e.center.desc}</span>
                </div>
              </div>
            ) : (
              <div key={tile.key} className={`mc-eco__tile mc-aud-${tile.aud}`}>
                <Icon name={tile.icon} size={30} stroke={1.7} className="mc-eco__icon" />
                <div className="mc-eco__body">
                  <strong>{tile.name ?? e.names[tile.key]}</strong>
                  <span>{e.items[tile.key]}</span>
                </div>
                <span className={`mc-eco__status is-${tile.status}`}>
                  <i aria-hidden="true" />
                  {e.status[tile.status]}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
