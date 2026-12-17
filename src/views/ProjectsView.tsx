import { useMemo, useState } from "react";
import projectsData from "../data/projects.json";
import { Icon } from "../components/Icon";
import { PageHeader } from "../components/PageHeader";
import { translate, type Language } from "../i18n";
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

export function ProjectsView({ language }: { language: Language }) {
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
            [
              project.title,
              project.category,
              project.summary,
              ...project.stack,
              translate(project.title, language),
              translate(project.category, language),
              translate(project.summary, language),
            ]
              .join(" ")
              .toLowerCase()
              .includes(query))
        );
      }),
    [filter, search, language],
  );

  return (
    <section className="page-container">
      <PageHeader
        index="03"
        title="Project Portfolio"
        description="A centralized registry generated from structured project data. Publication controls prevent unreviewed repositories from being presented as publicly approved evidence."
        language={language}
      />
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`filter-button ${filter === item ? "filter-active" : ""}`}
            >
              {translate(item, language)}
            </button>
          ))}
        </div>
        <label className="search-field">
          <Icon name="search" size={15} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={translate("Search registry", language)}
          />
        </label>
      </div>
      <p className="mt-5 text-xs text-black/40 dark:text-white/40">
        {translate(`Showing ${filtered.length} of ${projects.length} projects`, language)}
      </p>
      <div className="mt-5 space-y-4">
        {filtered.map((project) => {
          const open = expanded === project.id;
          return (
            <article key={project.id} className="surface-card border">
              <button
                onClick={() => setExpanded(open ? null : project.id)}
                className="grid w-full gap-5 p-5 text-left sm:p-7 lg:grid-cols-[1fr_1.25fr_auto] lg:items-center"
              >
                <div>
                  <p className="eyebrow">{translate(project.category, language)}</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em]">
                    {translate(project.title, language)}
                  </h2>
                </div>
                <p className="text-sm leading-6 text-black/55 dark:text-white/55">
                  {translate(project.summary, language)}
                </p>
                <div className="flex items-center justify-between gap-4 lg:justify-end">
                  <span
                    className={`verification-label ${project.verification === "verified" ? "verification-ok" : "verification-pending"}`}
                  >
                    {translate(
                      project.verification === "verified" ? "Code reviewed" : "Evidence pending",
                      language,
                    )}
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
                      <ProjectDetail
                        title="Problem statement"
                        copy={project.problem}
                        language={language}
                      />
                      <ProjectDetail
                        title="Solution architecture"
                        copy={project.architecture}
                        language={language}
                      />
                      <ProjectDetail
                        title="Data & privacy"
                        copy={`${translate(project.dataSource, language)} ${translate(project.privacy, language)}`}
                        language={language}
                      />
                      <ListDetail
                        title="Implemented features"
                        items={project.features}
                        language={language}
                      />
                      <ListDetail
                        title="Technical challenges"
                        items={project.challenges}
                        language={language}
                      />
                      <ListDetail
                        title="Lessons learned"
                        items={project.lessons}
                        language={language}
                      />
                    </div>
                    <div className="mt-8 grid gap-6 border-t border-black/[0.07] pt-6 md:grid-cols-[1fr_1fr_auto] dark:border-white/[0.07]">
                      <div>
                        <p className="data-label">{translate("Technical stack", language)}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {project.stack.map((item) => (
                            <span className="tag" key={item}>
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ListDetail
                        title="Future improvements"
                        items={project.future}
                        language={language}
                      />
                      <div className="md:text-right">
                        <p className="data-label">{translate("Publication", language)}</p>
                        {project.publication && project.repositoryUrl ? (
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="primary-button mt-3"
                          >
                            {translate("Open repository", language)}{" "}
                            <Icon name="external" size={14} />
                          </a>
                        ) : (
                          <span className="privacy-note mt-3 inline-flex items-center gap-2 border px-3 py-2 text-xs">
                            <Icon name="lock" size={13} /> {translate("Link withheld", language)}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="audit-note mt-6 border-l-2 pl-3 text-xs leading-5 text-black/45 dark:text-white/45">
                      <strong>{translate("Audit note:", language)}</strong>{" "}
                      {translate(project.auditStatus, language)}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
        {!filtered.length && (
          <div className="empty-state">
            {translate("No projects match the selected filters.", language)}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectDetail({
  title,
  copy,
  language,
}: {
  title: string;
  copy: string;
  language: Language;
}) {
  return (
    <div>
      <p className="data-label">{translate(title, language)}</p>
      <p className="mt-3 text-sm leading-6 text-black/57 dark:text-white/57">
        {translate(copy, language)}
      </p>
    </div>
  );
}

function ListDetail({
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
          <li key={item} className="flex gap-2 text-sm leading-5 text-black/57 dark:text-white/57">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-current opacity-50" />
            {translate(item, language)}
          </li>
        ))}
      </ul>
    </div>
  );
}
