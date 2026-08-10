"use client"
import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

export type HomeView = 'deck' | 'executive'

interface HomeViewContextValue {
  view: HomeView
  setView: (v: HomeView) => void
  activeSlide: number
  goToSlide: (i: number) => void
  nextSlide: () => void
  prevSlide: () => void
}

const HomeViewContext = createContext<HomeViewContextValue | null>(null)

export function useHomeView() {
  const ctx = useContext(HomeViewContext)
  if (!ctx) throw new Error('useHomeView must be used within HomeViewProvider')
  return ctx
}

export function HomeViewProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<HomeView>('executive')
  const [activeSlide, setActiveSlide] = useState(0)

  const goToSlide = useCallback((i: number) => {
    setActiveSlide((prev) => {
      const next = Math.max(0, Math.min(i, 10))
      if (next === prev) return prev
      return next
    })
  }, [])

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev < 10 ? prev + 1 : prev))
  }, [])

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev > 0 ? prev - 1 : prev))
  }, [])

  return (
    <HomeViewContext.Provider value={{ view, setView, activeSlide, goToSlide, nextSlide, prevSlide }}>
      {children}
    </HomeViewContext.Provider>
  )
}
