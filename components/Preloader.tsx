"use client"
import { useEffect, useRef, useState } from 'react'

const LOGO_MS = 1500
const HOLD_MS = 400
const EXIT_MS = 900

interface Props { onComplete?: () => void }

export default function Preloader({ onComplete }: Props) {
  const [out, setOut] = useState(false)
  const cb = useRef(onComplete)
  useEffect(() => { cb.current = onComplete }, [onComplete])

  useEffect(() => {
    document.body.classList.add('rft-hero-intro')
    const ids: ReturnType<typeof setTimeout>[] = []
    ids.push(setTimeout(() => {
      setOut(true)
      document.body.classList.remove('rft-hero-intro')
      setTimeout(() => cb.current?.(), EXIT_MS)
    }, LOGO_MS + HOLD_MS))
    return () => {
      ids.forEach(clearTimeout)
      document.body.classList.remove('rft-hero-intro')
    }
  }, [])

  return (
    <div
      className="rft-preloader"
      style={{
        transform: out ? 'translateY(-100%)' : 'translateY(0)',
        transition: out ? `transform ${EXIT_MS}ms cubic-bezier(0.77,0,0.175,1)` : 'none',
      }}
    >
      <div className="rft-preloader-track">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/slides/RFT-wordmark-white.svg"
          alt="RTFCT"
          className="rft-preloader-logo"
        />
      </div>

      <style dangerouslySetInnerHTML={{ __html: PRELOADER_CSS }} />
    </div>
  )
}

const PRELOADER_CSS = `
.rft-preloader{position:fixed;inset:0;z-index:200;background:#050505;display:flex;align-items:center;justify-content:center;overflow:hidden;}
.rft-preloader-track{position:absolute;top:50%;left:0;width:100%;height:1px;transform:translateY(-50%);}
.rft-preloader-logo{position:absolute;top:50%;left:-20%;width:62px;height:auto;transform:translateY(-50%);animation:rftcLogoPass ${LOGO_MS}ms cubic-bezier(0.77,0,0.175,1) forwards;}
@keyframes rftcLogoPass{0%{left:-20%;}100%{left:120%;}}
@media (min-width:1024px){.rft-preloader-logo{width:78px;}}
`
