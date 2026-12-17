import { useMemo, useState } from "react";
import logData from "../data/development_log.json";
import projectsData from "../data/projects.json";
import { Icon } from "../components/Icon";
import { PageHeader } from "../components/PageHeader";
import { translate, type Language } from "../i18n";
import type { DevelopmentEntry, Project } from "../types";

const entries = logData as DevelopmentEntry[];
const projects = projectsData as Project[];

export function DevelopmentLogView({ language }: { language: Language }) {
  const [projectFilter, setProjectFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const projectName = (id: string) =>
    translate(projects.find((project) => project.id === id)?.title ?? id, language);
  const visible = useMemo(
    () =>
      entries.filter(
        (entry) =>
          (projectFilter === "All" || entry.projectId === projectFilter) &&
          (categoryFilter === "All" || entry.category === categoryFilter) &&
          (statusFilter === "All" || entry.status === statusFilter),
      ),
    [projectFilter, categoryFilter, statusFilter],
  );

  return (
    <section className="page-container">
      <PageHeader
        index="05"
        title="Development Log"
        description="A manually maintained, chronological record based only on inspected repository states. No release date, test result, or performance claim is inferred."
        language={language}
      />
      <div className="mt-8 grid gap-3 md:grid-cols-3">
        <Select
          label="Project"
          value={projectFilter}
          onChange={setProjectFilter}
          language={language}
          options={entries.map((entry) => ({
            value: entry.projectId,
            label: projectName(entry.projectId),
          }))}
        />
        <Select
          label="Category"
          value={categoryFilter}
          onChange={setCategoryFilter}
          language={language}
          options={entries.map((entry) => ({ value: entry.category, label: entry.category }))}
        />
        <Select
          label="Release status"
          value={statusFilter}
          onChange={setStatusFilter}
          language={language}
          options={entries.map((entry) => ({ value: entry.status, label: entry.status }))}
        />
      </div>
      <div className="mt-10">
        {visible.map((entry) => (
          <article
            key={entry.id}
            className="grid gap-5 border-t border-black/10 py-8 md:grid-cols-[180px_1fr] dark:border-white/10"
          >
            <div>
              <p className="font-mono text-xs text-black/40 dark:text-white/40">{entry.release}</p>
              <span className="mt-3 inline-block rounded-full border border-black/10 px-2.5 py-1 text-[10px] font-semibold dark:border-white/10">
                {translate(entry.status, language)}
              </span>
            </div>
            <div>
              <p className="eyebrow">{translate(entry.category, language)}</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em]">
                {projectName(entry.projectId)}
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-black/57 dark:text-white/57">
                {translate(entry.problem, language)}
              </p>
              <div className="mt-7 grid gap-7 lg:grid-cols-2">
                <LogList title="Implementation changes" items={entry.changes} language={language} />
                <LogList title="Technical decisions" items={entry.decisions} language={language} />
                <div>
                  <p className="data-label">{translate("Validation", language)}</p>
                  <p className="mt-3 text-sm leading-6 text-black/57 dark:text-white/57">
                    {translate(entry.validation, language)}
                  </p>
                </div>
                <LogList
                  title="Current limitations"
                  items={entry.limitations}
                  language={language}
                />
              </div>
              <div className="next-milestone mt-7 flex gap-3 border-l-2 p-4">
                <Icon name="arrow" size={15} />
                <div>
                  <p className="data-label">{translate("Next milestone", language)}</p>
                  <p className="mt-1 text-sm leading-6 text-black/60 dark:text-white/60">
                    {translate(entry.next, language)}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
        {!visible.length && (
          <div className="empty-state">
            {translate("No development records match all selected filters.", language)}
          </div>
        )}
      </div>
    </section>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  language,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  language: Language;
}) {
  const unique = Array.from(new Map(options.map((option) => [option.value, option])).values());
  return (
    <label className="select-field">
      <span>{translate(label, language)}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="All">{translate("All", language)}</option>
        {unique.map((option) => (
          <option key={option.value} value={option.value}>
            {translate(option.label, language)}
          </option>
        ))}
      </select>
    </label>
  );
}

function LogList({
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
            <span className="mt-0.5 text-[var(--accent-strong)] dark:text-[var(--accent-light)]">
              <Icon name="check" size={13} />
            </span>
            {translate(item, language)}
          </li>
        ))}
      </ul>
    </div>
  );
}
