import { createContext, useContext, useEffect, useState } from "react";
import * as defaults from "../data/portfolio";

export const CONTENT_DOC_PATH = ["content", "site"];

export const defaultContent = {
  profile: defaults.profile,
  about: defaults.about,
  projects: defaults.projects,
  experience: defaults.experience,
  currentWork: defaults.currentWork,
  gallery: defaults.gallery,
  socials: defaults.socials,
};

const defaultProjectsById = Object.fromEntries(
  defaults.projects.map((project) => [project.id, project])
);

// Firestore (edited from /admin) wins, but fields it doesn't have yet — new
// hero copy, per-project `impact` lines — fall back to data/portfolio.js.
// Lists are taken whole from Firestore so deleting an item in /admin sticks.
export function mergeContent(data) {
  if (!data) return defaultContent;
  return {
    profile: { ...defaults.profile, ...data.profile },
    about: { ...defaults.about, ...data.about },
    projects: (data.projects ?? defaults.projects).map((project) => ({
      ...defaultProjectsById[project.id],
      ...project,
    })),
    experience: data.experience ?? defaults.experience,
    currentWork: data.currentWork ?? defaults.currentWork,
    gallery: data.gallery ?? defaults.gallery,
    socials: data.socials ?? defaults.socials,
  };
}

// The prerender step inlines the Firestore content it rendered with, so the
// first client render matches the HTML exactly and hydration is clean.
function getInitialContent() {
  if (typeof window !== "undefined" && window.__PORTFOLIO_CONTENT__) {
    return mergeContent(window.__PORTFOLIO_CONTENT__);
  }
  return defaultContent;
}

const PortfolioDataContext = createContext({
  ...defaultContent,
  loading: true,
});

export function PortfolioDataProvider({ children, initialContent }) {
  const [content, setContent] = useState(
    () => initialContent ?? getInitialContent()
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe = () => {};

    // Firestore is large, so load it after the page is interactive. Live
    // edits made in /admin show up without a rebuild.
    Promise.all([import("firebase/firestore"), import("../firebase")])
      .then(([{ doc, onSnapshot }, { db }]) => {
        if (cancelled) return;
        unsubscribe = onSnapshot(
          doc(db, ...CONTENT_DOC_PATH),
          (snap) => {
            if (snap.exists()) setContent(mergeContent(snap.data()));
            setLoading(false);
          },
          () => {
            // No read access or offline: keep what we already rendered.
            setLoading(false);
          }
        );
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  return (
    <PortfolioDataContext.Provider value={{ ...content, loading }}>
      {children}
    </PortfolioDataContext.Provider>
  );
}

export function usePortfolioData() {
  return useContext(PortfolioDataContext);
}
