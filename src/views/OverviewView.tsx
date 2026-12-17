import portfolio from "../config/portfolio.json";
import projectsData from "../data/projects.json";
import { Icon } from "../components/Icon";
import { ProjectCard } from "../components/ProjectCard";
import { translate, type Language } from "../i18n";
import type { PageId, Project } from "../types";

const projects = projectsData as Project[];

export function OverviewView({
  language,
  onNavigate,
}: {
  language: Language;
  onNavigate: (page: PageId) => void;
}) {
  const featured = projects.filter((project) => project.featured);
  const verified = projects.filter((project) => project.verification === "verified").length;

  return (
    <>
      <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-16 sm:pt-24 lg:px-10 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-[1.45fr_0.55fr] lg:gap-20">
          <div>
            <p className="eyebrow">{translate("Analytics engineering · Applied AI", language)}</p>
            <h1 className="mt-7 max-w-5xl text-[clamp(3rem,7vw,6.7rem)] font-semibold leading-[0.96] tracking-[-0.065em]">
              {translate("Turning Complex Data into", language)}{" "}
              <span className="text-[var(--accent-strong)] dark:text-[var(--accent-light)]">
                {translate("Intelligent Decisions", language)}
              </span>
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-black/57 dark:text-white/57">
              {translate(portfolio.hero.subtitle, language)}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => onNavigate("projects")} className="primary-button">
                {translate("Explore project portfolio", language)} <Icon name="arrow" size={16} />
              </button>
              <button onClick={() => onNavigate("capabilities")} className="secondary-button">
                {translate("Review capabilities", language)}
              </button>
            </div>
          </div>
          <aside className="self-end border-l border-black/10 pl-6 dark:border-white/10">
            <p className="data-label">{translate("Portfolio registry", language)}</p>
            <div className="mt-5 grid grid-cols-2 gap-5 lg:grid-cols-1">
              <div>
                <strong className="block text-3xl font-semibold">{projects.length}</strong>
                <span className="text-xs text-black/45 dark:text-white/45">
                  {translate("Documented projects", language)}
                </span>
              </div>
              <div>
                <strong className="block text-3xl font-semibold">{verified}</strong>
                <span className="text-xs text-black/45 dark:text-white/45">
                  {translate("Codebases reviewed", language)}
                </span>
              </div>
              <div>
                <strong className="block text-3xl font-semibold">
                  {projects.filter((project) => project.publication).length}
                </strong>
                <span className="text-xs text-black/45 dark:text-white/45">
                  {translate("Approved public links", language)}
                </span>
              </div>
            </div>
          </aside>
        </div>
        <div className="mt-16 grid grid-cols-2 border-l border-t border-black/10 sm:grid-cols-3 lg:grid-cols-6 dark:border-white/10">
          {portfolio.domains.map((domain, index) => (
            <div
              key={domain}
              className="min-h-28 border-b border-r border-black/10 p-4 dark:border-white/10"
            >
              <span className="font-mono text-[10px] text-black/35 dark:text-white/35">
                0{index + 1}
              </span>
              <p className="mt-6 text-sm font-medium leading-5">{translate(domain, language)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-[var(--surface-muted)] dark:border-white/10">
        <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-10 lg:py-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow inline-flex items-center gap-2">
                <Icon name="sparkles" size={13} />
                {translate("Selected work", language)}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em]">
                {translate("Featured technical projects", language)}
              </h2>
            </div>
            <button
              onClick={() => onNavigate("projects")}
              className="hidden items-center gap-1.5 text-xs font-semibold sm:flex"
            >
              {translate("View registry", language)} <Icon name="arrow" size={14} />
            </button>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} compact language={language} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-14 lg:px-10">
        <div className="privacy-note flex gap-4 border p-5 text-sm leading-6">
          <span className="mt-0.5 shrink-0">
            <Icon name="lock" size={17} />
          </span>
          <p>
            <strong>{translate("Publication control:", language)}</strong>{" "}
            {translate(portfolio.privacyNotice, language)}
          </p>
        </div>
      </section>
    </>
  );
}
