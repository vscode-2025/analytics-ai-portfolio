import { useState } from "react";
import phasesData from "../data/timeline.json";
import projectsData from "../data/projects.json";
import { Icon } from "../components/Icon";
import { PageHeader } from "../components/PageHeader";
import type { Project, TimelinePhase } from "../types";

const phases = phasesData as TimelinePhase[];
const projects = projectsData as Project[];

export function TimelineView() {
  const [open, setOpen] = useState<string>("phase-06");
  const projectName = (id: string) => projects.find((project) => project.id === id)?.title ?? id;

  return (
    <section className="page-container">
      <PageHeader
        index="02"
        title="Career Timeline"
        description="A capability-focused progression with no inferred employers, institutions, or dates. Expand each phase to review methods, outputs, and available evidence."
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
                      {phase.phase}
                      {phase.dateRange ? ` · ${phase.dateRange}` : ""}
                    </p>
                    <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                      {phase.title}
                    </h2>
                    <p className="mt-3 max-w-3xl text-sm leading-6 text-black/55 dark:text-white/55">
                      {phase.summary}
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
                      <Detail title="Problems addressed" items={phase.problems} />
                      <Detail title="Methods developed" items={phase.methods} />
                      <Detail title="Deliverables and outcomes" items={phase.deliverables} />
                      <Detail title="Relevant technologies" items={phase.technologies} />
                    </div>
                    <div className="mt-7 grid gap-6 md:grid-cols-2">
                      <div>
                        <p className="data-label">Related portfolio projects</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {phase.relatedProjects.length ? (
                            phase.relatedProjects.map((id) => (
                              <span className="tag" key={id}>
                                {projectName(id)}
                              </span>
                            ))
                          ) : (
                            <span className="empty-copy">No mapped project evidence</span>
                          )}
                        </div>
                      </div>
                      <div>
                        <p className="data-label">Evidence</p>
                        <div className="mt-3">
                          {phase.evidence.length ? (
                            phase.evidence.map((item) => (
                              <p
                                key={item}
                                className="text-xs leading-5 text-black/50 dark:text-white/50"
                              >
                                {item}
                              </p>
                            ))
                          ) : (
                            <span className="empty-copy">Evidence link pending approval</span>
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

function Detail({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="data-label">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-5 text-black/60 dark:text-white/60">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-[#1b4d3e] dark:bg-[#9cc9b9]" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
