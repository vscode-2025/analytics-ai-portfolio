import { useState } from "react";
import phasesData from "../data/timeline.json";
import projectsData from "../data/projects.json";
import { Icon } from "../components/Icon";
import { PageHeader } from "../components/PageHeader";
import { translate, type Language } from "../i18n";
import type { Project, TimelinePhase } from "../types";

const phases = phasesData as TimelinePhase[];
const projects = projectsData as Project[];

export function TimelineView({ language }: { language: Language }) {
  const [open, setOpen] = useState<string>("phase-06");
  const projectName = (id: string) =>
    translate(projects.find((project) => project.id === id)?.title ?? id, language);

  return (
    <section className="page-container">
      <PageHeader
        index="02"
        title="Career Timeline"
        description="A capability-focused progression with no inferred employers, institutions, or dates. Expand each phase to review methods, outputs, and available evidence."
        language={language}
      />
      <div className="mt-10">
        {phases.map((phase, index) => {
          const isOpen = open === phase.id;
          return (
            <article key={phase.id} className="timeline-row">
              <div className="timeline-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="min-w-0 flex-1">
                <button
                  onClick={() => setOpen(isOpen ? "" : phase.id)}
                  className="flex w-full items-start gap-5 py-7 text-left"
                >
                  <div className="flex-1">
                    <p className="eyebrow">
                      {translate(phase.phase, language)}
                      {phase.dateRange ? ` · ${phase.dateRange}` : ""}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                      {translate(phase.title, language)}
                    </h2>
                    <p className="mt-3 max-w-3xl text-sm leading-6 text-black/55 dark:text-white/55">
                      {translate(phase.summary, language)}
                    </p>
                  </div>
                  <span className={`mt-2 transition ${isOpen ? "rotate-180" : ""}`}>
                    <Icon name="chevron" size={17} />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-8" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-7 border-t border-black/[0.07] pt-6 md:grid-cols-2 dark:border-white/[0.07]">
                      <Detail
                        title="Problems addressed"
                        items={phase.problems}
                        language={language}
                      />
                      <Detail title="Methods developed" items={phase.methods} language={language} />
                      <Detail
                        title="Deliverables and outcomes"
                        items={phase.deliverables}
                        language={language}
                      />
                      <Detail
                        title="Relevant technologies"
                        items={phase.technologies}
                        language={language}
                      />
                    </div>
                    <div className="mt-7 grid gap-6 md:grid-cols-2">
                      <div>
                        <p className="data-label">
                          {translate("Related portfolio projects", language)}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {phase.relatedProjects.length ? (
                            phase.relatedProjects.map((id) => (
                              <span className="tag" key={id}>
                                {projectName(id)}
                              </span>
                            ))
                          ) : (
                            <span className="empty-copy">
                              {translate("No mapped project evidence", language)}
                            </span>
                          )}
                        </div>
                      </div>
                      <div>
                        <p className="data-label">{translate("Evidence", language)}</p>
                        <div className="mt-3">
                          {phase.evidence.length ? (
                            phase.evidence.map((item) => (
                              <p
                                key={item}
                                className="text-xs leading-5 text-black/50 dark:text-white/50"
                              >
                                {translate(item, language)}
                              </p>
                            ))
                          ) : (
                            <span className="empty-copy">
                              {translate("Evidence link pending approval", language)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Detail({
  title,
  items,
  language,
}: {
  title: string;
  items: string[];
  language: Language;
}) {
  return (
    <div>
      <p className="data-label">{translate(title, language)}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-5 text-black/60 dark:text-white/60">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-[var(--accent-strong)] dark:bg-[var(--accent-light)]" />
            {translate(item, language)}
          </li>
        ))}
      </ul>
    </div>
  );
}
