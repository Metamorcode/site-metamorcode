import { Link } from "react-router-dom";
import { useLang, useLocalPath } from "@/i18n";
import { usePageMeta } from "./SiteLayout";
import { brand } from "./images";
import { EMAIL, mailtoUrl } from "./contacts";
import Icon from "./Icon";

export default function SupportPage() {
  usePageMeta("support");
  const { t } = useLang();
  const path = useLocalPath();
  const s = t.support;
  const channels = [
    { key: "email", icon: "mail", href: mailtoUrl(t.common.mailHelp), value: EMAIL },
  ];
  return (
    <>
      <section className="mc-dark">
        <div className="mc-container mc-shero">
          <p className="mc-kicker">{s.kicker}</p>
          <h1>{s.title}</h1>
          <p className="mc-lead">{s.text}</p>
          <div className="mc-channels">
            {channels.map((c) => (
              <a key={c.key} href={c.href} className="mc-channel">
                <span className="mc-channel__icon"><Icon name={c.icon} size={26} /></span>
                <div>
                  <strong>{s.channels[c.key].title}</strong>
                  <p>{s.channels[c.key].text}</p>
                </div>
                <span className="mc-channel__value">{c.value}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mc-section mc-container mc-duo">
        <div className="mc-duo__ai">
          <img src={brand.butterflyWatermark} alt="" aria-hidden="true" />
          <h2>{s.ai.title}</h2>
          <p>{s.ai.text}</p>
          <small>{s.ai.note}</small>
        </div>
        <div className="mc-duo__client">
          <h2>{s.client.title}</h2>
          <p>{s.client.text}</p>
          <Link className="mc-btn" to={path("/") + "#contacto"}>{t.home.contact.title}</Link>
        </div>
      </section>

      <section id="faq" className="mc-container mc-faq">
        <div className="mc-faq__side">
          <h2 className="mc-h2">{s.faq.title}</h2>
          <p className="mc-lead">{s.faq.text}</p>
          <a className="mc-btn mc-btn--outline" href={mailtoUrl(t.common.mailHelp)}>{s.faq.cta}</a>
        </div>
        <div className="mc-faq__list">
          {s.faq.items.map((it) => (
            <details key={it.q}>
              <summary>{it.q}</summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
