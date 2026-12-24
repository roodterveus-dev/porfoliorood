import { renderToString } from "react-dom/server";
import Root from "./Root.jsx";
import { mergeContent } from "./context/PortfolioDataContext.jsx";

// Used only by scripts/prerender.mjs at build time.
export function render(content) {
  return renderToString(<Root initialContent={mergeContent(content)} />);
}
