import Link from "next/link";
import LockChip from "./LockChip";
import type { Project } from "./projects.data";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
};

const ProjectCard = ({ project }: ProjectCardProps) => (
  <Link
    href={`/projects/${project.slug}`}
    className="glass group flex h-full flex-col overflow-hidden rounded-xl transition-transform duration-500 ease-out-depth hover:-translate-y-1">
    <div className="relative flex aspect-video flex-col justify-between overflow-hidden border-b border-line bg-surface/70 p-5 sm:p-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-line) 1px, transparent 1px), linear-gradient(to bottom, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative flex items-center gap-2">
        <span className="size-2 rounded-full bg-accent" />
        <span className="font-mono text-[10px] tracking-[0.18em] text-content-subtle uppercase">
          Engineering case study
        </span>
      </div>

      <div className="relative">
        <p className="font-mono text-xs text-accent">
          ~/engineering/{project.slug}
        </p>
        <h3 className="mt-2 max-w-lg text-2xl font-semibold tracking-tight text-content sm:text-3xl">
          {project.name}
        </h3>
      </div>

      <div className="relative flex items-center justify-between">
        <span className="font-mono text-[10px] text-content-subtle">
          {project.stack.slice(0, 3).join(" · ")}
        </span>
        <LockChip label="Case Study" className="bg-surface/70" />
      </div>
    </div>

    <div className="flex flex-1 flex-col p-5">
      <span className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
        {project.status}
      </span>

      <p className="mt-2.5 text-sm leading-6 text-content-muted">
        {project.tagline}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 3).map((item) => (
          <li
            key={item}
            className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-content-subtle">
            {item}
          </li>
        ))}
      </ul>

      <span className="mt-auto flex items-center gap-2.5 pt-5 font-mono text-[10px] tracking-[0.18em] text-content-subtle uppercase">
        View case study
        <span
          aria-hidden
          className="h-px w-5 bg-content-subtle transition-all duration-500 group-hover:w-9 group-hover:bg-accent"
        />
      </span>
    </div>
  </Link>
);

export default ProjectCard;
