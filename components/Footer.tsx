import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 text-slate-400">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm sm:flex-row sm:px-6">
        <p>
          © 2026 <span className="font-medium text-slate-200">Waseem Ali</span>. Built with Next.js &amp; Tailwind CSS.
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/about" className="transition hover:text-sky-400">
            About
          </Link>
          <Link href="/projects" className="transition hover:text-sky-400">
            Projects
          </Link>
          <Link href="/skills" className="transition hover:text-sky-400">
            Skills
          </Link>
          <Link href="/contact" className="transition hover:text-sky-400">
            Contact
          </Link>
          <a
            href="https://www.linkedin.com/in/waseem-ali-k57003511"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-sky-400"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/aliwaseem5700"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-sky-400"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
