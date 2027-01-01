"use client"

import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="portfolio-shell grid min-h-[63px] grid-cols-[auto_1fr_auto] items-center gap-5 max-[800px]:min-h-[55px] max-[540px]:gap-2"
      >
        <a
          href="#about"
          className="w-fit font-mono text-[15px] font-bold tracking-[-.12em] text-foreground"
        >
          NK.
        </a>

        <div className="flex items-center justify-center gap-5 font-mono text-[10px] uppercase tracking-wide text-muted-foreground max-[540px]:gap-3 max-[540px]:text-[9px]">
          <a className="transition-colors hover:text-primary" href="#projects">Work</a>
          <a className="transition-colors hover:text-primary" href="#experience">Experience</a>
        </div>

        <div className="flex items-center justify-self-end gap-3 sm:gap-4">
          <a
            href="mailto:kudache@usc.edu"
            className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase text-foreground transition-colors hover:text-primary sm:text-[11px]"
          >
            Let’s talk ↗
          </a>
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
            className="grid h-8 w-8 place-items-center border border-border bg-transparent text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Sun aria-hidden="true" className="h-4 w-4 dark:hidden" />
            <Moon aria-hidden="true" className="hidden h-4 w-4 dark:block" />
          </button>
        </div>
      </nav>
    </header>
  )
}
