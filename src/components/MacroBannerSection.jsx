import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { CheckCircle2, Phone, Play, X } from 'lucide-react'
import { CLINIC_CONTACT, DOCTORS } from '../data/clinicData'

const FALLING_LEAVES = [
  { left: '4%', size: [14, 8], color: '#8fa88a', duration: '12.5s', delay: '0s' },
  { left: '11%', size: [12, 7], color: '#c2a473', duration: '15.2s', delay: '2.4s' },
  { left: '17%', size: [16, 9], color: '#8fa88a', duration: '11.4s', delay: '5.1s' },
  { left: '23%', size: [13, 7], color: '#a3c1af', duration: '14.6s', delay: '1.2s' },
  { left: '30%', size: [15, 8], color: '#c2a473', duration: '16.5s', delay: '3.8s' },
  { left: '36%', size: [11, 6], color: '#8fa88a', duration: '10.8s', delay: '7.4s' },
  { left: '43%', size: [14, 8], color: '#a3c1af', duration: '13.9s', delay: '0.6s' },
  { left: '50%', size: [12, 7], color: '#c2a473', duration: '15.8s', delay: '6.2s' },
  { left: '57%', size: [15, 8], color: '#8fa88a', duration: '12.1s', delay: '4.5s' },
  { left: '63%', size: [13, 7], color: '#a3c1af', duration: '14.1s', delay: '8.3s' },
  { left: '69%', size: [16, 9], color: '#c2a473', duration: '17.2s', delay: '1.9s' },
  { left: '75%', size: [12, 7], color: '#8fa88a', duration: '11.9s', delay: '5.7s' },
  { left: '81%', size: [14, 8], color: '#a3c1af', duration: '13.4s', delay: '3.1s' },
  { left: '87%', size: [13, 7], color: '#c2a473', duration: '16.1s', delay: '9.1s' },
  { left: '92%', size: [15, 8], color: '#8fa88a', duration: '12.8s', delay: '2.7s' },
  { left: '96%', size: [12, 6], color: '#a3c1af', duration: '14.9s', delay: '6.8s' },
  { left: '8%', size: [13, 7], color: '#8fa88a', duration: '13.2s', delay: '10.2s' },
  { left: '72%', size: [14, 8], color: '#8fa88a', duration: '12.4s', delay: '10.9s' }
]

const FLOATING_LEAVES = [
  { x: 118, y: 268, r: -34, s: 1.08, fill: '#A3C1AF', delay: 0.06, sway: true },
  { x: 176, y: 184, r: -48, s: 0.92, fill: '#8BA897', delay: 0.14, sway: false },
  { x: 242, y: 126, r: -24, s: 0.86, fill: '#DFB64E', delay: 0.22, sway: true },
  { x: 192, y: 404, r: 22, s: 1.02, fill: '#A3C1AF', delay: 0.12, sway: false },
  { x: 288, y: 342, r: -14, s: 0.84, fill: '#8BA897', delay: 0.26, sway: true },
  { x: 266, y: 248, r: 18, s: 0.78, fill: '#DFB64E', delay: 0.2, sway: true },
  { x: 1322, y: 268, r: 34, s: 1.08, fill: '#A3C1AF', delay: 0.06, sway: true },
  { x: 1264, y: 184, r: 48, s: 0.92, fill: '#8BA897', delay: 0.14, sway: false },
  { x: 1198, y: 126, r: 24, s: 0.86, fill: '#DFB64E', delay: 0.22, sway: true },
  { x: 1248, y: 404, r: -22, s: 1.02, fill: '#A3C1AF', delay: 0.12, sway: false },
  { x: 1152, y: 342, r: 14, s: 0.84, fill: '#8BA897', delay: 0.26, sway: true },
  { x: 1174, y: 248, r: -18, s: 0.78, fill: '#DFB64E', delay: 0.2, sway: true },
  { x: 540, y: 84, r: 58, s: 0.72, fill: '#A3C1AF', delay: 0.24, sway: true },
  { x: 900, y: 84, r: -58, s: 0.72, fill: '#DFB64E', delay: 0.24, sway: false }
]

function LeafBloom({ leaf, progress }) {
  const start = leaf.delay
  const end = Math.min(start + 0.42, 0.95)
  const scale = useTransform(progress, [start, end], [0.3, leaf.s])
  const opacity = useTransform(progress, [start, end], [0, 0.82])
  const tilt = leaf.r >= 0 ? leaf.r + 14 : leaf.r - 14
  const rotate = useTransform(progress, [start, end], [tilt, leaf.r])

  return (
    <motion.g
      style={{
        translateX: leaf.x,
        translateY: leaf.y,
        scale,
        opacity,
        rotate,
        transformOrigin: '0px 0px'
      }}
    >
      <g className={leaf.sway ? 'animate-breeze-sway' : 'animate-breeze-sway-alt'}>
        <path
          d="M0 0 C -11 -16, -9 -36, 0 -46 C 9 -36, 11 -16, 0 0 Z"
          fill={leaf.fill}
          fillOpacity="0.48"
          stroke={leaf.fill === '#DFB64E' ? '#C99A2E' : '#0D4F2B'}
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />
        <path
          d="M0 -3 L0 -38"
          stroke={leaf.fill === '#DFB64E' ? '#C99A2E' : '#0D4F2B'}
          strokeOpacity="0.32"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
      </g>
    </motion.g>
  )
}

