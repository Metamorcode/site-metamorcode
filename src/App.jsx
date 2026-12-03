import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import SiteLayout from "@/site/SiteLayout";
import HomePage from "@/site/HomePage";
import CompanyPage from "@/site/CompanyPage";
import SupportPage from "@/site/SupportPage";
import NotFoundPage from "@/site/NotFoundPage";

// Português sem prefixo; espanhol, inglês e francês em /es, /en e /fr.
const LANG_ROUTES = [
  { code: "pt", base: "/" },
  { code: "es", base: "/es" },
  { code: "en", base: "/en" },
  { code: "fr", base: "/fr" },
];

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Endereços do site antigo, para não partir links já partilhados */}
        <Route path="/precos" element={<Navigate to={{ pathname: "/", hash: "#precos" }} replace />} />
        <Route path="/modulos-e-solucoes/*" element={<Navigate to={{ pathname: "/", hash: "#ecossistema" }} replace />} />
        <Route path="/roadmap/*" element={<Navigate to={{ pathname: "/", hash: "#ecossistema" }} replace />} />
        <Route path="/blog" element={<Navigate to="/" replace />} />

        {LANG_ROUTES.map(({ code, base }) => (
          <Route key={code} path={base} element={<SiteLayout lang={code} />}>
            <Route index element={<HomePage />} />
            <Route path="empresa" element={<CompanyPage />} />
            <Route path="suporte" element={<SupportPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        ))}
      </Routes>
    </BrowserRouter>
  );
}
