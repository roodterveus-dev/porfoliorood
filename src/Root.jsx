import { StrictMode } from "react";
import App from "./App.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { PortfolioDataProvider } from "./context/PortfolioDataContext.jsx";

// Shared by the browser entry and the build-time prerender so both render
// exactly the same tree.
export default function Root({ initialContent }) {
  return (
    <StrictMode>
      <ThemeProvider>
        <LanguageProvider>
          <PortfolioDataProvider initialContent={initialContent}>
            <App />
          </PortfolioDataProvider>
        </LanguageProvider>
      </ThemeProvider>
    </StrictMode>
  );
}
