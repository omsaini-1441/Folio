import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { projects, type Project } from '../data/portfolio'
import { Highlight } from '../lib/highlight'

const EASE = [0.22, 1, 0.36, 1] as const

/** Updated in the click or swipe that starts a transition, read when the slide animates. */
let slideDirection: 1 | -1 = 1

function buildVariants(reduce: boolean) {
  const dist = (n: number) => (reduce ? 0 : n)
  const text = (distance: number, delay: number) => ({
    enter: () => ({
      x: slideDirection * dist(distance),
      opacity: 0,
      filter: reduce ? 'blur(0px)' : 'blur(6px)',
    }),
    center: {
      x: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: reduce ? 0.01 : 0.72, ease: EASE, delay: reduce ? 0 : delay },
    },
    exit: () => ({
      x: slideDirection * -dist(distance),
      opacity: 0,
      filter: reduce ? 'blur(0px)' : 'blur(4px)',
      transition: { duration: reduce ? 0.01 : 0.38, ease: EASE },
    }),
  })

  const frame = (distance: number, spin: number) => ({
    enter: () => ({
      x: slideDirection * dist(distance),
      rotate: slideDirection * (reduce ? 0 : spin),
      opacity: reduce ? 1 : 0.35,
    }),
    center: {
      x: 0,
      rotate: 0,
      opacity: 1,
      transition: { duration: reduce ? 0.01 : 0.82, ease: EASE },
    },
    exit: () => ({
      x: slideDirection * -dist(distance),
      rotate: slideDirection * -(reduce ? 0 : spin) * 0.45,
      opacity: 0,
      transition: { duration: reduce ? 0.01 : 0.42, ease: EASE },
    }),
  })

  return {
    slide: {
      enter: { zIndex: 2 },
      center: { zIndex: 2 },
      exit: { zIndex: 1, pointerEvents: 'none' as const },
    },
    byline: text(46, 0.04),
    title: text(108, 0),
    problem: text(72, 0.06),
    solution: text(88, 0.1),
    stack: text(40, 0.14),
    back: frame(280, 3.5),
    front: frame(390, 6),
  }
}

