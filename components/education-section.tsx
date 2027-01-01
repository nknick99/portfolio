import Image from "next/image"

const recognitions = [
  {
    title: "Best Use of Miro x Kiro",
    date: "Jun 2026",
    description:
      "Built Dietary Maps AI, a multi-agent restaurant search app that cross-checks dietary claims and returns evidence-backed confidence scores.",
    link: "https://github.com/nknick99/diet-aware-dining",
    linkLabel: "GitHub",
  },
  {
    title: "Applause Award",
    date: "Apr 2025",
    description:
      "Recognized for Python automation integrating Jira and Prisma Cloud, processing 300+ tickets and saving 20 hours each week.",
    link: "https://www.linkedin.com/in/nikhilkudache/overlay/Honor/790323224/treasury/?profileId=ACoAAB9fHsoBBjRVmxRK_bIsC6o4kFwoKjcnbOU",
    linkLabel: "LinkedIn",
  },
]

export function EducationSection() {
  return (
    <section id="education" className="px-0 pb-[35px] pt-[29px] max-[540px]:pb-3 max-[540px]:pt-3">
      <div className="portfolio-shell">
        <div className="grid grid-cols-[1fr_auto] items-center gap-[15px] border-t border-foreground py-[11px] font-mono text-[10px] uppercase text-muted-foreground max-[540px]:text-[9px]">
          <span>Background</span>
          <span className="text-right max-[540px]:max-w-[110px]">Education / recognition</span>
        </div>

        <div className="mt-[23px] grid grid-cols-1 gap-7 max-[540px]:mt-3 max-[540px]:gap-5 min-[801px]:grid-cols-2 min-[801px]:gap-[45px]">
          <article data-reveal>
            <div className="flex items-center gap-[14px]">
              <Image
                src="/usc-trojans-logo.svg"
                alt="USC Trojans interlocking SC logo"
                width={34}
                height={51}
                className="h-[51px] w-[34px] flex-none object-contain"
              />
              <div>
                <h3 className="m-0 text-[22px] font-medium leading-tight tracking-[-.04em]">
                  University of Southern California
                </h3>
                <p className="mt-[7px] text-xs text-muted-foreground">
                  MS in Computer Science · Aug 2025 — May 2027 · Los Angeles
                </p>
              </div>
            </div>

            <p className="mt-[15px] border-t border-border pt-[13px] text-[13px] leading-[1.6] text-muted-foreground">
              <span className="font-mono text-[10px] uppercase text-primary">Coursework · </span>
              Analysis of Algorithms, Database Systems, Applied NLP, Machine
              Learning for Data Science, Scientific Computing and Visualization,
              Security Systems, Applied Cryptography.
            </p>

              <details className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
              <summary className="w-fit cursor-pointer font-mono text-[10px] uppercase text-foreground">
                Previous degree
              </summary>
              <p className="mb-0 mt-2 leading-relaxed">
                B.Tech in Computer Science · Walchand Institute of Technology ·
                GPA 3.94/4.0 · Aug 2018 — Jul 2022
              </p>
            </details>
          </article>

          <div>
            {recognitions.map((recognition) => (
              <article
                data-reveal
                className="grid grid-cols-[1fr_auto] gap-x-[18px] gap-y-[5px] border-t border-border py-3"
                key={recognition.title}
              >
                <h3 className="m-0 text-sm font-semibold">{recognition.title}</h3>
                <time className="font-mono text-[10px] text-muted-foreground">
                  {recognition.date}
                </time>
                <p className="col-span-2 m-0 text-xs leading-relaxed text-muted-foreground">
                  {recognition.description}
                </p>
                <a
                  className="col-span-2 w-fit font-mono text-[10px] text-primary underline decoration-primary underline-offset-[3px]"
                  href={recognition.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {recognition.linkLabel} ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
