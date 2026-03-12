import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllProjects,
  getProjectBySlug,
  getRelatedProjects,
} from "../../../data/projects";
import type { Metadata } from "next";
import VideoPlayer from "../../../components/VideoPlayer";

type Params = {
  slug: string;
};

type PageProps = {
  params: Promise<Params>;
};

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: `${project.title} | Portfolio`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage(props: PageProps) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = getRelatedProjects(slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Link
        href="/projects"
        className="mb-6 inline-flex items-center gap-1 text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <span aria-hidden>&larr;</span>
        Back to all projects
      </Link>

      <article className="space-y-10">
        <header className="space-y-4">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 md:text-3xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            {project.shortDescription}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-zinc-600 dark:text-zinc-400">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  Code
                  <span aria-hidden>&rarr;</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  Live demo
                  <span aria-hidden>&rarr;</span>
                </a>
              )}
            </div>
          </div>
        </header>

        {project.video && (
          <section aria-label="Project video walkthrough">
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-black shadow-sm dark:border-zinc-800">
              <VideoPlayer video={project.video} />
            </div>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
              In this video, I walk through the main features, architecture, and
              trade-offs behind this project.
            </p>
          </section>
        )}

        <section aria-label="Project explanation" className="space-y-4 text-sm">
          <h2 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Overview
          </h2>
          <p className="max-w-3xl leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.longDescription}
          </p>

          <h3 className="pt-4 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Tech stack
          </h3>
          <p className="max-w-3xl leading-relaxed text-zinc-700 dark:text-zinc-300">
            This project uses{" "}
            {project.techStack.join(", ").replace(/, ([^,]*)$/, " and $1")}. I
            focus on keeping the codebase approachable and well-structured so it
            can grow with new features over time.
          </p>
        </section>

        {related.length > 0 && (
          <section
            aria-labelledby="related-projects-heading"
            className="border-t border-dashed border-zinc-200 pt-8 dark:border-zinc-800"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2
                id="related-projects-heading"
                className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
              >
                Related projects
              </h2>
              <Link
                href="/projects"
                className="text-xs font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
              >
                View all
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group rounded-xl border border-zinc-200 bg-white p-4 text-xs shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
                >
                  <h3 className="line-clamp-2 font-medium text-zinc-900 group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-200">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[11px] text-zinc-600 dark:text-zinc-400">
                    {item.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}

