import { useEffect, useState } from "react";
import { AppShell } from "./components/AppShell";
import { CapabilitiesView } from "./views/CapabilitiesView";
import { DevelopmentLogView } from "./views/DevelopmentLogView";
import { OverviewView } from "./views/OverviewView";
import { ProjectsView } from "./views/ProjectsView";
import { TimelineView } from "./views/TimelineView";
import type { Language } from "./i18n";
import type { PageId } from "./types";

const pageIds: PageId[] = ["overview", "timeline", "projects", "capabilities", "development"];

function initialPage(): PageId {
  const hash = window.location.hash.replace("#", "") as PageId;
  if (pageIds.includes(hash)) return hash;
  const saved = window.localStorage.getItem("portfolio-page") as PageId;
  return pageIds.includes(saved) ? saved : "overview";
}

export default function App() {
  const [page, setPage] = useState<PageId>(initialPage);
  const [dark, setDark] = useState(() => window.localStorage.getItem("portfolio-theme") === "dark");
  const [language, setLanguage] = useState<Language>(() =>
    window.localStorage.getItem("portfolio-language") === "zh" ? "zh" : "en",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    window.localStorage.setItem("portfolio-language", language);
  }, [language]);

  const navigate = (nextPage: PageId) => {
    setPage(nextPage);
    window.localStorage.setItem("portfolio-page", nextPage);
    window.history.replaceState(null, "", `#${nextPage}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AppShell
      page={page}
      dark={dark}
      language={language}
      onNavigate={navigate}
      onThemeToggle={() => setDark(!dark)}
      onLanguageToggle={() => setLanguage(language === "en" ? "zh" : "en")}
    >
      {page === "overview" && <OverviewView language={language} onNavigate={navigate} />}
      {page === "timeline" && <TimelineView language={language} />}
      {page === "projects" && <ProjectsView language={language} />}
      {page === "capabilities" && <CapabilitiesView language={language} onNavigate={navigate} />}
      {page === "development" && <DevelopmentLogView language={language} />}
    </AppShell>
  );
}
