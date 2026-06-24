"use client"
import Preloader from '@/components/Preloader'
import SplitSlider from '@/components/SplitSlider'

export default function Home() {
  return (
    <>
      <Preloader onComplete={() => {}} />
      <SplitSlider />
    </>
  )
}