function Arrow({ dir }: { dir: 1 | -1 }) {
  return (
    <svg className="relative z-10" width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden>
      <path
        d={dir === 1 ? 'M7 17h20M19 8l9 9-9 9' : 'M27 17H7M15 8 6 17l9 9'}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function EdgeControl({
  dir,
  label,
  onClick,
}: {
  dir: 1 | -1
  label: string
  onClick: () => void
}) {
  const next = dir === 1
  return (
    <button
      type="button"
      aria-label={label}
      data-cursor="quiet"
      onClick={onClick}
      className={`absolute top-1/2 z-30 flex h-24 w-11 -translate-y-1/2 items-center text-paper transition-colors duration-300 hover:text-accent focus-visible:text-accent focus-visible:outline-none md:h-28 ${
        next ? 'right-0 justify-end' : 'left-0 justify-start'
      }`}
    >
      <span
        aria-hidden
        className={`pointer-events-none absolute top-1/2 h-20 w-10 -translate-y-1/2 from-paper/18 to-transparent ${
          next ? 'right-0 bg-gradient-to-l' : 'left-0 bg-gradient-to-r'
        }`}
      />
      <Arrow dir={dir} />
    </button>
  )
}

function DeckSlide({ project, reduce }: { project: Project; reduce: boolean }) {
  const v = useMemo(() => buildVariants(reduce), [reduce])
  const drag = useRef<{ x: number; y: number } | null>(null)

  return (
    <motion.div
      variants={v.slide}
      initial="enter"
      animate="center"
      exit="exit"
      className="col-start-1 row-start-1"
      role="group"
      aria-roledescription="slide"
      aria-label={`${project.title}, ${project.index} of ${projects.length}`}
    >
      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.12fr)] md:gap-8 lg:gap-14">
        <div className="order-2 min-w-0 pl-12 md:order-1 md:py-6 md:pl-14">
          <motion.h3
            variants={v.title}
            className="max-w-full font-display text-[clamp(2rem,7.4vw,4.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em] text-balance text-paper"
          >
            {project.title}
          </motion.h3>

          <motion.p
            variants={v.byline}
            className="mt-4 max-w-md font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-muted"
          >
            {project.category}
            <span className="mx-2 text-paper/25">·</span>
            {project.year}
          </motion.p>

          <motion.p
            variants={v.problem}
            className="mt-8 max-w-lg text-base leading-relaxed text-paper md:text-[17px]"
          >
            <span className="font-display font-semibold text-accent">The trouble. </span>
            <Highlight text={project.problem} />
          </motion.p>

          <motion.p
            variants={v.solution}
            className="mt-5 max-w-lg text-base leading-relaxed text-paper/85 md:text-[17px]"
          >
            <span className="font-display font-semibold text-accent">What changed. </span>
            <Highlight text={project.solution} />
          </motion.p>

          <motion.ul variants={v.stack} className="mt-8 flex max-w-xl flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-ink-2 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/75"
              >
                {tech}
              </li>
            ))}
          </motion.ul>
        </div>

        <div
          className="relative order-1 touch-pan-y select-none py-3 pr-12 md:order-2 md:pr-16"
          onPointerDown={(e) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { x: e.clientX, y: e.clientY }
          }}
          onPointerUp={(e) => {
            const start = drag.current
            drag.current = null
            if (!start) return
            const dx = e.clientX - start.x
            const dy = e.clientY - start.y
            if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.15) return
            slideDirection = dx < 0 ? 1 : -1
            e.currentTarget.dispatchEvent(new CustomEvent(dx < 0 ? 'deck-next' : 'deck-prev', { bubbles: true }))
          }}
          onPointerCancel={() => {
            drag.current = null
          }}
        >
          <div className="grid">
            <motion.div variants={v.back} className="col-start-1 row-start-1 ml-auto w-[82%] self-start pb-16 sm:pb-14">
              <div className="-rotate-[1.75deg] overflow-hidden rounded-2xl bg-ink-2 shadow-[8px_18px_32px_-16px_rgba(0,0,0,0.7)]">
                <div className="aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={`${project.title} interface`}
                    className="h-full w-full object-cover object-center"
                    width={1280}
                    height={800}
                    draggable={false}
                    decoding="async"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={v.front}
              className="z-20 col-start-1 row-start-1 mb-1 ml-1 w-[60%] self-end sm:ml-2 sm:w-[50%]"
            >
              <div className="rotate-[2deg] overflow-hidden rounded-2xl bg-paper shadow-[8px_18px_28px_-14px_rgba(0,0,0,0.65)]">
                <div className="aspect-[4/3] overflow-hidden bg-ink-2">
                  <img
                    src={project.image}
                    alt=""
                    className="h-full w-full scale-105 object-cover object-[center_22%]"
                    width={960}
                    height={720}
                    draggable={false}
                    decoding="async"
                  />
                </div>
                <p className="flex items-baseline justify-between gap-3 px-3 py-2.5 text-ink">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em]">{project.callout}</span>
                  <span className="font-mono text-[10px] tabular-nums tracking-widest">{project.year}</span>
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const reduce = useReducedMotion() === true
  const [index, setIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const lock = useRef(false)
  const indexRef = useRef(0)

  useEffect(() => {
    indexRef.current = index
  }, [index])

  const go = useCallback(
    (dir: 1 | -1, to?: number) => {
      if (lock.current) return
      const count = projects.length
      const current = indexRef.current
      const dest = to === undefined ? (current + dir + count) % count : to
      if (dest === current) return
      slideDirection = dir
      lock.current = true
      window.setTimeout(() => {
        lock.current = false
      }, reduce ? 180 : 480)
      setIndex(dest)
    },
    [reduce],
  )

  const next = useCallback(() => go(1), [go])
  const prev = useCallback(() => go(-1), [go])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return
      }
      const node = sectionRef.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      const inView = rect.top < window.innerHeight * 0.72 && rect.bottom > 72
      const focused = node.contains(document.activeElement)
      if (!inView && !focused) return
      e.preventDefault()
      if (e.key === 'ArrowRight') next()
      else prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const onNext = () => next()
    const onPrev = () => prev()
    node.addEventListener('deck-next', onNext)
    node.addEventListener('deck-prev', onPrev)
    return () => {
      node.removeEventListener('deck-next', onNext)
      node.removeEventListener('deck-prev', onPrev)
    }
  }, [next, prev])

  useEffect(() => {
    const count = projects.length
    for (const src of [projects[(index + 1) % count].image, projects[(index - 1 + count) % count].image]) {
      const img = new Image()
      img.src = src
    }
  }, [index])

  useEffect(() => {
    const rail = railRef.current
    const active = rail?.querySelector<HTMLElement>('[data-active="true"]')
    if (!rail || !active) return
    const left = active.offsetLeft - rail.clientWidth / 2 + active.clientWidth / 2
    rail.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
  }, [index, reduce])

  const project = projects[index]

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-roledescription="carousel"
      aria-label="Selected work"
      className="scroll-mt-24 px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mb-14 flex items-baseline gap-3 md:mb-20">
        <motion.span
          className="font-mono text-xs text-accent"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6 }}
        >
          03
        </motion.span>
        <motion.h2
          className="font-display text-lg font-semibold uppercase tracking-tight text-paper/70 md:text-2xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.6 }}
        >
          Recent Work
        </motion.h2>
      </div>

      <p className="sr-only" aria-live="polite">
        {project.title}. Project {project.index} of {projects.length}.
      </p>

      <div className="relative">
        <div className="grid overflow-hidden">
          <AnimatePresence initial={false}>
            <DeckSlide key={project.title} project={project} reduce={reduce} />
          </AnimatePresence>
        </div>
        <EdgeControl dir={-1} label="Previous project" onClick={prev} />
        <EdgeControl dir={1} label="Next project" onClick={next} />
      </div>

      <div
        ref={railRef}
        className="relative mt-10 flex gap-x-6 overflow-x-auto overscroll-x-contain border-t border-line pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((item, i) => {
          const on = i === index
          return (
            <button
              key={item.title}
              type="button"
              data-active={on ? 'true' : 'false'}
              aria-current={on ? 'true' : undefined}
              onClick={() => go(i > index ? 1 : -1, i)}
              className={`relative shrink-0 pb-1 font-display text-sm font-extrabold uppercase tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                on ? 'text-paper' : 'text-muted hover:text-paper'
              }`}
            >
              {item.title}
              {on && <span className="absolute inset-x-0 -bottom-px h-px bg-accent" />}
            </button>
          )
        })}
      </div>
    </section>
  )
}
