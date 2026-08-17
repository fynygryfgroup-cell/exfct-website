"use client"
import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'

export type HomeView = 'deck' | 'executive'

const LAST_SLIDE = 10
const VISITED_KEY = 'rtfct-visited'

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
  // First visit lands on DECK; every subsequent visit lands on EXECUTIVE.
  // The default stays 'deck' for SSR; localStorage is consulted after mount.
  const [view, setView] = useState<HomeView>('deck')
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    try {
      if (window.localStorage.getItem(VISITED_KEY)) {
        setView('executive')
      } else {
        window.localStorage.setItem(VISITED_KEY, '1')
      }
    } catch {
      // localStorage unavailable (private mode): keep the deck default.
    }
  }, [])

  const goToSlide = useCallback((i: number) => {
    setActiveSlide((prev) => {
      const next = Math.max(0, Math.min(i, LAST_SLIDE))
      if (next === prev) return prev
      return next
    })
  }, [])

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev < LAST_SLIDE ? prev + 1 : prev))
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
