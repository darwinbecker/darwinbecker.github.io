"use client"

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react"
import { useEffect, useRef, useState, type ReactNode } from "react"

export function ProjectCarousel({ children }: { children: ReactNode }) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollBack, setCanScrollBack] = useState(false)
  const [canScrollForward, setCanScrollForward] = useState(true)

  useEffect(() => {
    const scrollArea = scrollRef.current
    if (!scrollArea) return

    const updateControls = () => {
      setCanScrollBack(scrollArea.scrollLeft > 1)
      setCanScrollForward(
        scrollArea.scrollLeft < scrollArea.scrollWidth - scrollArea.clientWidth - 1,
      )
    }

    updateControls()
    scrollArea.addEventListener("scroll", updateControls, { passive: true })
    const observer = new ResizeObserver(updateControls)
    observer.observe(scrollArea)
    if (scrollArea.firstElementChild) observer.observe(scrollArea.firstElementChild)

    return () => {
      scrollArea.removeEventListener("scroll", updateControls)
      observer.disconnect()
    }
  }, [])

  function scrollProjects(direction: "previous" | "next") {
    const scrollArea = scrollRef.current
    if (!scrollArea) return

    const left = scrollArea.getBoundingClientRect().left
    const cards = Array.from(scrollArea.querySelectorAll("article"))
    const target =
      direction === "next"
        ? cards.find((card) => card.getBoundingClientRect().left > left + 1)
        : cards.reverse().find((card) => card.getBoundingClientRect().left < left - 1)

    if (target) {
      scrollArea.scrollBy({
        left: target.getBoundingClientRect().left - left,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      })
    }
  }

  return (
    <div className='mt-8'>
      <div className='hidden items-center justify-between gap-4 sm:flex'>
        <p className='flex items-center gap-2 text-sm text-muted'>
          Scroll to explore
          <IconArrowRight
            aria-hidden='true'
            className={canScrollForward ? "project-scroll-arrow" : ""}
            size={18}
            stroke={1.7}
          />
        </p>
        <div className='flex gap-2'>
          <button
            aria-controls='project-scroll-area'
            aria-label='Scroll to previous project'
            className='inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground'
            disabled={!canScrollBack}
            onClick={() => scrollProjects("previous")}
            type='button'
          >
            <IconArrowLeft aria-hidden='true' size={19} stroke={1.7} />
          </button>
          <button
            aria-controls='project-scroll-area'
            aria-label='Scroll to next project'
            className='inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground'
            disabled={!canScrollForward}
            onClick={() => scrollProjects("next")}
            type='button'
          >
            <IconArrowRight aria-hidden='true' size={19} stroke={1.7} />
          </button>
        </div>
      </div>
      <div className='relative sm:mt-3'>
        <div
          aria-label={canScrollBack || canScrollForward ? "Projects, scroll horizontally" : undefined}
          className='rounded-sm focus-visible:outline-offset-2 sm:overflow-x-auto sm:overscroll-x-contain'
          id='project-scroll-area'
          ref={scrollRef}
          role={canScrollBack || canScrollForward ? "region" : undefined}
          tabIndex={canScrollBack || canScrollForward ? 0 : undefined}
        >
          {children}
        </div>
        {canScrollForward ? (
          <div
            aria-hidden='true'
            className='pointer-events-none absolute top-0 right-0 bottom-8 hidden w-8 bg-linear-to-l from-[#191c1f] to-transparent sm:block'
          />
        ) : null}
      </div>
    </div>
  )
}
