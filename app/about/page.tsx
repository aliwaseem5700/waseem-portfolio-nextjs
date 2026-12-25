import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education, certifications, and interests of Waseem Ali.",
};

const certifications = [
  {
    issuer: "NPTEL",
    title: "Python for Data Science",
  },
  {
    issuer: "IIT Palakkad Technology iHub",
    title: "Data Analytics and Business Intelligence",
  },
  {
    issuer: "be10x",
    title: "AI Tools and ChatGPT Workshop",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
          About Me
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Curious by nature. Methodical by practice.
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-300">
          I&apos;m a Computer Science undergraduate passionate about problem
          solving, data structures, algorithms, and database management. I enjoy
          turning analytical thinking into useful, well-structured software and
          continuously building real-world projects to sharpen my engineering
          skills.
        </p>
      </header>

      {/* Education */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <h2 className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
          Education
        </h2>
        <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-semibold text-white">
              Bachelor of Computer Science
            </h3>
            <p className="text-sm text-slate-300">
              Safi Institute of Advanced Studies
            </p>
          </div>
          <span className="w-fit rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
            Expected 2028
          </span>
        </div>
      </section>

      {/* Certifications */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
          Certifications
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
            >
              <p className="text-xs font-medium text-sky-300">{cert.issuer}</p>
              <h3 className="mt-1.5 text-sm font-semibold text-white">
                {cert.title}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
