import { Github, Linkedin, Mail } from "lucide-react"

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nikhilkudache/",
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/nknick99",
    icon: Github,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:kudache@usc.edu",
    icon: Mail,
    external: false,
  },
]

export function HeroSection() {
  return (
    <section id="about" className="px-0 pb-14 pt-[35px] max-[800px]:pt-6">
      <div className="portfolio-shell">
        <div className="flex items-center justify-between gap-4 border-t border-foreground py-[9px] font-mono text-[10px] uppercase tracking-wide text-muted-foreground sm:text-[11px]">
          <span>Portfolio / 2027</span>
          <span className="text-right">Software engineer · Los Angeles</span>
        </div>

        <h1 data-reveal className="mt-[37px] max-w-[1180px] text-[clamp(64px,12.3vw,165px)] font-medium leading-[.78] tracking-[-.105em] max-[800px]:mt-[29px] max-[800px]:text-[clamp(58px,15vw,115px)] max-[540px]:text-[clamp(46px,15.5vw,78px)] max-[540px]:leading-[.83] max-[540px]:tracking-[-.095em]">
          What happens
          <span className="block pl-[12.3vw] max-[800px]:pl-[7vw] max-[540px]:pl-0">
            after you <span className="text-primary">click?</span>
          </span>
        </h1>

        <div data-reveal className="mt-[40px] grid items-end gap-[30px] min-[801px]:grid-cols-[1fr_1.25fr_.7fr] max-[800px]:mt-[40px] max-[800px]:grid-cols-[1fr_1.4fr] max-[800px]:gap-5 max-[540px]:mt-[30px] max-[540px]:grid-cols-1 max-[540px]:gap-3">
          <p className="m-0 max-w-[215px] font-mono text-[11px] uppercase leading-relaxed text-muted-foreground">
            Backend systems
            <br />
            Cloud infrastructure
            <br />
            Security engineering
          </p>

          <p className="m-0 max-w-[520px] text-[clamp(16px,1.65vw,21px)] leading-[1.48] tracking-[-.025em] max-[540px]:text-[17px]">
            Hey, I’m Nikhil, a software engineer who builds and secures the
            systems behind that click. My work ranges from cloud-security
            automation at Deloitte to research software at USC.
          </p>

          <div className="flex flex-wrap items-center gap-x-[15px] gap-y-3 min-[801px]:justify-end max-[800px]:col-span-2 max-[800px]:justify-start max-[540px]:col-auto">
            <a
              className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase text-primary transition-colors hover:text-foreground"
              href="#projects"
            >
              Selected work ↓
            </a>
            <a
              className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase text-primary transition-colors hover:text-foreground"
              href="https://drive.google.com/file/d/10e3V7zqg84QjlAvLR4dxUmVzp5Ol3fhe/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Résumé ↗
            </a>
          </div>
        </div>

        <div data-reveal className="mt-6 flex flex-wrap items-center gap-x-[19px] gap-y-3 border-t border-border pt-[14px]">
          {socialLinks.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              className="inline-flex items-center gap-2 font-mono text-[10px] text-muted-foreground transition-colors hover:text-primary"
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon aria-hidden="true" className="h-3.5 w-3.5" />
              {label}
            </a>
          ))}
        </div>

        <div data-reveal className="mt-[33px] flex items-center gap-2 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />
          Open to Spring 2027 internships + full-time opportunities
        </div>
      </div>
    </section>
  )
}
