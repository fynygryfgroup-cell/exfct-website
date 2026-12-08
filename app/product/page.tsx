import ProductHeroSlide from '@/components/ProductHeroSlide'
import ProductSections from '@/components/ProductSections'
import ExfctSimulationReplay from '@/components/ExfctSimulationReplay'

export default function ProductPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO — final split-screen slide, continues from the homepage slider */}
      <ProductHeroSlide />

      {/* Simulation replay: static enforcement scenarios, client-side only */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <ExfctSimulationReplay />
        </div>
      </section>

      {/* Static product surface below the hero */}
      <ProductSections />
    </main>
  )
}
