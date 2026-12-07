import skillsData from "../data/skills.json";
import projectsData from "../data/projects.json";
import { PageHeader } from "../components/PageHeader";
import type { CapabilityGroup, PageId, Project } from "../types";

const groups = skillsData as CapabilityGroup[];
const projects = projectsData as Project[];

export function CapabilitiesView({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const projectName = (id: string) => projects.find((project) => project.id === id)?.title ?? id;
  return (
    <section className="page-container">
      <PageHeader
        index="04"
        title="Technical Capabilities"
        description="An evidence-based matrix that separates reviewed implementation from exploration and claims awaiting public evidence."
      />
      <div className="mt-10 space-y-10">
        {groups.map((group) => (
          <section key={group.group}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">{group.group}</h2>
              <span className="font-mono text-[10px] text-black/35 dark:text-white/35">
                {String(group.capabilities.length).padStart(2, "0")} capabilities
              </span>
            </div>
            <div className="overflow-x-auto border border-black/10 bg-white dark:border-white/10 dark:bg-[#171a17]">
              <table className="capability-table">
                <thead>
                  <tr>
                    <th>Capability</th>
                    <th>Evidence state</th>
                    <th>Associated projects</th>
                    <th>Supporting evidence</th>
                  </tr>
                </thead>
                <tbody>
                  {group.capabilities.map((capability) => (
                    <tr key={capability.name}>
                      <td className="font-medium">{capability.name}</td>
                      <td>
                        <span
                          className={`capability-status status-${capability.status.toLowerCase().replace(" ", "-")}`}
                        >
                          {capability.status}
                        </span>
                      </td>
                      <td>
                        {capability.projects.length ? (
                          <button
                            onClick={() => onNavigate("projects")}
                            className="text-left text-xs text-[#1b4d3e] hover:underline dark:text-[#9cc9b9]"
                          >
                            {capability.projects.map(projectName).join(", ")}
                          </button>
                        ) : (
                          <span className="empty-copy">No public artifact</span>
                        )}
                      </td>
                      <td className="min-w-72 text-xs leading-5 text-black/50 dark:text-white/50">
                        {capability.evidence}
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