export function MacroBannerSection() {
  const sectionRef = useRef(null)
  const [storyOpen, setStoryOpen] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 88%', 'end 60%']
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001
  })

  const headingY = useTransform(smoothProgress, [0, 0.6], [22, 0])
  const headingOpacity = useTransform(smoothProgress, [0.05, 0.45], [0.25, 1])

  useEffect(() => {
    if (!storyOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setStoryOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [storyOpen])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[70vh] py-24 md:py-32 bg-gradient-to-b from-[#F8FAF9] via-[#FCFDFC] to-[#FFFFFF] overflow-hidden flex items-center justify-center"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(163,193,175,0.16)_0%,rgba(223,182,78,0.08)_46%,transparent_72%)]" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden z-[2]" aria-hidden="true">
        {FALLING_LEAVES.map((leaf, idx) => (
          <i
            key={idx}
            className="falling-leaf"
            style={{
              left: leaf.left,
              width: `${leaf.size[0]}px`,
              height: `${leaf.size[1]}px`,
              backgroundColor: leaf.color,
              animationDuration: leaf.duration,
              animationDelay: leaf.delay
            }}
          />
        ))}
      </div>

      <svg
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full z-[1]"
        aria-hidden="true"
      >
        {FLOATING_LEAVES.map((leaf, idx) => (
          <LeafBloom key={idx} leaf={leaf} progress={smoothProgress} />
        ))}
      </svg>

      <motion.div
        style={{ y: headingY, opacity: headingOpacity }}
        className="relative z-10 max-w-[920px] mx-auto px-6 text-center flex flex-col items-center"
      >
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C99A2E] mb-6">
          Rooted In Trust & Excellence
        </span>

        <h2 className="relative inline-block font-serif-editorial text-[clamp(3.3rem,8.4vw,7.4rem)] font-semibold tracking-[0.04em] leading-[0.95] text-[#0D4F2B] uppercase">
          The Life Tree
          <svg
            viewBox="0 0 36 36"
            fill="none"
            className="animate-breeze-sway hidden sm:block absolute -top-4 -right-9 md:-top-5 md:-right-11 w-7 h-7 md:w-9 md:h-9"
            aria-hidden="true"
          >
            <path
              d="M6 30 C 8 16, 18 7, 30 5 C 28 17, 19 27, 6 30 Z"
              fill="#DFB64E"
              fillOpacity="0.45"
              stroke="#C99A2E"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M7 29 C 14 21, 21 14, 28 7" stroke="#C99A2E" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </h2>

        <div className="mt-6 flex items-center justify-center gap-4 w-full max-w-[660px]">
          <span className="hidden sm:block h-px flex-1 max-w-[90px] bg-gradient-to-r from-transparent to-[#C99A2E]/75" />
          <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.24em] text-[#475569]">
            Complete Healthcare Services Under One Roof
          </p>
          <span className="hidden sm:block h-px flex-1 max-w-[90px] bg-gradient-to-l from-transparent to-[#C99A2E]/75" />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#specialties"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/84 backdrop-blur-md border border-[#0D4F2B]/14 text-[#0D4F2B] text-[13px] font-semibold tracking-[0.02em] shadow-[0_10px_28px_-12px_rgba(13,79,43,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] hover:-translate-y-0.5 hover:border-[#C99A2E]/50 hover:shadow-[0_16px_34px_-12px_rgba(13,79,43,0.24)] transition-all duration-300"
          >
            <span>Explore Our Mission</span>
          </a>

          <button
            type="button"
            onClick={() => setStoryOpen(true)}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/84 backdrop-blur-md border border-[#0D4F2B]/14 text-[#0D4F2B] text-[13px] font-semibold tracking-[0.02em] shadow-[0_10px_28px_-12px_rgba(13,79,43,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] hover:-translate-y-0.5 hover:border-[#C99A2E]/50 hover:shadow-[0_16px_34px_-12px_rgba(13,79,43,0.24)] transition-all duration-300 cursor-pointer"
          >
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#0D4F2B]/10 text-[#0D4F2B]">
              <Play className="w-2.5 h-2.5 fill-current ml-0.5" strokeWidth={1.8} />
            </span>
            <span>Watch Our Story</span>
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {storyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setStoryOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#0D4F2B]/18 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="story-dialog-title"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[540px] rounded-[24px] bg-white/95 backdrop-blur-xl p-7 md:p-9 border border-[#C99A2E]/40 shadow-[0_32px_80px_-20px_rgba(13,79,43,0.2)]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99A2E]">
                  Our Story
                </span>
                <button
                  type="button"
                  onClick={() => setStoryOpen(false)}
                  aria-label="Close our story dialog"
                  className="w-9 h-9 rounded-full bg-[#F8FAF9] border border-slate-900/8 flex items-center justify-center text-[#0D4F2B] hover:bg-[#0D4F2B] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h3
                id="story-dialog-title"
                className="mt-4 font-serif-editorial text-[34px] font-semibold text-[#0D4F2B] leading-tight"
              >
                Four Specialties. One Calm Sanctuary.
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#475569]">
                The Life Tree Clinics unites CardioNova, PediaNova, Ortheon, and PulmoNova alongside in-house ECG, 2D ECHO, TMT, clinical laboratory, and pharmacy services — so families receive coordinated specialist care without traveling across the city.
              </p>
              <ul className="mt-5 flex flex-col gap-2.5">
                {DOCTORS.map((doc) => (
                  <li key={doc.id} className="flex items-center gap-2.5 text-[13.5px] text-[#0D4F2B] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#C99A2E] shrink-0" strokeWidth={2} />
                    <span>{doc.clinic} — {doc.name}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={CLINIC_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0D4F2B] text-white text-[13px] font-semibold"
                >
                  <Phone className="w-3.5 h-3.5 text-[#DFB64E]" strokeWidth={2} />
                  <span>{CLINIC_CONTACT.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setStoryOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-[#F8FAF9] border border-slate-900/10 text-[#475569] text-[13px] font-medium cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
