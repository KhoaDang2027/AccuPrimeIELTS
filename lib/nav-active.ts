function normPath(s: string | null | undefined): string {
  if (s == null || s === "") return "/"
  const t = s.replace(/\/$/, "") || "/"
  return t === "" ? "/" : t
}

/** Match nav href to pathname from next-intl usePathname (locale prefix stripped). */
export function isNavLinkActive(pathname: string | null | undefined, href: string): boolean {
  const p = normPath(pathname)
  const h = normPath(href)
  if (h === "/") return p === "/"
  return p === h || p.startsWith(`${h}/`)
}
