"use client"

import type { ReactNode } from "react"
import { Link } from "@/i18n/navigation"
import { cn } from "@/lib/utils"

type Props = {
  href: string
  active: boolean
  children: ReactNode
  onClick?: () => void
  /** Vertical stack (mobile drawer) — full-width gradient bar */
  mobile?: boolean
}

const gradientBar =
  "after:content-[''] after:pointer-events-none after:absolute after:bottom-0 after:h-[3px] after:rounded-full after:bg-gradient-to-r after:from-primary after:via-sky-500 after:to-cyan-400"

export function HeaderNavLink({ href, active, children, onClick, mobile }: Props) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative text-sm font-medium transition-colors",
        mobile ? "block px-4 py-2.5" : "px-3 py-2 pb-2.5",
        active
          ? cn("text-foreground font-semibold", gradientBar, mobile ? "after:left-4 after:right-4" : "after:left-3 after:right-3")
          : cn(
              "text-muted-foreground hover:text-foreground",
              mobile && "rounded-lg hover:bg-muted/70"
            )
      )}
    >
      {children}
    </Link>
  )
}
