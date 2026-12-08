import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds, rootMargin = '-45% 0px -50% 0px') {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? null)

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)

        if (!visible.length) return

        visible.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
        )
        setActiveId(visible[0].target.id)
      },
      { rootMargin, threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [sectionIds, rootMargin])

  return activeId
}
