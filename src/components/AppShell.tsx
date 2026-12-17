import { useState, type ReactNode } from "react";
import portfolio from "../config/portfolio.json";
import { translate, type Language } from "../i18n";
import type { PageId } from "../types";
import { Icon } from "./Icon";

const navigation: { id: PageId; label: string; number: string }[] = [
  { id: "overview", label: "Overview", number: "01" },
  { id: "timeline", label: "Career Timeline", number: "02" },
  { id: "projects", label: "Project Portfolio", number: "03" },
  { id: "capabilities", label: "Technical Capabilities", number: "04" },
  { id: "development", label: "Development Log", number: "05" },
];

interface Props {
  page: PageId;
  dark: boolean;
  language: Language;
  onNavigate: (page: PageId) => void;
  onThemeToggle: () => void;
  onLanguageToggle: () => void;
  children: ReactNode;
}

export function AppShell({
  page,
  dark,
  language,
  onNavigate,
  onThemeToggle,
  onLanguageToggle,
  children,
}: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = (next: PageId) => {
    onNavigate(next);
    setMobileOpen(false);
  };

  return (
    <div className="site-shell transition-colors">
      <header className="site-header sticky top-0 z-50 border-b backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center px-5 lg:px-10">
          <button
            onClick={() => navigate("overview")}
            className="flex items-center gap-3 text-left"
          >
            <span className="brand-mark grid size-9 place-items-center rounded-full">
              <Icon name="flower" size={19} />
            </span>
            <span>
              <span className="block text-[13px] font-semibold leading-none">
                {portfolio.identity}
              </span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.16em] text-black/45 dark:text-white/45">
                {translate(portfolio.descriptor, language)}
              </span>
            </span>
          </button>
          <nav className="ml-auto hidden items-center gap-1 xl:flex">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`rounded-md px-3 py-2 text-xs font-medium transition ${
                  page === item.id
                    ? "nav-active"
                    : "text-black/55 hover:text-black dark:text-white/50 dark:hover:text-white"
                }`}
              >
                {translate(item.label, language)}
              </button>
            ))}
          </nav>
          <button
            aria-label={language === "en" ? "Switch to Chinese" : "切换为英文"}
            onClick={onLanguageToggle}
            className="ml-auto h-9 rounded-md border border-black/10 px-2.5 text-xs font-semibold transition hover:bg-black/5 xl:ml-3 dark:border-white/10 dark:hover:bg-white/10"
          >
            {language === "en" ? "中文" : "EN"}
          </button>
          <button
            aria-label={translate(dark ? "Use light theme" : "Use dark theme", language)}
            onClick={onThemeToggle}
            className="ml-2 grid size-9 place-items-center rounded-md border border-black/10 transition hover:bg-black/5 xl:ml-2 dark:border-white/10 dark:hover:bg-white/10"
          >
            <Icon name={dark ? "sun" : "moon"} size={16} />
          </button>
          <button
            aria-label={translate(mobileOpen ? "Close navigation" : "Open navigation", language)}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="ml-2 grid size-9 place-items-center rounded-md border border-black/10 xl:hidden dark:border-white/10"
          >
            <Icon name={mobileOpen ? "x" : "menu"} size={18} />
          </button>
        </div>
        {mobileOpen && (
          <nav className="border-t border-black/10 px-5 py-3 xl:hidden dark:border-white/10">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`flex w-full items-center justify-between border-b border-black/[0.06] py-3 text-left text-sm last:border-0 dark:border-white/[0.06] ${
                  page === item.id ? "nav-active font-semibold" : ""
                }`}
              >
                {translate(item.label, language)}
                <span className="font-mono text-[10px] opacity-40">{item.number}</span>
              </button>
            ))}
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-5 py-8 text-xs text-black/45 sm:flex-row sm:items-center sm:justify-between lg:px-10 dark:text-white/45">
          <span>{portfolio.identity}</span>
          <span>
            {translate("Privacy-first · Evidence-based · No personal identifiers", language)}
          </span>
        </div>
      </footer>
    </div>
  );
}
