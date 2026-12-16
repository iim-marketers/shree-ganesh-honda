"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const GAP_BELOW_HEADER = 32

function scrollToSection(target: HTMLElement) {
  const header = document.querySelector<HTMLElement>("[data-site-header]")
  const headerHeight = header?.offsetHeight ?? 0
  const paddingTop = parseFloat(getComputedStyle(target).paddingTop) || 0
  const top =
    window.scrollY +
    target.getBoundingClientRect().top +
    paddingTop -
    headerHeight -
    GAP_BELOW_HEADER

  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" })
}

export function resolveHref(href: string, pathname: string) {
  const [path, hash = ""] = href.split("#")
  return { path: path || pathname, hash }
}

type SiteLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  href: string
}

export function SiteLink({ href, onClick, ...props }: SiteLinkProps) {
  const pathname = usePathname()

  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event)
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return
        }

        const { path, hash } = resolveHref(href, pathname)
        if (path !== pathname) return

        if (!hash) {
          event.preventDefault()
          window.scrollTo({ top: 0, behavior: "smooth" })
          return
        }

        const target = document.getElementById(hash)
        if (!target) return

        event.preventDefault()
        scrollToSection(target)
      }}
      {...props}
    />
  )
}
