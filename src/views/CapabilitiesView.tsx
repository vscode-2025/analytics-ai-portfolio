import skillsData from "../data/skills.json";
import projectsData from "../data/projects.json";
import { PageHeader } from "../components/PageHeader";
import { translate, type Language } from "../i18n";
import type { CapabilityGroup, PageId, Project } from "../types";

const groups = skillsData as CapabilityGroup[];
const projects = projectsData as Project[];

export function CapabilitiesView({
  language,
  onNavigate,
}: {
  language: Language;
  onNavigate: (page: PageId) => void;
}) {
  const projectName = (id: string) =>
    translate(projects.find((project) => project.id === id)?.title ?? id, language);
  return (
    <section className="page-container">
      <PageHeader
        index="04"
        title="Technical Capabilities"
        description="An evidence-based matrix that separates reviewed implementation from exploration and claims awaiting public evidence."
        language={language}
      />
      <div className="mt-10 space-y-10">
        {groups.map((group) => (
          <section key={group.group}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{translate(group.group, language)}</h2>
              <span className="font-mono text-[10px] text-black/35 dark:text-white/35">
                {translate(
                  `${String(group.capabilities.length).padStart(2, "0")} capabilities`,
                  language,
                )}
              </span>
            </div>
            <div className="surface-card overflow-x-auto border">
              <table className="capability-table">
                <thead>
                  <tr>
                    <th>{translate("Capability", language)}</th>
                    <th>{translate("Evidence state", language)}</th>
                    <th>{translate("Associated projects", language)}</th>
                    <th>{translate("Supporting evidence", language)}</th>
                  </tr>
                </thead>
                <tbody>
                  {group.capabilities.map((capability) => (
                    <tr key={capability.name}>
                      <td className="font-medium">{translate(capability.name, language)}</td>
                      <td>
                        <span
                          className={`capability-status status-${capability.status.toLowerCase().replace(" ", "-")}`}
                        >
                          {translate(capability.status, language)}
                        </span>
                      </td>
                      <td>
                        {capability.projects.length ? (
                          <button
                            onClick={() => onNavigate("projects")}
                            className="text-left text-xs text-[var(--accent-strong)] hover:underline dark:text-[var(--accent-light)]"
                          >
                            {capability.projects.map(projectName).join(", ")}
                          </button>
                        ) : (
                          <span className="empty-copy">
                            {translate("No public artifact", language)}
                          </span>
                        )}
                      </td>
                      <td className="min-w-72 text-xs leading-5 text-black/50 dark:text-white/50">
                        {translate(capability.evidence, language)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
