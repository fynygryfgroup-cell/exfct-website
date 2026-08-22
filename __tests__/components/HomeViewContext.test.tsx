import React from 'react'
import { render, screen } from '@testing-library/react'
import { HomeViewProvider, useHomeView } from '@/components/HomeViewContext'
import { VISIT_COOKIE } from '@/lib/visit'

// First visit gets the narrative — intro, then the split slider. Every visit
// after that lands on the executive grid, unless /?deck asks for the opener.

function Probe() {
  const { view, returning } = useHomeView()
  return (
    <p>
      {view}:{String(returning)}
    </p>
  )
}

const renderProvider = () =>
  render(
    <HomeViewProvider>
      <Probe />
    </HomeViewProvider>,
  )

function setSearch(search: string) {
  window.history.replaceState({}, '', `/${search}`)
}

describe('HomeViewProvider first-visit gating', () => {
  beforeEach(() => {
    document.cookie = `${VISIT_COOKIE}=; path=/; max-age=0`
    window.localStorage.clear()
    setSearch('')
  })

  it('opens on the deck for a first-time visitor and marks the visit', () => {
    renderProvider()
    expect(screen.getByText('deck:false')).toBeInTheDocument()
    expect(document.cookie).toContain(`${VISIT_COOKIE}=1`)
    expect(window.localStorage.getItem(VISIT_COOKIE)).toBe('1')
  })

  it('lands a returning visitor straight on the executive grid', () => {
    document.cookie = `${VISIT_COOKIE}=1; path=/`
    renderProvider()
    expect(screen.getByText('executive:true')).toBeInTheDocument()
  })

  it('treats a localStorage marker as a prior visit when cookies are gone', () => {
    window.localStorage.setItem(VISIT_COOKIE, '1')
    renderProvider()
    expect(screen.getByText('executive:true')).toBeInTheDocument()
  })

  it('lets /?deck force the opener for a returning visitor', () => {
    document.cookie = `${VISIT_COOKIE}=1; path=/`
    setSearch('?deck')
    renderProvider()
    // Still flagged as returning, so the intro stays short — but the deck plays.
    expect(screen.getByText('deck:true')).toBeInTheDocument()
  })
})
