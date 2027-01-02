export function ContactSection() {
  return (
    <section
      id="contact"
      data-reveal
      className="portfolio-shell mt-[24px] grid grid-cols-[1fr_auto] items-end gap-[25px] border-y border-foreground py-7 pb-[34px] max-[800px]:grid-cols-1 max-[800px]:gap-[18px] max-[540px]:mt-3 max-[540px]:py-5"
    >
      <div>
        <h2 className="m-0 max-w-[800px] text-[clamp(41px,7vw,88px)] font-medium leading-[.9] tracking-[-.055em] max-[540px]:text-[50px] max-[540px]:tracking-[-.045em]">
          Hiring for backend,
          <br />
          cloud, or security?
        </h2>
        <p className="mb-0 mt-[13px] text-[13px] text-muted-foreground">
          Open to Spring 2027 internships and full-time software engineering opportunities.
        </p>
      </div>
      <a
        href="mailto:kudache@usc.edu"
        className="inline-flex w-fit items-center gap-3 border-b border-primary pb-[7px] font-mono text-xs font-semibold uppercase text-primary transition-colors hover:text-foreground"
      >
        Email me <span aria-hidden="true">↗</span>
      </a>
    </section>
  )
}
