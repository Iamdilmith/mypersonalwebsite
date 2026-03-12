export type VideoSource =
  | { type: "youtube"; url: string }
  | { type: "vimeo"; url: string }
  | { type: "file"; url: string };

export type Project = {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  video?: VideoSource;
  tags: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "developer-portfolio",
    title: "Personal Developer Portfolio",
    shortDescription:
      "This very site – a Next.js + Tailwind portfolio for showcasing my software projects with videos and detailed write-ups.",
    longDescription:
      "This project is focused on clearly presenting the software I build. Each project page contains an embedded video walkthrough alongside a written explanation of the architecture, tech stack, and key learnings. The site is built with the Next.js App Router and Tailwind CSS, with a simple data-driven model powering the project listing and detail pages.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/your-username/your-portfolio-repo",
    liveUrl: "https://your-portfolio-domain.com",
    video: {
      type: "youtube",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    tags: ["web", "frontend"],
    featured: true,
  },
  {
    slug: "example-saas-dashboard",
    title: "Example SaaS Dashboard",
    shortDescription:
      "A dashboard-style web app with analytics charts, built to practice product-style interfaces.",
    longDescription:
      "This example SaaS dashboard includes authentication, responsive layouts, and reusable UI components. The goal of the project was to practice designing product-like interfaces, including cards, charts, and data tables. In the video walkthrough, I explain how the routing, layout composition, and state management work together.",
    techStack: ["React", "TypeScript", "Next.js"],
    githubUrl: "https://github.com/your-username/example-saas-dashboard",
    liveUrl: "https://example-saas-dashboard.vercel.app",
    video: {
      type: "vimeo",
      url: "https://player.vimeo.com/video/76979871",
    },
    tags: ["web", "frontend", "dashboard"],
    featured: true,
  },
  {
    slug: "cli-tooling",
    title: "CLI Tooling Experiment",
    shortDescription:
      "A small command-line tool written to automate a repetitive development task.",
    longDescription:
      "Not every project has a UI. This CLI tool automates a developer workflow step, such as scaffolding boilerplate files or syncing configuration across services. On the project page, I describe the motivation, how the CLI is structured, and how it improves my day-to-day productivity.",
    techStack: ["Node.js", "TypeScript"],
    githubUrl: "https://github.com/your-username/cli-tooling-experiment",
    tags: ["backend", "tooling"],
    video: {
      type: "file",
      url: "/videos/cli-tool-demo.mp4",
    },
    featured: false,
  },
];

export function getAllProjects() {
  return projects;
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(slug: string, limit = 3) {
  const project = getProjectBySlug(slug);
  if (!project) return [];

  const tagSet = new Set(project.tags);

  return projects
    .filter((p) => p.slug !== slug)
    .map((p) => {
      const overlapCount = p.tags.filter((tag) => tagSet.has(tag)).length;
      return { project: p, overlapCount };
    })
    .filter(({ overlapCount }) => overlapCount > 0)
    .sort((a, b) => b.overlapCount - a.overlapCount)
    .slice(0, limit)
    .map(({ project: p }) => p);
}

