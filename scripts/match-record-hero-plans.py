from pathlib import Path
import os

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT)

plans_path = ROOT / "app" / "plans" / "page.tsx"
src = plans_path.read_text()

old_hero = """      {/* /product/record-matched Hero Section */}
      <div className="max-w-5xl mx-auto text-center pt-6 pb-16 md:pt-10 md:pb-24">
        <p
          style={{
            fontFamily: 'var(--font-just-outline), var(--font-montserrat), sans-serif',
          }}
          className="text-xl md:text-3xl tracking-[0.28em] text-[#c8a04e] uppercase mb-5"
        >
          RECORD
        </p>
        <h1 className="text-3xl md:text-5xl font-thin tracking-[0.16em] text-white uppercase leading-tight">
          SELECT YOUR FOUNDATION
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-sm md:text-base font-light text-white/65 leading-relaxed">
          Choose your baseline metering and evidentiary retention envelope. Every tier can expand into
          real-time Clearance edge enforcement, Tribunal runtime guards, and Forensic discovery.
        </p>

        {/* Double hairline rule matching /product/record */}
        <div className="mt-14 md:mt-20 mx-auto max-w-4xl space-y-1">
          <div className="h-px w-full bg-white/15" />
          <div className="h-px w-full bg-white/10" />
        </div>
      </div>"""

new_hero = """      {/* Full-Canvas /product/record-Matched Landing Hero (Cards Drop In Below the Fold) */}
      <div className="max-w-5xl mx-auto min-h-[calc(100vh-13.5rem)] flex flex-col items-center justify-between text-center pt-16 pb-10 md:pt-24 md:pb-12">
        <div />

        <div className="flex flex-col items-center">
          <p
            style={{
              fontFamily: 'var(--font-just-outline), var(--font-montserrat), sans-serif',
            }}
            className="text-[12px] md:text-[13px] tracking-[0.34em] text-[#c8a04e] uppercase mb-7"
          >
            RECORD
          </p>
          <h1 className="text-3xl md:text-[44px] font-thin tracking-[0.18em] text-white uppercase leading-tight">
            SELECT YOUR FOUNDATION
          </h1>
          <p className="mt-8 mx-auto max-w-2xl text-[11px] md:text-xs font-light tracking-[0.22em] text-white/70 uppercase leading-loose">
            CHOOSE YOUR BASELINE METERING AND EVIDENTIARY RETENTION ENVELOPE
          </p>
        </div>

        {/* Double hairline rule resting cleanly at the bottom of the landing canvas */}
        <div className="w-full max-w-4xl mx-auto pt-12 space-y-1">
          <div className="h-px w-full bg-white/15" />
          <div className="h-px w-full bg-white/10" />
        </div>
      </div>"""

assert old_hero in src, "Expected hero block not found in app/plans/page.tsx"
plans_path.write_text(src.replace(old_hero, new_hero, 1))
print("[OK] Matched /plans hero height, RECORD eyebrow proportions, spacing, and below-the-fold drop-in to /product/record")