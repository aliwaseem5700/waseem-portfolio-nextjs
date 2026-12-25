import Link from "next/link";

const highlights = [
  {
    title: "About Me",
    description:
      "CS undergraduate at Safi Institute of Advanced Studies (Expected 2028) passionate about problem solving and software engineering.",
    href: "/about",
    cta: "Read my story",
  },
  {
    title: "Projects",
    description:
      "Practical builds including a Python CLI & Tkinter Expense Tracker and web applications with live links.",
    href: "/projects",
    cta: "View projects",
  },
  {
    title: "Skills & MuLearn",
    description:
      "Python, C, C++, HTML, Data Structures & Algorithms, DBMS, Data Analytics, and my embedded MuLearn profile.",
    href: "/skills",
    cta: "Explore skills",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="space-y-6 pt-4">
        <p className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-sky-300 uppercase">
          Computer Science Undergraduate
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Hi, I&apos;m <span className="text-sky-400">Waseem Ali</span>
        </h1>

        <p className="max-w-2xl text-lg text-slate-300 sm:text-xl">
          Computer Science Undergraduate &amp; Aspiring Software Engineer.
          Motivated developer proficient in Python, C, C++, and HTML with
          hands-on exposure to Data Analytics and Business Intelligence.
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/projects"
            className="rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Explore Projects
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Quick Overview Grid */}
      <section aria-label="Portfolio sections" className="grid gap-6 sm:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.href}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-sky-500/40"
          >
            <div>
              <h2 className="text-lg font-semibold text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
            <Link
              href={item.href}
              className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-sky-400 transition hover:text-sky-300"
            >
              {item.cta} <span aria-hidden="true">→</span>
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}
