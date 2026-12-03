import { useState } from "react";
import emailjs from "@emailjs/browser";
import { useLang } from "@/i18n";
import { EMAIL, mailtoUrl } from "./contacts";
import Icon from "./Icon";

// A oferta do primeiro mês deixa de aparecer depois de 31/12/2026.
const OFFER_END = new Date("2027-01-01T00:00:00");

// Envia o pedido de demonstração pelo EmailJS (as mesmas chaves VITE_EMAILJS_*
// que o formulário antigo já usava, configuradas no Vercel).
export default function DemoForm() {
  const { t, lang } = useLang();
  const c = t.home.contact;
  const f = c.form;
  const [data, setData] = useState({ name: "", org: "", email: "", phone: "", size: f.sizes[0] });
  const [state, setState] = useState("idle"); // idle | sending | sent | error | invalid

  const set = (k) => (ev) => {
    setData((d) => ({ ...d, [k]: ev.target.value }));
    if (state === "invalid") setState("idle");
  };

  function submit(ev) {
    ev.preventDefault();
    if (!data.name.trim() || !data.email.trim()) {
      setState("invalid");
      return;
    }
    setState("sending");
    const message = [
      `Pedido de demonstração (site, ${lang.label})`,
      `Telefone: ${data.phone || "-"}`,
      `Colaboradores: ${data.size}`,
    ].join("\n");
    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { name: data.name, email: data.email, company: data.org, message },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => setState("sent"))
      .catch((err) => {
        console.error("EmailJS", err);
        setState("error");
      });
  }

  return (
    <section id="contacto" className="mc-band">
      <div className="mc-section mc-container mc-split">
        <div className="mc-split__side">
          <h2 className="mc-h2">{c.title}</h2>
          <p className="mc-lead">{c.text}</p>
          {new Date() < OFFER_END && <p className="mc-offer">{c.offer}</p>}
          <div className="mc-stack">
            <a className="mc-btn mc-btn--outline mc-btn--white" href={mailtoUrl(t.common.mailDemo)}>
              <Icon name="mail" size={20} />
              {c.mailCta}
            </a>
            <a className="mc-link-plain" href={mailtoUrl(t.common.mailDemo)}>{EMAIL}</a>
          </div>
        </div>

        {state === "sent" ? (
          <div className="mc-form mc-form--done" role="status">
            <span className="mc-form__check"><Icon name="check" size={28} stroke={2.4} /></span>
            <h3>{f.sentTitle}</h3>
            <p>{f.sentText}</p>
          </div>
        ) : (
          <form className="mc-form" onSubmit={submit} noValidate>
            <label>
              <span>{f.name}</span>
              <input type="text" autoComplete="name" placeholder={f.namePh} value={data.name} onChange={set("name")} required />
            </label>
            <label>
              <span>{f.org}</span>
              <input type="text" autoComplete="organization" placeholder={f.orgPh} value={data.org} onChange={set("org")} />
            </label>
            <label>
              <span>{f.email}</span>
              <input type="email" autoComplete="email" placeholder={f.emailPh} value={data.email} onChange={set("email")} required />
            </label>
            <label>
              <span>{f.phone}</span>
              <input type="tel" autoComplete="tel" placeholder={f.phonePh} value={data.phone} onChange={set("phone")} />
            </label>
            <label className="mc-form__full">
              <span>{f.size}</span>
              <select value={data.size} onChange={set("size")}>
                {f.sizes.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            {state === "invalid" && <p className="mc-form__error mc-form__full" role="alert">{f.required}</p>}
            {state === "error" && <p className="mc-form__error mc-form__full" role="alert">{f.error}</p>}
            <button type="submit" className="mc-btn mc-form__full" disabled={state === "sending"}>
              {state === "sending" ? f.sending : f.submit}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
