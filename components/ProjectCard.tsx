export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  repoUrl?: string;
}

export default function ProjectCard({
  title,
  description,
  tags,
  liveUrl,
  repoUrl,
}: Project) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-sky-500/40 hover:bg-slate-900">
      <div>
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-sky-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-sky-400"
        >
          Live Link
          <span aria-hidden="true">↗</span>
        </a>
        {repoUrl && (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            Source Code
          </a>
        )}
      </div>
    </article>
  );
}
