import { useState } from 'react'
import { CheckCircle2, ExternalLink, Instagram, MapPin, Phone, Send } from 'lucide-react'
import { BlurReveal, SpotlightCard } from './MotionPrimitives'
import { CLINIC_CONTACT, DOCTORS } from '../data/clinicData'

export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    department: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setSubmitted(false)
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) return
    setSubmitted(true)
  }

  return (
    <section id="location" className="relative overflow-x-clip">
      <div className="relative bg-[#071A12] pt-8 md:pt-14 pb-24 md:pb-32 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 dot-grid-dark opacity-22 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_86%)]" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.22)_0%,rgba(223,182,78,0.14)_50%,transparent_75%)] blur-3xl" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="relative flex items-center justify-center py-12 md:py-24">
            <h2 className="text-[clamp(4.4rem,16vw,14.5rem)] font-bold uppercase tracking-[-0.03em] leading-[0.88] text-white/92 text-center select-none w-full">
              Visit Us
            </h2>

            <BlurReveal
              delay={0.1}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="smoked-emerald-card pointer-events-auto relative w-[92%] max-w-[440px] -rotate-[2.2deg] hover:rotate-0 transition-transform duration-500 rounded-[28px] border border-[#DFB64E]/55 shadow-[0_32px_90px_rgba(0,0,0,0.55),0_0_44px_rgba(16,185,129,0.2),0_0_24px_rgba(223,182,78,0.14)] p-6 md:p-8 text-white">
                <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#DFB64E]/90 to-transparent" />

                <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/15">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DFB64E]">
                    The Life Tree Clinics
                  </span>
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-pulse-halo absolute inset-0 rounded-full bg-[#10B981]" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981] shadow-[0_0_10px_#10B981]" />
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-3.5 text-[14px] md:text-[15px]">
                  <a
                    href={CLINIC_CONTACT.phoneHref}
                    className="inline-flex items-center gap-3 font-semibold text-white hover:text-[#DFB64E] transition-colors"
                  >
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#DFB64E]/16 border border-[#DFB64E]/35 text-[#DFB64E] shrink-0">
                      <Phone className="w-3.5 h-3.5" strokeWidth={2} />
                    </span>
                    <span>{CLINIC_CONTACT.phoneDisplay}</span>
                  </a>
                  <a
                    href={CLINIC_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 text-white/92 hover:text-[#DFB64E] transition-colors"
                  >
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#10B981]/16 border border-[#10B981]/35 text-[#86efac] shrink-0">
                      <Instagram className="w-3.5 h-3.5" strokeWidth={2} />
                    </span>
                    <span>{CLINIC_CONTACT.instagram}</span>
                  </a>
                  <div className="flex items-start gap-3 text-white/88 leading-[1.5]">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/10 border border-white/20 text-[#DFB64E] shrink-0 mt-0.5">
                      <MapPin className="w-3.5 h-3.5" strokeWidth={2} />
                    </span>
                    <div>
                      <p>{CLINIC_CONTACT.addressLine1}</p>
                      <p className="text-white/70 text-[13.5px]">{CLINIC_CONTACT.addressLine2}</p>
                    </div>
                  </div>
                </div>
              </div>
            </BlurReveal>
          </div>
        </div>
      </div>

      <div className="relative bg-gradient-to-b from-[#EEF4F0] to-[#F8FAF9] pb-16 md:pb-24 pt-0">
        <div className="relative z-10 max-w-[1120px] mx-auto px-5 md:px-10 -mt-14 md:-mt-16">
          <BlurReveal delay={0.12}>
            <SpotlightCard className="rounded-[34px] p-6 md:p-10 shadow-[0_28px_72px_-16px_rgba(7,26,18,0.16)]">
              <form onSubmit={handleSubmit} className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                  <div>
                    <h3 className="text-[22px] md:text-[26px] font-semibold tracking-[-0.03em] text-[#111111]">
                      Request a Callback
                    </h3>
                    <p className="mt-1 text-[14px] text-[#111111]/60">
                      Share your details and preferred clinic. Our front desk will reach out to confirm your slot.
                    </p>
                  </div>
                  <a
                    href={CLINIC_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#0D4F2B]/14 text-[#0D4F2B] text-[12.5px] font-semibold hover:bg-[#EBF2EE] transition-colors self-start sm:self-auto"
                  >
                    <MapPin className="w-3.5 h-3.5" strokeWidth={2} />
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" strokeWidth={2} />
                  </a>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                  <div className="lg:col-span-9 flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Name"
                        className="w-full rounded-[18px] bg-white/85 px-5 py-4 text-[14.5px] text-[#111111] placeholder:text-[#111111]/42 border border-[#0D4F2B]/10 focus:border-[#0D4F2B]/40 focus:bg-white focus:outline-none transition-all"
                      />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        className="w-full rounded-[18px] bg-white/85 px-5 py-4 text-[14.5px] text-[#111111] placeholder:text-[#111111]/42 border border-[#0D4F2B]/10 focus:border-[#0D4F2B]/40 focus:bg-white focus:outline-none transition-all"
                      />
                      <select
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        aria-label="Department or Doctor"
                        className="w-full rounded-[18px] bg-white/85 px-5 py-4 text-[14.5px] text-[#111111] border border-[#0D4F2B]/10 focus:border-[#0D4F2B]/40 focus:bg-white focus:outline-none transition-all"
                      >
                        <option value="">Department / Doctor</option>
                        {DOCTORS.map((doc) => (
                          <option key={doc.id} value={`${doc.clinic} — ${doc.name}`}>
                            {doc.clinic} — {doc.name}
                          </option>
                        ))}
                        <option value="Diagnostics (ECG / 2D ECHO / TMT / Lab)">
                          Diagnostics (ECG / 2D ECHO / TMT / Lab)
                        </option>
                        <option value="In-House Pharmacy">In-House Pharmacy</option>
                      </select>
                    </div>

                    <textarea
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Message (preferred day, time, or concern)"
                      className="w-full flex-1 rounded-[20px] bg-white/85 px-5 py-4 text-[14.5px] text-[#111111] placeholder:text-[#111111]/42 border border-[#0D4F2B]/10 focus:border-[#0D4F2B]/40 focus:bg-white focus:outline-none transition-all resize-none"
                    />
                  </div>

                  <div className="lg:col-span-3 flex">
                    <button
                      type="submit"
                      className="group w-full min-h-[120px] lg:min-h-full rounded-[24px] brand-gradient text-white p-6 flex flex-col items-center justify-center gap-3 shadow-[0_18px_44px_rgba(13,79,43,0.28)] ring-1 ring-white/20 hover:shadow-[0_24px_56px_rgba(13,79,43,0.38)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                    >
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/15 border border-white/25 group-hover:scale-110 transition-transform duration-300">
                        <Send className="w-5 h-5 text-[#DFB64E]" strokeWidth={1.9} />
                      </span>
                      <span className="text-[16px] font-semibold tracking-[-0.01em]">
                        Call / Send
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-white/78">
                        Instant Inquiry
                      </span>
                    </button>
                  </div>
                </div>

                {submitted && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#EBF2EE] border border-[#0D4F2B]/18 px-5 py-4 text-[14px] text-[#0D4F2B]">
                    <div className="flex items-center gap-2.5 font-medium">
                      <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2} />
                      <span>
                        Thank you, {form.name}. Your callback request for {form.department || 'our team'} is ready — for immediate confirmation please tap call.
                      </span>
                    </div>
                    <a
                      href={CLINIC_CONTACT.phoneHref}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D4F2B] text-white text-[12.5px] font-semibold shrink-0"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#DFB64E]" />
                      <span>{CLINIC_CONTACT.phoneDisplay}</span>
                    </a>
                  </div>
                )}
              </form>
            </SpotlightCard>
          </BlurReveal>
        </div>
      </div>
    </section>
  )
}
