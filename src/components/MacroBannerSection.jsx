import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import macroBanner from '../assets/macro-banner.jpg'

export function MacroBannerSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  })

  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const textScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 1.05])

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24 bg-[#071A12] overflow-x-clip"
    >
      <div className="pointer-events-none absolute inset-0 dot-grid-dark opacity-18 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_84%)]" />
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10">
        <div className="specular-dark-border relative h-[340px] sm:h-[420px] md:h-[520px] rounded-[34px] md:rounded-[44px] overflow-hidden bg-[#0D4F2B] shadow-[0_36px_100px_rgba(0,0,0,0.45)]">
          <motion.img
            style={{ y: imgY, scale: 1.12 }}
            src={macroBanner}
            alt="Translucent emerald green glass leaves and warm metallic gold light ribbons"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(7,26,18,0.22)_0%,rgba(7,26,18,0.58)_100%)]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0D4F2B]/55 via-transparent to-[#DFB64E]/22" />

          <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6 text-center select-none">
            <motion.h2
              style={{ scale: textScale }}
              className="text-[clamp(2.8rem,10.5vw,9.8rem)] font-bold uppercase tracking-[-0.03em] leading-none text-white/40 whitespace-nowrap"
            >
              The Life Tree
            </motion.h2>
            <p className="mt-4 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.28em] text-[#DFB64E]/95">
              Complete Healthcare Services Under One Roof
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
