import { useMemo, useState } from "react";
import projectsData from "../data/projects.json";
import { Icon } from "../components/Icon";
import { PageHeader } from "../components/PageHeader";
import type { Project } from "../types";

const projects = projectsData as Project[];
const filters = [
  "All",
  "Machine Learning",
  "Data Engineering",
  "Generative AI",
  "Operations Research",
  "Business Intelligence",
  "Geospatial Analytics",
];

export function ProjectsView() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  const filtered = useMemo(
    () =>
      projects.filter((project) => {
        const matchesFilter = filter === "All" || project.filters.includes(filter);
        const query = search.toLowerCase().trim();
        return (
          matchesFilter &&
          (!query ||
            `${project.title} ${project.category} ${project.summary} ${project.stack.join(" ")}`
              .toLowerCase()
              .includes(query))
        );
      }),
    [filter, search],
  );

  return (
    <section className="page-container">
      <PageHeader
        index="03"
        title="Project Portfolio"
        description="A centralized registry generated from structured project data. Publication controls prevent unreviewed repositories from being presented as publicly approved evidence."
      />
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`filter-button ${filter === item ? "filter-active" : ""}`}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="search-field">
          <Icon name="search" size={15} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search registry"
          />
        </label>
      </div>
      <p className="mt-5 text-xs text-black/40 dark:text-white/40">
        Showing {filtered.length} of {projects.length} projects
      </p>
      <div className="mt-5 space-y-4">
        {filtered.map((project) => {
          const open = expanded === project.id;
          return (
            <article
              key={project.id}
              className="border border-black/10 bg-white dark:border-white/10 dark:bg-[#171a17]"
            >
              <button
                onClick={() => setExpanded(open ? null : project.id)}
                className="grid w-full gap-5 p-5 text-left sm:p-7 lg:grid-cols-[1fr_1.25fr_auto] lg:items-center"
              >
                <div>
                  <p className="eyebrow">{project.category}</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{project.title}</h2>
                </div>
                <p className="text-sm leading-6 text-black/55 dark:text-white/55">
                  {project.summary}
                </p>
                <div className="flex items-center justify-between gap-4 lg:justify-end">
                  <span
                    className={`verification-label ${project.verification === "verified" ? "verification-ok" : "verification-pending"}`}
                  >
                    {project.verification === "verified" ? "Code reviewed" : "Evidence pending"}
                  </span>
                  <span className={`transition ${open ? "rotate-180" : ""}`}>
                    <Icon name="chevron" size={17} />
                  </span>
                </div>
              </button>
              <div
                className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-black/10 p-5 sm:p-7 dark:border-white/10">
                    <div className="grid gap-8 lg:grid-cols-3">
                      <ProjectDetail title="Problem statement" copy={project.problem} />
                      <ProjectDetail title="Solution architecture" copy={project.architecture} />
                      <ProjectDetail
                        title="Data & privacy"
                        copy={`${project.dataSource} ${project.privacy}`}
                      />
                      <ListDetail title="Implemented features" items={project.features} />
                      <ListDetail title="Technical challenges" items={project.challenges} />
                      <ListDetail title="Lessons learned" items={project.lessons} />
                    </div>
                    <div className="mt-8 grid gap-6 border-t border-black/[0.07] pt-6 md:grid-cols-[1fr_1fr_auto] dark:border-white/[0.07]">
                      <div>
                        <p className="data-label">Technical stack</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.stack.map((item) => (
                            <span className="tag" key={item}>
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ListDetail title="Future improvements" items={project.future} />
                      <div className="md:text-right">
                        <p className="data-label">Publication</p>
                        {project.publication && project.repositoryUrl ? (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="primary-button mt-3"
                          >
                            Open repository <Icon name="external" size={14} />
                          </a>
                        ) : (
                          <span className="mt-3 inline-flex items-center gap-2 border border-[#c8b17a]/60 bg-[#f4edda] px-3 py-2 text-xs text-[#604b1c] dark:border-[#8a6d2e]/60 dark:bg-[#211d13] dark:text-[#d8c596]">
                            <Icon name="lock" size={13} /> Link withheld
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="mt-6 border-l-2 border-[#c8b17a] pl-3 text-xs leading-5 text-black/45 dark:text-white/45">
                      <strong>Audit note:</strong> {project.auditStatus}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
        {!filtered.length && (
          <div className="empty-state">No projects match the selected filters.</div>
        )}
      </div>
    </section>
  );
}

function ProjectDetail({ title, copy }: { title: string; copy: string }) {
  return (
    <div>
      <p className="data-label">{title}</p>
      <p className="mt-3 text-sm leading-6 text-black/57 dark:text-white/57">{copy}</p>
    </div>
  );
}

function ListDetail({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="data-label">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-5 text-black/57 dark:text-white/57">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-current opacity-50" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
