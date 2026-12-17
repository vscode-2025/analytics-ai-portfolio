import type { Project } from "../types";
import { translate, type Language } from "../i18n";
import { Icon } from "./Icon";

export function ProjectCard({
  project,
  compact = false,
  language,
}: {
  project: Project;
  compact?: boolean;
  language: Language;
}) {
  return (
    <article className="surface-card group flex h-full flex-col border p-5 transition hover:border-black/25 dark:hover:border-white/25 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{translate(project.category, language)}</p>
          <h3 className="mt-3 text-xl font-semibold leading-tight tracking-[-0.02em]">
            {translate(project.title, language)}
          </h3>
        </div>
        <span
          className={`status-dot ${project.verification === "verified" ? "status-verified" : "status-pending"}`}
          title={translate(
            project.verification === "verified" ? "Code reviewed" : "Evidence pending",
            language,
          )}
        />
      </div>
      <p className="mt-4 text-sm leading-6 text-black/58 dark:text-white/58">
        {translate(project.summary, language)}
      </p>
      {!compact && (
        <>
          <div className="mt-5 border-t border-black/[0.07] pt-5 dark:border-white/[0.07]">
            <p className="data-label">{translate("Architecture", language)}</p>
            <p className="mt-2 text-sm leading-6 text-black/58 dark:text-white/58">
              {translate(project.architecture, language)}
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </>
      )}
      <div className="mt-auto flex items-center justify-between pt-6">
        <span className="text-xs font-medium text-black/45 dark:text-white/45">
          {translate(project.status, language)}
        </span>
        {project.publication && project.repositoryUrl ? (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-strong)] hover:underline dark:text-[var(--accent-light)]"
          >
            {translate("Repository", language)} <Icon name="external" size={13} />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--accent-strong)] dark:text-[var(--accent-light)]">
            <Icon name="lock" size={13} /> {translate("Link withheld", language)}
          </span>
        )}
      </div>
    </article>
  );
}
