import Link from "next/link";
import { getAllProjects } from "../../data/projects";

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="mb-8 space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Projects
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
          A collection of the software I&apos;ve been building. Each project page
          includes a video walkthrough and written explanation of how it works.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
          >
            <div className="space-y-2">
              <h2 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                {project.title}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {project.shortDescription}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 font-medium text-zinc-900 hover:underline dark:text-zinc-100"
              >
                View details
                <span aria-hidden>&rarr;</span>
              </Link>
              <div className="flex gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-zinc-700 dark:hover:text-zinc-200"
                  >
                    Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-zinc-700 dark:hover:text-zinc-200"
                  >
                    Live
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

