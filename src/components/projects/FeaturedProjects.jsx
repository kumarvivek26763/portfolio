import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { PROJECTS } from '../../data/projects'
import { useProjectShowcase } from '../../animations/projectShowcaseAnimation'
import { getLenis } from '../../animations/smoothScroll'
import AllProjects from './AllProjects'
import ProjectDetails from './ProjectDetails'
import ProjectShowcase from './ProjectShowcase'
import ProjectSidebar from './ProjectSidebar'

export default function FeaturedProjects() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [overlay, setOverlay] = useState(null)
  const scrollToIndex = useProjectShowcase(
    sectionRef,
    PROJECTS.length,
    setActiveIndex
  )

  const openDetails = useCallback((project) => {
    setOverlay({ type: 'detail', project })
  }, [])

  const openAll = useCallback(() => setOverlay({ type: 'all' }), [])
  const closeOverlay = useCallback(() => setOverlay(null), [])

  useEffect(() => {
    if (!overlay) return undefined

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    getLenis()?.stop()

    return () => {
      document.body.style.overflow = previous
      getLenis()?.start()
    }
  }, [overlay])

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        className="featured"
        aria-labelledby="featured-title"
      >
        <div className="container-shell featured__layout">
          <ProjectSidebar
            projects={PROJECTS}
            activeIndex={activeIndex}
            onSelect={scrollToIndex}
            onViewAll={openAll}
          />
          <ProjectShowcase
            activeIndex={activeIndex}
            onOpenDetails={openDetails}
          />
        </div>
      </section>

      <AnimatePresence mode="wait">
        {overlay?.type === 'detail' && (
          <ProjectDetails
            key="project-detail"
            project={overlay.project}
            onClose={closeOverlay}
          />
        )}
        {overlay?.type === 'all' && (
          <AllProjects
            key="all-projects"
            onClose={closeOverlay}
            onOpenProject={openDetails}
          />
        )}
      </AnimatePresence>
    </>
  )
}
