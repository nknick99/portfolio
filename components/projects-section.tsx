import { ExternalLink } from "lucide-react"

type CaseStudyItem = {
  label: string
  body: string
}

type Project = {
  category: string
  title: string[]
  problem: string
  built: string
  impact: string
  tags: string[]
  links?: { label: string; href: string }[]
  caseStudy?: CaseStudyItem[]
  kind: "feature" | "medtech" | "deloitte" | "homelab"
}

const projects: Project[] = [
  {
    category: "AI security / Personal project",
    title: ["Agent Policy", "Gateway"],
    problem:
      "An agent can keep data it already read, even after its read access is revoked. A separate service credential can also let it bypass the gateway.",
    built:
      "I built APG in Python/FastAPI with task-scoped permissions, authenticated policy updates, credential brokering, and audit logs.",
    impact:
      "Task policies blocked all 5 redirects; broad authority allowed all 5. Early revocation also reduced injected-task completion from 10/15 to 6/15.",
    tags: ["Python", "FastAPI", "AI security"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/nknick99/Agent-Policy-Gateway",
      },
      {
        label: "Research paper",
        href: "https://drive.google.com/file/d/1y_pg0AIGKzDpG3QSc3dH3prSwsFmvLyA/view?usp=drive_link",
      },
    ],
    caseStudy: [
      {
        label: "Design",
        body: "Exact task permissions cover method, resource, and recipient. APG requires authenticated approval for expansions, mediates service credentials, and audits decisions.",
      },
      {
        label: "Evaluation",
        body: "56 scripted traces and 90 Qwen3-8B episodes. Both task policies blocked all five recipient-redirection sends; broad authority delivered all five.",
      },
      {
        label: "Tradeoff",
        body: "Early read revocation reduced injected-task completion from 10/15 to 6/15 because the model tried to reread private input.",
      },
      {
        label: "Limits",
        body: "A separate broad credential and previously read data remained risks. The study used local services, bounded tasks, and one model.",
      },
    ],
    kind: "feature",
  },
  {
    category: "Research / USC",
    title: ["MedTech", "Research Portal"],
    problem:
      "Surgeons needed a secure way to work with clinical images for wound-classification research.",
    built:
      "Next.js API routes and Azure Blob Storage with time-limited SAS access; added GitHub Actions CI/CD for repeatable deployments.",
    impact: "Gave researchers controlled image access and a repeatable deployment workflow.",
    tags: ["Next.js", "Azure Blob", "CI/CD"],
    kind: "medtech",
  },
  {
    category: "Cloud security / Deloitte",
    title: ["Security", "Automation"],
    problem:
      "Manual cloud-security triage and remediation consumed 20+ hours each week, while risky infrastructure changes needed earlier checks.",
    built:
      "Python automation connecting Jira and Prisma Cloud, plus Checkov and Prisma policy checks in CI/CD.",
    impact:
      "300+ tickets processed · 20 hrs/week saved · 90+ high-severity policies blocked before production.",
    tags: ["Python", "Jira", "Prisma", "Checkov"],
    kind: "deloitte",
  },
  {
    category: "Infrastructure / Homelab",
    title: ["Home lab,", "from anywhere"],
    problem:
      "I wanted one home server for storage and apps, with private VPN access when away and no open router ports.",
    built:
      "The Pi hosts MinIO and Docker services. Tailscale provides private access and exit-node routing; Cloudflare Tunnels expose selected apps.",
    impact: "Private storage and self-hosted apps, reachable remotely without inbound ports.",
    tags: ["Docker", "MinIO", "Tailscale", "Cloudflare"],
    links: [
      { label: "MinIO", href: "https://s3.nikhilkudache.dev" },
      { label: "Portainer", href: "https://docker.nikhilkudache.dev" },
    ],
    kind: "homelab",
  },
]

