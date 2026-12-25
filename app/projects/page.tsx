import type { Metadata } from "next";
import ProjectCard, { type Project } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects built by Waseem Ali with live links and source code.",
};

const projects: Project[] = [
  {
    title: "Next.js JWT Auth",
    description:
      "Sign up, log in, and access a protected dashboard secured with HttpOnly JWT cookies and Next.js middleware.",
    tags: ["Next.js", "JWT", "Middleware", "HttpOnly Cookies"],
    liveUrl: "https://nextjs-jwt-auth-one.vercel.app/",
  },
  {
    title: "Expense Tracker",
    description:
      "A Python CLI and Tkinter application to record, categorize, and analyze income and expenses with clear running balance calculations.",
    tags: ["Python", "Tkinter", "CLI"],
    liveUrl: "https://github.com/aliwaseem5700",
    repoUrl: "https://github.com/aliwaseem5700",
  },
  {
    title: "Developer Portfolio",
    description:
      "A multi-page responsive developer portfolio built with Next.js App Router, shared layouts, reusable components, and Tailwind CSS.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://aliwaseem5700.github.io/protfolio/",
    repoUrl: "https://github.com/aliwaseem5700/protfolio",
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
          Featured Work
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Projects
        </h1>
        <p className="max-w-2xl text-base text-slate-300">
          A collection of applications and web projects I&apos;ve built while
          learning software engineering, data analytics, and modern web
          development.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  );
}
