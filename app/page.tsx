import Link from "next/link";
import { getFeaturedProjects } from "../data/projects";

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-16 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <section className="grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center">
        <div className="space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Software Developer Portfolio
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl lg:text-5xl">
            I build software and explain how it works.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            This is my space to show the projects I build — including live demos,
            code, and video walkthroughs where I explain the ideas, decisions,
            and trade-offs behind each project.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-black dark:hover:bg-zinc-200"
            >
              View my projects
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              Get in touch
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(161,161,170,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(82,82,91,0.22),_transparent_55%)] blur-3xl" />
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
            <div className="mb-3 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Currently building
              </span>
              <span>Portfolio · Side projects</span>
            </div>
            <div className="space-y-2 text-xs font-mono text-zinc-700 dark:text-zinc-300">
              <p>$ npm run dev</p>
              <p>// shipping small, learning fast</p>
              <p>// scroll down to explore the work</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-projects-heading">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2
              id="featured-projects-heading"
              className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
            >
              Featured projects
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              A quick look at a few things I&apos;ve been building recently.
            </p>
          </div>
          <Link
            href="/projects"
            className="text-sm font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100"
          >
            See all projects
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
            >
              <div className="space-y-2">
                <h3 className="text-base font-semibold tracking-tight text-zinc-900 group-hover:text-zinc-700 dark:text-zinc-50 dark:group-hover:text-zinc-200">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {project.shortDescription}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Video walkthrough
                </span>
                <span className="inline-flex items-center gap-1">
                  View project
                  <span aria-hidden>&rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-t border-dashed border-zinc-200 pt-10 dark:border-zinc-800"
      >
        <h2
          id="about-heading"
          className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          About me
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          I enjoy designing and building software projects end-to-end: from
          turning vague ideas into concrete features, to writing clean code, to
          polishing the user experience. I use this site to document what I&apos;m
          learning and to share the thinking behind the tools and products I
          create.
        </p>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-dashed border-zinc-200 pt-10 dark:border-zinc-800"
      >
        <h2
          id="contact-heading"
          className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          Contact
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Want to chat about a project, opportunity, or idea? Feel free to reach
          out via email or connect with me on LinkedIn or GitHub. I&apos;m always
          open to interesting problems to solve.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <a
            href="mailto:you@example.com"
            className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-4 py-2 font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            Email me
          </a>
          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-4 py-2 font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/your-linkedin"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-4 py-2 font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}

