"use client"
import WaveTimeline from '@/components/WaveTimeline'

export default function RoadmapPage() {
  return (
    <main className="bg-[#0f1f2a] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#355663] text-sm font-light tracking-widest uppercase mb-6">
            ROADMAP
          </p>
          <h1 className="text-5xl lg:text-7xl font-light mb-6 leading-tight">
            The Enforcement Calendar.
          </h1>
          <p className="text-xl lg:text-2xl text-white/70 mb-12 max-w-3xl mx-auto">
            These are not projections. These are statutory dates. Every organization deploying AI in these jurisdictions will face one or more of these waves.
          </p>
        </div>
      </section>

      {/* SECTION 2: REGULATORY WAVE TIMELINE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-light tracking-widest uppercase mb-4 text-center">
            REGULATORY WAVES
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            The Compliance Storm Timeline.
          </h2>
          <p className="text-[#f5f0e8]/60 mb-8 max-w-3xl mx-auto text-center">
            Four waves of regulatory enforcement between August 2026 and August 2028.
          </p>
          <p className="text-[#f5f0e8]/60 mb-16 max-w-3xl mx-auto text-center text-sm leading-relaxed">
            While competitors recalibrate their &ldquo;high-risk readiness&rdquo; messaging after the 16-month delay, August 2, 2026 remains immovable: Transparency and Disclosure (Article 50). The organizations that started their 1,095-day anchor on August 2nd do not scramble in December 2027. They testify.
          </p>
          
          <div className="max-w-4xl mx-auto">
            <WaveTimeline />
          </div>
        </div>
      </section>

      {/* SECTION 3: RTFCT COVERAGE POSTURE */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-light tracking-widest uppercase mb-4 text-center">
            RTFCT COVERAGE POSTURE
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            Coverage Against Each Wave.
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="p-4 text-[#e6ce7e] text-xs font-medium tracking-wider uppercase bg-[#0f1f2a]">REGULATORY WAVE</th>
                  <th className="p-4 text-[#e6ce7e] text-xs font-medium tracking-wider uppercase bg-[#0f1f2a]">RTFCT COVERAGE</th>
                  <th className="p-4 text-[#e6ce7e] text-xs font-medium tracking-wider uppercase bg-[#0f1f2a]">STATUS</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">EU AI Act - Transparency (Aug 2026)</td>
                  <td className="p-4 text-white">VLT + Interceptor Core</td>
                  <td className="p-4 text-[#e6ce7e] font-medium">Available Now</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">US ADMT - Colorado/California (Jan 2027)</td>
                  <td className="p-4 text-white">Interceptor Core</td>
                  <td className="p-4 text-[#e6ce7e] font-medium">Available Now</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">EU AI Act - High Risk (Dec 2027)</td>
                  <td className="p-4 text-white">Interceptor EU</td>
                  <td className="p-4 text-[#e6ce7e] font-medium">Early Access Q4 2026</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">EU AI Act - Safety Critical (Aug 2028)</td>
                  <td className="p-4 text-white">Interceptor EU (full)</td>
                  <td className="p-4 text-white/60">On Roadmap</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">HIPAA AI Enforcement</td>
                  <td className="p-4 text-white">Interceptor HIPAA</td>
                  <td className="p-4 text-white/60">Coming Soon</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">SEC/FINRA AI Compliance</td>
                  <td className="p-4 text-white">Interceptor Finance</td>
                  <td className="p-4 text-white/60">Coming Soon</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="p-4 text-white/80">ABA AI Rules - Legal</td>
                  <td className="p-4 text-white">Interceptor Legal</td>
                  <td className="p-4 text-white/60">Coming Soon</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 4: BUILD PRINCIPLES */}
      <section className="py-20 px-8 lg:px-20 bg-[#0f1f2a]">
        <div className="max-w-6xl mx-auto">
          <p className="text-[#355663] text-sm font-light tracking-widest uppercase mb-4 text-center">
            BUILD PRINCIPLES
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-12 text-center leading-tight">
            How We Build.
          </h2>
          <p className="text-[#f5f0e8]/60 mb-16 max-w-3xl mx-auto text-center">
            These principles guide every decision about what we build and when we ship it.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                num: '01',
                title: 'DATE-DRIVEN, NOT FEATURE-DRIVEN',
                desc: 'Milestones are tied to regulatory enforcement dates, not internal targets. We ship when you need it, not when we want to.'
              },
              {
                num: '02',
                title: 'STRUCTURAL FIRST',
                desc: 'Every feature must provide structural compliance, not just aspirational governance. If it cannot be enforced at inference time, we do not build it.'
              },
              {
                num: '03',
                title: 'COURT-READY BY DEFAULT',
                desc: 'Every artifact, every log, every record is generated with the assumption that it will be used in litigation. No exceptions.'
              },
              {
                num: '04',
                title: 'BACKWARDS COMPATIBLE',
                desc: 'Existing customers automatically inherit new compliance coverage. No migration required. No disruption to your evidentiary chain.'
              }
            ].map((item, i) => (
              <div key={i} className="border border-[#355663] p-6 text-center">
                <p className="text-[#e6ce7e] text-2xl font-bold mb-4">{item.num}</p>
                <p className="text-[#e6ce7e] text-sm font-medium tracking-wider uppercase mb-3">{item.title}</p>
                <p className="text-sm text-[#f5f0e8]/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CLOSING CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-[#e6ce7e] mb-12" />
          <p className="text-[#355663] text-sm font-light tracking-widest uppercase mb-4">
            WAVE 1 APPROACHES
          </p>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Wave 1 enforcement begins August 2, 2026. Book now.
          </h2>
          <a 
            href="/pricing"
            className="inline-block px-10 py-4 bg-[#e6ce7e] text-[#0f1f2a] hover:bg-[#e6ce7e]/90 transition-colors duration-300 text-sm tracking-wider uppercase font-medium"
          >
            BEGIN ONBOARDING
            <span className="ml-2">&rarr;</span>
          </a>
        </div>
      </section>
    </main>
  )
}
