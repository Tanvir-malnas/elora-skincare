import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import { HERO_SLIDES } from '@/data/home'

const AUTOPLAY_INTERVAL_MS = 4000
const CROSSFADE_SECONDS = 0.8
const SWIPE_THRESHOLD_PX = 45

export default function HeroBanner() {
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isManuallyPaused, setIsManuallyPaused] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false,
  )

  const touchStartRef = useRef(null)
  const totalSlides = HERO_SLIDES.length
  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0]
  const isDark = activeSlide.theme === 'dark'

  const autoplayDisabled =
    isManuallyPaused || isFocused || isTabHidden || Boolean(shouldReduceMotion)

  const goToSlide = useCallback(
    (index) => {
      setActiveIndex(((index % totalSlides) + totalSlides) % totalSlides)
    },
    [totalSlides],
  )

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides)
  }, [totalSlides])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  }, [totalSlides])

  // Pause autoplay when browser tab is hidden.
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === 'hidden')
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  // Auto-advance every 6 seconds when active and not paused.
  useEffect(() => {
    if (autoplayDisabled || totalSlides <= 1) return undefined
    const timer = window.setInterval(goNext, AUTOPLAY_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [autoplayDisabled, activeIndex, goNext, totalSlides])

  const handleTouchStart = (event) => {
    const touch = event.touches[0]
    if (!touch) return
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event) => {
    if (!touchStartRef.current) return
    const touch = event.changedTouches[0]
    if (!touch) return
    const dx = touch.clientX - touchStartRef.current.x
    const dy = touch.clientY - touchStartRef.current.y
    touchStartRef.current = null

    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext()
      else goPrev()
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev()
    }
  }

  const transitionDuration = shouldReduceMotion ? 0 : CROSSFADE_SECONDS
  const textFadeDuration = shouldReduceMotion ? 0 : 0.42

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured skincare collections"
      onFocusCapture={(event) => {
        if (event.target instanceof Element && event.target.matches(':focus-visible')) {
          setIsFocused(true)
        }
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false)
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      className={`relative overflow-hidden border-b border-wisteria/60 transition-colors duration-700 ${
        isDark ? 'bg-ink text-mist' : 'bg-mist text-ink'
      }`}
    >
      <div className="relative lg:min-h-[510px] xl:min-h-[570px]">
        {/* Background photography layers: all slides stay preloaded for zero-flash crossfade */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-lilac/30 lg:absolute lg:inset-0 lg:aspect-auto">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex
            return (
              <motion.div
                key={slide.id}
                aria-hidden={!active}
                initial={false}
                animate={{ opacity: active ? 1 : 0 }}
                transition={{ duration: transitionDuration, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute inset-0 ${active ? 'z-[1]' : 'z-0 pointer-events-none'}`}
              >
                <img
                  src={slide.image.src}
                  alt={active ? slide.image.alt : ''}
                  width={slide.image.width}
                  height={slide.image.height}
                  loading="eager"
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  decoding={idx === 0 ? 'sync' : 'async'}
                  className={`h-full w-full object-cover contrast-[1.03] saturate-[1.05] ${slide.image.objectPositionClass}`}
                />
              </motion.div>
            )
          })}

          {/* Targeted left-side readability scrim on desktop only; leaves right-side products crisp */}
          <div
            aria-hidden="true"
            className={`hidden lg:block lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-0 lg:z-[2] lg:transition-colors lg:duration-700 ${
              isDark
                ? 'lg:w-[48%] lg:bg-gradient-to-r lg:from-ink/95 lg:via-ink/70 lg:to-transparent'
                : 'lg:w-[52%] lg:bg-gradient-to-r lg:from-mist/90 lg:via-mist/55 lg:to-transparent'
            }`}
          />
        </div>

        {/* Foreground editorial copy + carousel controls */}
        <Container className="relative z-10 flex flex-col justify-between pb-6 pt-8 sm:pb-8 sm:pt-10 lg:min-h-[510px] lg:pb-8 lg:pt-14 xl:min-h-[570px] xl:pt-16">
          <div className="my-auto min-h-[285px] max-w-md sm:min-h-[265px] lg:flex lg:min-h-[340px] lg:max-w-[440px] lg:items-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlide.id}
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                className="w-full"
              >
                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: textFadeDuration, delay: 0, ease: [0.22, 1, 0.36, 1] }}
                  className={`font-sans text-xs font-medium uppercase tracking-[0.22em] ${
                    isDark ? 'text-wisteria' : 'text-plum'
                  }`}
                >
                  {activeSlide.eyebrow}
                </motion.p>

                <motion.h1
                  id="hero-heading"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: textFadeDuration,
                    delay: shouldReduceMotion ? 0 : 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`mt-3 font-display text-5xl font-medium leading-[1.03] tracking-tight sm:text-6xl lg:text-[4.15rem] ${
                    isDark ? 'text-white' : 'text-ink'
                  }`}
                >
                  {activeSlide.title}
                  <span className={`block italic ${isDark ? 'text-lilac' : 'text-plum'}`}>
                    {activeSlide.titleAccent}
                  </span>
                </motion.h1>

                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: textFadeDuration,
                    delay: shouldReduceMotion ? 0 : 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`mt-4 max-w-md text-base leading-relaxed sm:text-lg ${
                    isDark ? 'text-lilac/90' : 'text-ink-soft'
                  }`}
                >
                  {activeSlide.subtitle}
                </motion.p>

                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: textFadeDuration,
                    delay: shouldReduceMotion ? 0 : 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-7 flex flex-wrap items-center gap-3.5"
                >
                  <Button
                    to={activeSlide.primaryCta.to}
                    variant={isDark ? 'light' : 'primary'}
                  >
                    <span>{activeSlide.primaryCta.label}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Button>

                  <Button
                    to={activeSlide.secondaryCta.to}
                    variant={isDark ? 'lightLink' : 'secondary'}
                    className={isDark ? 'px-3' : 'bg-mist/75 backdrop-blur-xs'}
                  >
                    {activeSlide.secondaryCta.label}
                  </Button>
                </motion.div>

                <p
                  className={`mt-6 border-t pt-3.5 text-xs tracking-wide ${
                    isDark
                      ? 'border-wisteria/30 text-lilac/80'
                      : 'border-wisteria/60 text-ink-soft'
                  }`}
                >
                  {activeSlide.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom carousel controls: progress indicators + prev/pause/next */}
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-wisteria/35 pt-4 lg:max-w-[440px]">
            <div className="flex items-center gap-2.5" role="group" aria-label="Slide selection">
              {HERO_SLIDES.map((slide, idx) => {
                const selected = idx === activeIndex
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${slide.eyebrow}`}
                    aria-current={selected ? 'true' : undefined}
                    className="group cursor-pointer py-2 focus-visible:outline-offset-4"
                  >
                    <span
                      className={`relative block h-[2px] w-10 overflow-hidden transition-colors sm:w-12 ${
                        isDark ? 'bg-lilac/30' : 'bg-wisteria/50'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          key={`${activeIndex}-${autoplayDisabled}`}
                          initial={
                            autoplayDisabled || shouldReduceMotion
                              ? { scaleX: 1 }
                              : { scaleX: 0 }
                          }
                          animate={{ scaleX: 1 }}
                          transition={
                            autoplayDisabled || shouldReduceMotion
                              ? { duration: 0 }
                              : { duration: AUTOPLAY_INTERVAL_MS / 1000, ease: 'linear' }
                          }
                          className={`absolute inset-0 origin-left ${
                            isDark ? 'bg-white' : 'bg-plum'
                          }`}
                        />
                      )}
                    </span>
                  </button>
                )
              })}
              <span
                aria-live={autoplayDisabled ? 'polite' : 'off'}
                className={`ml-1 text-[11px] tracking-[0.14em] ${
                  isDark ? 'text-lilac/80' : 'text-ink-soft'
                }`}
              >
                0{activeIndex + 1} / 0{totalSlides}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border transition-colors ${
                  isDark
                    ? 'border-wisteria/40 text-mist hover:border-white hover:bg-white/10'
                    : 'border-wisteria/70 bg-mist/70 text-ink hover:border-plum hover:text-plum'
                }`}
              >
                <ChevronLeft size={15} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setIsManuallyPaused((prev) => !prev)}
                aria-label={isManuallyPaused ? 'Resume slide autoplay' : 'Pause slide autoplay'}
                aria-pressed={isManuallyPaused}
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border transition-colors ${
                  isDark
                    ? 'border-wisteria/40 text-mist hover:border-white hover:bg-white/10'
                    : 'border-wisteria/70 bg-mist/70 text-ink hover:border-plum hover:text-plum'
                }`}
              >
                {isManuallyPaused ? (
                  <Play size={13} aria-hidden="true" />
                ) : (
                  <Pause size={13} aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border transition-colors ${
                  isDark
                    ? 'border-wisteria/40 text-mist hover:border-white hover:bg-white/10'
                    : 'border-wisteria/70 bg-mist/70 text-ink hover:border-plum hover:text-plum'
                }`}
              >
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
