"use client"

import { useState, useEffect, useCallback, useRef } from 'react'
import { slides } from '../lib/slides'

export default function SplitSlider() {
  const [current, setCurrent] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [direction, setDirection] = useState(0)
  const isLockedRef = useRef(false)

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()
    if (isLockedRef.current) return
    isLockedRef.current = true
    const nextDirection = e.deltaY > 0 ? 1 : -1
    setDirection(nextDirection)
    setIsTransitioning(true)
    setCurrent(prev => Math.min(Math.max(prev + nextDirection, 0), slides.length - 1))
    setTimeout(() => {
      setIsTransitioning(false)
      isLockedRef.current = false
    }, 900)
  }, [])

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIsTransitioning(true)
      setDirection(-1)
      setCurrent(prev => Math.max(prev - 1, 0))
      setTimeout(() => setIsTransitioning(false), 600)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIsTransitioning(true)
      setDirection(1)
      setCurrent(prev => Math.min(prev + 1, slides.length - 1))
      setTimeout(() => setIsTransitioning(false), 600)
    }
  }, [])

  useEffect(() => {
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleWheel, handleKeyDown])

  const slide = slides[current]

  const renderSlide4 = () => (
    <div className="w-full h-full flex bg-void">
      <div className="flex-1 p-4 border-r border-gold">
        <div className="bg-institutional p-2 mb-4">
          <h3 className="text-gold text-[11px] tracking-[0.2em] uppercase">NOW</h3>
        </div>
        <div className="space-y-2 text-white">
          <p>Interceptor Core</p>
        </div>
      </div>
      <div className="flex-1 p-4 border-r border-gold">
        <div className="bg-institutional p-2 mb-4">
          <h3 className="text-gold text-[11px] tracking-[0.2em] uppercase">NEAR</h3>
        </div>
        <div className="space-y-2 text-white">
          <p>Interceptor Legal</p>
          <p>Interceptor HIPAA</p>
          <p>Interceptor Financial</p>
          <p>Interceptor HR</p>
        </div>
      </div>
      <div className="flex-1 p-4">
        <div className="bg-institutional p-2 mb-4">
          <h3 className="text-gold text-[11px] tracking-[0.2em] uppercase">HORIZON</h3>
        </div>
        <div className="space-y-2 text-white">
          <p>Interceptor Federal</p>
          <p>Interceptor EU</p>
        </div>
      </div>
    </div>
  )

  const renderSlide5 = () => (
    <div className="w-full h-full p-8 bg-void">
      <table className="w-full">
        <tbody>
          {[
            { name: 'Legal', scope: 'Law firm compliance', status: 'COMING SOON' },
            { name: 'HIPAA', scope: 'Healthcare regulatory', status: 'COMING SOON' },
            { name: 'Financial', scope: 'Banking and finance', status: 'COMING SOON' },
            { name: 'HR', scope: 'Human resources', status: 'COMING SOON' },
            { name: 'Federal', scope: 'US federal requirements', status: 'COMING SOON' },
          ].map((v, i) => (
            <tr key={i} className="border-b border-white/10">
              <td className="py-4 pr-8 text-gold">{v.name}</td>
              <td className="py-4 pr-8 text-white/70">{v.scope}</td>
              <td className="py-4">
                <span className={`px-3 py-1 text-[11px] tracking-[0.2em] uppercase ${
                  v.status === 'LAUNCHING JULY 2026'
                    ? 'bg-institutional text-white'
                    : 'border border-institutional text-institutional'
                }`}>
                  {v.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  const renderRightPanel = () => {
    if (slide.panel.type === 'inline') {
      if (slide.id === 4) return renderSlide4()
      if (slide.id === 5) return renderSlide5()
    }
    return (
      <div className="w-full h-full bg-institutional/10 relative">
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-institutional/80">
          <p className="text-gold text-[11px] tracking-[0.2em] uppercase">
            {slide.panel.asset}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div className="absolute left-0 top-0 w-[45%] h-full flex items-center">
        <div className={`transition-all duration-[600ms] ease-in-out ${
          isTransitioning ? (direction > 0 ? 'opacity-0 -translate-y-4' : 'opacity-0 translate-y-4') : 'opacity-100 translate-y-0'
        }`}>
          <div className="px-12 w-full">
            <p className="text-[11px] tracking-[0.2em] text-gold uppercase mb-6">
              {slide.label}
            </p>
            <h1 className="text-4xl font-normal mb-6 leading-tight">
              {slide.headline}
            </h1>
            <p className="text-white/70 leading-relaxed mb-8">
              {slide.body}
            </p>
            <a
              href={slide.cta.href}
              className="inline-block bg-gold text-void px-8 py-4 text-[11px] tracking-[0.2em] uppercase transition-colors duration-[600ms] ease-in-out hover:bg-institutional hover:text-white"
            >
              {slide.cta.text}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute left-[45%] top-0 w-[55%] h-full">
        {renderRightPanel()}
      </div>

      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col space-y-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsTransitioning(true)
              setDirection(index > current ? 1 : -1)
              setCurrent(index)
              setTimeout(() => setIsTransitioning(false), 600)
            }}
            className={`w-2 h-2 rounded-full transition-all duration-[600ms] ease-in-out ${
              index === current
                ? 'bg-gold'
                : 'border border-gold/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-4 left-4 text-[11px] tracking-[0.2em] text-gold uppercase">
        0{current + 1}/08
      </div>

      <div className="absolute bottom-4 right-4 flex flex-col space-y-2">
        <button
          onClick={() => {
            if (current > 0) {
              setIsTransitioning(true)
              setDirection(-1)
              setCurrent(prev => prev - 1)
              setTimeout(() => setIsTransitioning(false), 600)
            }
          }}
          className="text-gold hover:text-white transition-colors duration-[600ms] ease-in-out"
          aria-label="Previous slide"
        >
          ↑
        </button>
        <button
          onClick={() => {
            if (current < slides.length - 1) {
              setIsTransitioning(true)
              setDirection(1)
              setCurrent(prev => prev + 1)
              setTimeout(() => setIsTransitioning(false), 600)
            }
          }}
          className="text-gold hover:text-white transition-colors duration-[600ms] ease-in-out"
          aria-label="Next slide"
        >
          ↓
        </button>
      </div>
    </div>
  )
}