function ProjectCard({ project }: { project: Project }) {
  const featured = project.kind === "feature"

  return (
    <article
      data-reveal="project"
      className={`relative flex min-h-[330px] flex-col justify-between overflow-hidden border border-border p-[22px] transition-[transform,border-color,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:border-primary hover:shadow-xl ${
        featured
          ? "col-span-7 min-h-[430px] border-[#202521] bg-[#202521] text-[#f4f2ed] max-[800px]:col-span-12 max-[800px]:min-h-[390px]"
          : project.kind === "medtech"
            ? "col-span-5 bg-card max-[800px]:col-span-6 max-[540px]:col-span-12 max-[540px]:min-h-[275px]"
            : project.kind === "deloitte"
              ? "col-span-6 min-h-[300px] bg-secondary/60 max-[800px]:col-span-6 max-[540px]:col-span-12 max-[540px]:min-h-[275px]"
              : "col-span-6 min-h-[300px] bg-[#e9ded2] dark:bg-[#352920] max-[800px]:col-span-6 max-[540px]:col-span-12 max-[540px]:min-h-[275px]"
      }`}
    >
      <div className="relative z-10 flex items-start justify-between gap-[15px] font-mono text-[10px] uppercase tracking-wide">
        <span className="text-primary">{project.category}</span>
        {project.links && (
          <div className="flex flex-wrap justify-end gap-x-3 gap-y-1">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-primary underline-offset-4 transition-colors hover:text-primary"
              >
                {link.label} <ExternalLink aria-hidden="true" className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}
      </div>

      {featured && (
        <div
          aria-hidden="true"
          className="apg-graphic pointer-events-none absolute right-7 top-[51px] aspect-square w-[37%] max-w-[230px] opacity-[.92] max-[800px]:w-[190px] max-[540px]:hidden"
        >
          <div className="apg-orbit apg-orbit-one" />
          <div className="apg-orbit apg-orbit-two" />
          <div className="apg-orbit apg-orbit-three" />
          <span className="apg-node apg-node-one" />
          <span className="apg-node apg-node-two" />
          <span className="apg-node apg-node-three" />
          <span className="apg-node apg-node-four" />
          <span className="apg-core">POLICY</span>
        </div>
      )}

      {project.kind === "medtech" && (
        <span
          role="img"
          aria-label="J&J MedTech"
          className="pointer-events-none absolute right-[23px] top-[46px] font-sans text-[clamp(58px,9vw,116px)] font-medium leading-[.8] tracking-[-.11em] text-primary opacity-80"
        >
          J&amp;J
        </span>
      )}

      {project.kind === "deloitte" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[26px] top-[68px] aspect-[160/132] w-[22%] max-w-[145px] opacity-80 max-[540px]:hidden"
        >
          <svg viewBox="0 0 160 132" preserveAspectRatio="xMidYMid meet" className="h-full w-full" fill="none">
            <path d="M80 9 132 29v34c0 31-21 49-52 61C49 112 28 94 28 63V29L80 9Z" stroke="hsl(var(--primary))" strokeWidth="1.5" />
            <path d="M57 65 73 81 105 49" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13 44h19M128 44h19M21 92h20M119 92h20" stroke="hsl(var(--primary))" strokeWidth="1" opacity=".7" />
            <circle cx="12" cy="44" r="3" fill="hsl(var(--primary))" />
            <circle cx="148" cy="44" r="3" fill="hsl(var(--primary))" />
            <circle cx="20" cy="92" r="3" fill="hsl(var(--primary))" />
            <circle cx="140" cy="92" r="3" fill="hsl(var(--primary))" />
          </svg>
        </div>
      )}

      {project.kind === "homelab" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[23px] top-[46px] font-sans text-[clamp(58px,9vw,116px)] font-medium leading-[.8] tracking-[-.11em] text-primary opacity-[.83]"
        >
          π
        </span>
      )}

      <div className={`relative z-10 max-w-[490px] ${featured ? "max-[540px]:max-w-full" : "max-[540px]:max-w-[85%]"}`}>
        <h3 className="text-[clamp(27px,4vw,49px)] font-medium leading-[.98] tracking-[-.065em]">
          {project.title.map((line) => (
            <span className="block" key={line}>{line}</span>
          ))}
        </h3>
        <p className={`mt-3 max-w-[460px] text-[13px] leading-[1.55] ${featured ? "text-stone-300" : "text-muted-foreground"}`}>
          <strong className={featured ? "text-[#f4f2ed]" : "text-foreground"}>Problem:</strong> {project.problem}
          <br />
          <strong className={featured ? "text-[#f4f2ed]" : "text-foreground"}>Built:</strong> {project.built}
        </p>
      </div>

      {project.caseStudy && (
        <details className="group relative z-10 mt-[15px] border-t border-[#555d55] pt-3">
          <summary className="flex w-fit cursor-pointer list-none items-center gap-2 font-mono text-[10px] uppercase text-primary [&::-webkit-details-marker]:hidden">
            Read case study <span aria-hidden="true" className="text-sm">+</span>
          </summary>
          <div className="mt-3 grid gap-x-5 gap-y-3 sm:grid-cols-2">
            {project.caseStudy.map((item) => (
              <div key={item.label}>
                <h4 className="mb-1 font-mono text-[10px] uppercase text-[#e6a58b]">{item.label}</h4>
                <p className="m-0 text-xs leading-relaxed text-stone-300">{item.body}</p>
              </div>
            ))}
          </div>
        </details>
      )}

      <div className={`relative z-10 flex items-end justify-between gap-[15px] border-t pt-[15px] max-[540px]:flex-col max-[540px]:items-start ${featured ? "border-[#555d55]" : "border-border"}`}>
        <p className={`m-0 max-w-[260px] text-xs font-semibold leading-[1.4] ${featured ? "text-[#f4f2ed]" : "text-foreground"}`}>
          <span className="text-primary">Impact · </span>{project.impact}
        </p>
        <div className="flex flex-wrap justify-end gap-[5px] max-[540px]:justify-start">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`border px-[7px] py-[5px] font-mono text-[9px] ${featured ? "border-[#5a6259] text-[#d1d4ce]" : "border-border text-muted-foreground"}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="px-0 pb-[70px] pt-[29px] max-[540px]:pb-4 max-[540px]:pt-3">
      <div className="portfolio-shell">
        <div data-reveal className="mb-[27px] mt-0 grid items-end gap-[14px] max-[540px]:mb-3 min-[801px]:grid-cols-[1.25fr_.75fr] min-[801px]:gap-10">
          <h2 className="text-[clamp(38px,6.3vw,78px)] font-medium leading-[.9] tracking-[-.075em]">
            Systems behind
            <br />
            the interface.
          </h2>
          <p className="m-0 max-w-[340px] text-sm leading-relaxed text-muted-foreground min-[801px]:justify-self-end">
            From security automation to clinical research software and DNS.
          </p>
        </div>

        <div className="projects-grid grid grid-cols-12 gap-3">
          {projects.map((project) => (
            <ProjectCard key={project.title.join(" ")} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
