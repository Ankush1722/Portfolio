import type { Metadata } from "next";
import SubPageNav from "@/components/_components/Shared/SubPageNav";
import PageHeading from "@/components/_components/Shared/PageHeading";
import ProjectCard from "@/components/_components/Work/ProjectCard";
import LockChip from "@/components/_components/Work/LockChip";
import { PROJECTS } from "@/components/_components/Work/projects.data";

export const metadata: Metadata = {
  title: "Engineering Work — Ankushdeep Singh",
  description:
    "DevOps engineering case studies covering cloud infrastructure, Kubernetes, CI/CD automation, networking, observability, and security.",
};

const ProjectsPage = () => (
  <main
    data-theme-surface
    className="ambient-field relative isolate min-h-screen bg-surface text-content">
    <SubPageNav />

    <div className="mx-auto w-full max-w-[1800px] px-6 pt-10 pb-24 sm:px-8 md:px-16 md:pt-16 md:pb-32 2xl:px-26">
      <PageHeading
        overline="Engineering Work"
        title="Engineering in practice"
        lede="Real-world DevOps engineering initiatives across cloud infrastructure, Kubernetes, CI/CD automation, networking, observability, and security. Explore the architecture, implementation decisions, tools, and outcomes behind each case study."
        aside={<LockChip label={`${PROJECTS.length} case studies`} />}
      />

      <ul className="mt-16 grid gap-5 sm:grid-cols-2 md:mt-20 xl:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <li key={project.slug} className="h-full">
            <ProjectCard project={project} priority={index === 0} />
          </li>
        ))}
      </ul>
    </div>
  </main>
);

export default ProjectsPage;
