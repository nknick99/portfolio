export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="portfolio-shell flex justify-between gap-[15px] py-[17px] pb-[23px] font-mono text-[9px] uppercase text-muted-foreground max-[540px]:flex-col">
      <span>Designed &amp; built with Next.js, Tailwind CSS, and a slightly overheated Raspberry Pi 5.</span>
      <span>© {currentYear} Nikhil Kudache. All rights reserved.</span>
    </footer>
  )
}
