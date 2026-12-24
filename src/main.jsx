import { StrictMode, Suspense, lazy } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import Root from "./Root.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { readStorage } from "./utils/storage";

const AdminApp = lazy(() => import("./admin/AdminApp.jsx"));

const container = document.getElementById("root");
window.__APP_READY__ = true;
const isAdmin = /^\/admin(\/|$)/.test(window.location.pathname);

if (isAdmin) {
  createRoot(container).render(
    <StrictMode>
      <ThemeProvider>
        <LanguageProvider>
          <Suspense fallback={null}>
            <AdminApp />
          </Suspense>
        </LanguageProvider>
      </ThemeProvider>
    </StrictMode>
  );
} else {
  // The HTML was prerendered in English. Hydrate it when the visitor will see
  // English anyway; otherwise render fresh in their saved language.
  const savedLanguage = readStorage("portfolio-language");
  const canHydrate =
    container.hasChildNodes() && (!savedLanguage || savedLanguage === "en");

  if (canHydrate) hydrateRoot(container, <Root />);
  else createRoot(container).render(<Root />);
}
