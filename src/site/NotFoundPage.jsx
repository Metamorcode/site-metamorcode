import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLang, useLocalPath } from "@/i18n";

export default function NotFoundPage() {
  const { t } = useLang();
  const path = useLocalPath();
  useEffect(() => {
    document.title = t.notFound.title + " | Metamorcode";
  }, [t]);
  return (
    <section className="mc-section mc-container mc-center mc-404">
      <p className="mc-404__code">404</p>
      <h1 className="mc-h2">{t.notFound.title}</h1>
      <p className="mc-lead mc-lead--center">{t.notFound.text}</p>
      <Link className="mc-btn" to={path("/")}>{t.notFound.back}</Link>
    </section>
  );
}
