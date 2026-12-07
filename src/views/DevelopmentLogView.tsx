import { useMemo, useState } from "react";
import logData from "../data/development_log.json";
import projectsData from "../data/projects.json";
import { Icon } from "../components/Icon";
import { PageHeader } from "../components/PageHeader";
import type { DevelopmentEntry, Project } from "../types";

const entries = logData as DevelopmentEntry[];
const projects = projectsData as Project[];

export function DevelopmentLogView() {
  const [projectFilter, setProjectFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const projectName = (id: string) => projects.find((project) => project.id === id)?.title ?? id;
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
      />
      <div className="mt-8 grid gap-3 md:grid-cols-3">
        <Select
          label="Project"
          value={projectFilter}
          onChange={setProjectFilter}
          options={entries.map((entry) => ({
            value: entry.projectId,
            label: projectName(entry.projectId),
          }))}
        />
        <Select
          label="Category"
          value={categoryFilter}
          onChange={setCategoryFilter}
          options={entries.map((entry) => ({ value: entry.category, label: entry.category }))}
        />
        <Select
          label="Release status"
          value={statusFilter}
          onChange={setStatusFilter}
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
                {entry.status}
              </span>
            </div>
            <div>
              <p className="eyebrow">{entry.category}</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em]">
                {projectName(entry.projectId)}
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-black/57 dark:text-white/57">
                {entry.problem}
              </p>
              <div className="mt-7 grid gap-7 lg:grid-cols-2">
                <LogList title="Implementation changes" items={entry.changes} />
                <LogList title="Technical decisions" items={entry.decisions} />
                <div>
                  <p className="data-label">Validation</p>
                  <p className="mt-3 text-sm leading-6 text-black/57 dark:text-white/57">
                    {entry.validation}
                  </p>
                </div>
                <LogList title="Current limitations" items={entry.limitations} />
              </div>
              <div className="mt-7 flex gap-3 border-l-2 border-[#1b4d3e] bg-black/[0.025] p-4 dark:border-[#9cc9b9] dark:bg-white/[0.035]">
                <Icon name="arrow" size={15} />
                <div>
                  <p className="data-label">Next milestone</p>
                  <p className="mt-1 text-sm leading-6 text-black/60 dark:text-white/60">
                    {entry.next}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
        {!visible.length && (
          <div className="empty-state">No development records match all selected filters.</div>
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
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  const unique = Array.from(new Map(options.map((option) => [option.value, option])).values());
  return (
    <label className="select-field">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="All">All</option>
        {unique.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function LogList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="data-label">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-5 text-black/57 dark:text-white/57">
            <span className="mt-0.5 text-[#1b4d3e] dark:text-[#9cc9b9]">
              <Icon name="check" size={13} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
