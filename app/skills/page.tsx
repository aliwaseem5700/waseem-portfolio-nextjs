import type { Metadata } from "next";
import MuLearnCard from "@/components/MuLearnCard";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills, tools, and MuLearn profile of Waseem Ali.",
};

const skillGroups = [
  {
    category: "Programming Languages",
    items: ["Python", "C", "C++", "HTML", "CSS", "TypeScript"],
  },
  {
    category: "Core Computer Science",
    items: [
      "Data Structures & Algorithms",
      "Database Management Systems (DBMS)",
      "Discrete Mathematics",
    ],
  },
  {
    category: "Frameworks, Tools & Analytics",
    items: [
      "Next.js (App Router)",
      "Tailwind CSS",
      "Data Analytics",
      "Business Intelligence",
      "Git & GitHub",
    ],
  },
];

export default function SkillsPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
          Technical Skills
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          A practical foundation for building.
        </h1>
        <p className="max-w-2xl text-base text-slate-300">
          Technologies, core computer science fundamentals, and analytics tools I
          work with.
        </p>
      </header>

      <section className="grid gap-6 sm:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <h2 className="text-base font-semibold text-white">
              {group.category}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-slate-700/80 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Embedded MuLearn Profile Card */}
      <section aria-label="MuLearn Profile" className="space-y-4">
        <h2 className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
          Community &amp; Learning
        </h2>
        <MuLearnCard />
      </section>
    </div>
  );
}
