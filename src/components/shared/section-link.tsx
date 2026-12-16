"use client"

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

type SectionLinkProps = React.ComponentProps<"a"> & {
  href: `#${string}`
}

export function SectionLink({ href, onClick, ...props }: SectionLinkProps) {
  return (
    <a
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

        const id = href.slice(1)
        const target = document.getElementById(id)
        if (!target) return

        event.preventDefault()
        if (id === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" })
        } else {
          scrollToSection(target)
        }
      }}
      {...props}
    />
  )
}
