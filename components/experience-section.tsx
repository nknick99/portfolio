type Experience = {
  role: string
  period: string
  organization: string
  organizationHref?: string
  points: string[]
}

const experiences: Experience[] = [
  {
    role: "Research Software Engineer (Graduate Research Assistant)",
    period: "Oct 2025 — Present",
    organization: "USC · Human Technology Interaction Lab",
    organizationHref: "https://sites.usc.edu/hti/",
    points: [
      "Built Next.js API routes and Azure Blob Storage access with SAS tokens for clinical research images.",
      "Configured GitHub Actions CI/CD for repeatable deployment of the research platform.",
    ],
  },
  {
    role: "Graduate Researcher",
    period: "Aug 2025 — Mar 2026",
    organization: "USC · Information Sciences Institute",
    points: [
      "Built a BIND9 recursive resolver testbed with negative caching and local root mirroring.",
      "Designed experiments to measure the effect on unnecessary root-server traffic.",
    ],
  },
  {
    role: "Security Engineer · Cloud Infrastructure",
    period: "Jan 2023 — Jul 2025",
    organization: "Deloitte · USI",
    points: [
      "Built Python automation across Jira and Prisma Cloud; processed 300+ tickets and saved 20 hours each week.",
      "Added Checkov and Prisma Cloud checks to CI/CD, blocking 90+ high-severity policies before production.",
    ],
  },
]

function ExperienceItem({ experience }: { experience: Experience }) {
  return (
    <article data-reveal className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-5 gap-y-[5px] border-t border-border py-[17px] first:border-t-0 first:pt-0 last:pb-0">
      <h3 className="m-0 text-lg font-medium tracking-[-.04em]">
        {experience.role}
      </h3>
      <time className="pt-1 text-right font-mono text-[11px] text-muted-foreground">
        {experience.period}
      </time>

      <div className="col-span-2 flex min-w-0 items-center gap-2">
        {experience.organizationHref ? (
          <a
            className="m-0 min-w-0 font-mono text-xs text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary [overflow-wrap:anywhere]"
            href={experience.organizationHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {experience.organization} ↗
          </a>
        ) : (
          <p className="m-0 min-w-0 font-mono text-xs text-muted-foreground [overflow-wrap:anywhere]">
            {experience.organization}
          </p>
        )}
      </div>

      <ul className="col-span-2 mt-[5px] grid gap-[7px] pl-[15px] text-[13px] leading-[1.55] text-muted-foreground">
        {experience.points.map((point) => (
          <li key={point} className="marker:text-primary">{point}</li>
        ))}
      </ul>
    </article>
  )
}

export function ExperienceSection() {
  return (
    <section id="experience" className="px-0 pb-[35px] pt-[29px] max-[540px]:pb-3 max-[540px]:pt-3">
      <div className="portfolio-shell">
        <div className="grid grid-cols-[1fr_auto] items-center gap-[15px] border-t border-foreground py-[11px] font-mono text-[10px] uppercase text-muted-foreground max-[540px]:text-[9px]">
          <span>Experience</span>
          <span className="text-right max-[540px]:max-w-[110px]">Work / research</span>
        </div>

        <div className="mt-[14px] max-[540px]:mt-2">
          {experiences.map((experience) => (
            <ExperienceItem key={experience.role} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  )
}
