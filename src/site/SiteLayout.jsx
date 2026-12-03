import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { LANGS, LangProvider, stripLang, useLang, useLocalPath } from "@/i18n";
import { brand } from "./images";
import { APP_URL, EMAIL, MAILTO, PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from "./contacts";
import Icon from "./Icon";
import "@fontsource-variable/nunito-sans";
import "./site.css";

const SITE = "https://metamorcode.com";

function LangLinks({ className }) {
  const { t, lang } = useLang();
  const { pathname } = useLocation();
  const rest = stripLang(pathname);
  return (
    <nav aria-label={t.common.langLabel} className={className}>
      {LANGS.map((l) => (
        <Link
          key={l.code}
          to={(l.prefix + (rest === "/" ? "" : rest)) || "/"}
          lang={l.htmlLang}
          aria-current={l.code === lang.code ? "true" : undefined}
          className={l.code === lang.code ? "is-active" : undefined}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}

function TopBar() {
  const { t } = useLang();
  const path = useLocalPath();
  return (
    <div className="mc-topbar">
      <div className="mc-container mc-topbar__inner">
        <Link to={path("/suporte")}>{t.common.topbar.support}</Link>
        <a href={APP_URL}>{t.common.topbar.login}</a>
        <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
        <LangLinks className="mc-lang" />
      </div>
    </div>
  );
}

// Ao mudar de página ou de secção (#), vai para o sítio certo, mesmo que
// se carregue duas vezes no mesmo link.
function ScrollToTarget() {
  const location = useLocation();
  useEffect(() => {
    const id = location.hash.replace("#", "");
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => clearTimeout(timer);
  }, [location.key, location.pathname, location.hash]);
  return null;
}

function Header() {
  const { t } = useLang();
  const path = useLocalPath();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [location.key]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  const n = t.common.nav;
  return (
    <header className="mc-header">
      <div className="mc-container mc-header__inner">
        <Link to={path("/")} aria-label={t.common.homeLabel} className="mc-logo">
          <img src={brand.wordmark} alt="Metamorcode" width="158" height="20" />
        </Link>
        <button
          type="button"
          className="mc-menu-btn"
          aria-expanded={open}
          aria-controls="mc-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={22} stroke={2} />
          <span>{n.menu}</span>
        </button>
        <div id="mc-nav" className={"mc-header__menu" + (open ? " is-open" : "")}>
          <nav aria-label={n.label} className="mc-nav">
            <Link to={path("/") + "#ecossistema"}>{n.products}</Link>
            <Link to={path("/") + "#precos"}>{n.pricing}</Link>
            <Link to={path("/") + "#resultados"}>{n.clients}</Link>
            <NavLink to={path("/empresa")}>{n.company}</NavLink>
          </nav>
          <div className="mc-header__actions">
            <a className="mc-btn mc-btn--outline" href={whatsappUrl(t.common.waText)}>
              {t.common.talk}
            </a>
            <Link className="mc-btn" to={path("/") + "#contacto"}>
              {t.common.demo}
            </Link>
          </div>
          <div className="mc-menu-extra">
            <Link to={path("/suporte")}>{t.common.topbar.support}</Link>
            <a href={APP_URL}>{t.common.topbar.login}</a>
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            <LangLinks className="mc-lang mc-lang--chips" />
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const { t } = useLang();
  const path = useLocalPath();
  const f = t.common.footer;
  return (
    <footer className="mc-footer">
      <div className="mc-container mc-footer__grid">
        <div>
          <img src={brand.wordmarkWhite} alt="Metamorcode" width="142" height="18" />
          <p>{f.about}</p>
        </div>
        <div className="mc-footer__col">
          <strong>{f.products}</strong>
          {["MetaSenior", "MetaBox", "MetaPoint", "MetaLife", "MetaKids"].map((p) => (
            <Link key={p} to={path("/") + "#ecossistema"}>{p}</Link>
          ))}
        </div>
        <div className="mc-footer__col">
          <strong>{f.company}</strong>
          <Link to={path("/empresa")}>{f.aboutUs}</Link>
          <Link to={path("/empresa") + "#parcerias"}>{f.partners}</Link>
          <Link to={path("/suporte")}>{f.support}</Link>
        </div>
        <div className="mc-footer__col">
          <strong>{f.contact}</strong>
          <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
          <a href={MAILTO}>{EMAIL}</a>
        </div>
      </div>
      <div className="mc-container mc-footer__legal">
        © {new Date().getFullYear()} Metamorcode. {f.rights}
      </div>
    </footer>
  );
}

// Título, descrição, idioma e endereços alternativos de cada página.
export function usePageMeta(key) {
  const { t, lang } = useLang();
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = t.meta[key];
    const rest = stripLang(pathname);
    const url = SITE + ((lang.prefix + (rest === "/" ? "" : rest)) || "/");
    document.documentElement.lang = lang.htmlLang;
    document.title = meta.title;
    const set = (sel, attr, val) => document.head.querySelector(sel)?.setAttribute(attr, val);
    set('meta[name="description"]', "content", meta.description);
    set('meta[property="og:title"]', "content", meta.title);
    set('meta[property="og:description"]', "content", meta.description);
    set('meta[property="og:url"]', "content", url);
    set('meta[property="og:locale"]', "content", lang.ogLocale);
    set('link[rel="canonical"]', "href", url);
    document.head.querySelectorAll('link[data-mc-alt]').forEach((el) => el.remove());
    LANGS.forEach((l) => {
      const el = document.createElement("link");
      el.rel = "alternate";
      el.hreflang = l.htmlLang;
      el.href = SITE + ((l.prefix + (rest === "/" ? "" : rest)) || "/");
      el.setAttribute("data-mc-alt", "");
      document.head.appendChild(el);
    });
  }, [t, lang, key, pathname]);
}

export function CtaBand() {
  const { t } = useLang();
  const path = useLocalPath();
  return (
    <section className="mc-ctaband">
      <div className="mc-container mc-ctaband__inner">
        <div>
          <h2>{t.common.cta.title}</h2>
          <p>{t.common.cta.text}</p>
        </div>
        <div className="mc-row">
          <Link className="mc-btn" to={path("/") + "#contacto"}>{t.common.demo}</Link>
          <a className="mc-btn mc-btn--white" href={whatsappUrl(t.common.waText)}>{t.common.whatsapp}</a>
        </div>
      </div>
    </section>
  );
}

export default function SiteLayout({ lang }) {
  return (
    <LangProvider code={lang}>
      <div className="mc-root">
        <ScrollToTarget />
        <TopBar />
        <Header />
        <main id="conteudo">
          <Outlet />
        </main>
        <Footer />
      </div>
    </LangProvider>
  );
}
