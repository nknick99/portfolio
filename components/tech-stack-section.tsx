const capabilities = [
  {
    label: "Software",
    lines: ["Python", "FastAPI", "Node.js", "Next.js", "TypeScript", "REST APIs"],
  },
  {
    label: "Cloud & infrastructure",
    lines: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform"],
  },
  {
    label: "Security",
    lines: ["Prisma Cloud", "Checkov", "Policy automation", "CI/CD controls"],
  },
  {
    label: "Data & databases",
    lines: ["PostgreSQL", "MySQL", "MongoDB", "SQL"],
  },
]

export function TechStackSection() {
  return (
    <section id="skills" className="px-0 pb-[70px] pt-[29px] max-[540px]:pb-12">
      <div className="portfolio-shell">
        <div className="grid grid-cols-[1fr_auto] items-center gap-[15px] border-t border-foreground py-[11px] font-mono text-[10px] uppercase text-muted-foreground max-[540px]:text-[9px]">
          <span>What I work with</span>
          <span className="text-right max-[540px]:max-w-[110px]">Tools &amp; focus</span>
        </div>

        <div className="capabilities-row">
          {capabilities.map((capability) => (
            <article data-reveal key={capability.label} className="capability">
              <h3 className="m-0 mb-[13px] font-mono text-[10px] font-normal uppercase text-primary">
                {capability.label}
              </h3>
              <p className="m-0 text-[13px] leading-[1.65]">
                {capability.lines.map((line) => (
                  <span className="block" key={line}>{line}</span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
