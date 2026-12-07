import type { Project } from "../types";
import { Icon } from "./Icon";

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <article className="group flex h-full flex-col border border-black/10 bg-white p-5 transition hover:border-black/25 dark:border-white/10 dark:bg-[#171a17] dark:hover:border-white/25 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h3 className="mt-3 text-xl font-semibold leading-tight tracking-[-0.02em]">
            {project.title}
          </h3>
        </div>
        <span
          className={`status-dot ${project.verification === "verified" ? "status-verified" : "status-pending"}`}
          title={project.verification}
        />
      </div>
      <p className="mt-4 text-sm leading-6 text-black/58 dark:text-white/58">{project.summary}</p>
      {!compact && (
        <>
          <div className="mt-5 border-t border-black/[0.07] pt-5 dark:border-white/[0.07]">
            <p className="data-label">Architecture</p>
            <p className="mt-2 text-sm leading-6 text-black/58 dark:text-white/58">
              {project.architecture}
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
          {project.status}
        </span>
        {project.publication && project.repositoryUrl ? (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b4d3e] hover:underline dark:text-[#9cc9b9]"
          >
            Repository <Icon name="external" size={13} />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[11px] text-[#8a5a13] dark:text-[#d8ad6e]">
            <Icon name="lock" size={13} /> Link withheld
          </span>
        )}
      </div>
    </article>
  );
}
