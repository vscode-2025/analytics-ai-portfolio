import portfolio from "../config/portfolio.json";
import projectsData from "../data/projects.json";
import { Icon } from "../components/Icon";
import { ProjectCard } from "../components/ProjectCard";
import type { PageId, Project } from "../types";

const projects = projectsData as Project[];

export function OverviewView({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const featured = projects.filter((project) => project.featured);
  const verified = projects.filter((project) => project.verification === "verified").length;

  return (
    <>
      <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-16 sm:pt-24 lg:px-10 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-[1.45fr_0.55fr] lg:gap-20">
          <div>
            <p className="eyebrow">Analytics engineering · Applied AI</p>
            <h1 className="mt-7 max-w-5xl text-[clamp(3rem,7vw,6.7rem)] font-semibold leading-[0.96] tracking-[-0.065em]">
              Turning Complex Data into{" "}
              <span className="text-[#1b4d3e] dark:text-[#9cc9b9]">Intelligent Decisions</span>
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-black/57 dark:text-white/57">
              {portfolio.hero.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => onNavigate("projects")} className="primary-button">
                Explore project portfolio <Icon name="arrow" size={16} />
              </button>
              <button onClick={() => onNavigate("capabilities")} className="secondary-button">
                Review capabilities
              </button>
            </div>
          </div>
          <aside className="self-end border-l border-black/10 pl-6 dark:border-white/10">
            <p className="data-label">Portfolio registry</p>
            <div className="mt-5 grid grid-cols-2 gap-5 lg:grid-cols-1">
              <div>
                <strong className="block text-3xl font-semibold">{projects.length}</strong>
                <span className="text-xs text-black/45 dark:text-white/45">
                  Documented projects
                </span>
              </div>
              <div>
                <strong className="block text-3xl font-semibold">{verified}</strong>
                <span className="text-xs text-black/45 dark:text-white/45">Codebases reviewed</span>
              </div>
              <div>
                <strong className="block text-3xl font-semibold">
                  {projects.filter((project) => project.publication).length}
                </strong>
                <span className="text-xs text-black/45 dark:text-white/45">
                  Approved public links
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
              <p className="mt-6 text-sm font-medium leading-5">{domain}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#efefe9] dark:border-white/10 dark:bg-[#141714]">
        <div className="mx-auto max-w-[1280px] px-5 py-16 lg:px-10 lg:py-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em]">
                Featured technical projects
              </h2>
            </div>
            <button
              onClick={() => onNavigate("projects")}
              className="hidden items-center gap-1.5 text-xs font-semibold sm:flex"
            >
              View registry <Icon name="arrow" size={14} />
            </button>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-14 lg:px-10">
        <div className="flex gap-4 border border-[#c8b17a]/50 bg-[#f4edda] p-5 text-sm leading-6 text-[#604b1c] dark:border-[#8a6d2e]/50 dark:bg-[#211d13] dark:text-[#d8c596]">
          <span className="mt-0.5 shrink-0">
            <Icon name="lock" size={17} />
          </span>
          <p>
            <strong>Publication control:</strong> {portfolio.privacyNotice}
          </p>
        </div>
      </section>
    </>
  );
}
