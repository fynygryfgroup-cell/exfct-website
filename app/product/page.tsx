import ProductHeroSlide from '@/components/ProductHeroSlide'
import ProductSections from '@/components/ProductSections'

export default function ProductPage() {
  return (
    <main className="bg-[#050505] text-white font-['Montserrat',sans-serif]">
      {/* SECTION 1: HERO — final split-screen slide, continues from the homepage slider */}
      <ProductHeroSlide />

      {/* The suite, stack switcher, partner track, evolution and CTA strip */}
      <ProductSections />
    </main>
  )
}
