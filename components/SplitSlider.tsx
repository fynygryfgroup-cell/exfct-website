'use client';
import { useState, useEffect, useCallback } from 'react';
import { slides } from '@/lib/slides';

export default function SplitSlider() {
  const [current, setCurrent] = useState(0);
  const [locked, setLocked] = useState(false);
  const n = slides.length;

  const navigate = useCallback((next: number) => {
    if (locked) return;
    if (next < 0 || next >= n) return;
    setLocked(true);
    setCurrent(next);
    setTimeout(() => setLocked(false), 950);
  }, [current, locked, n]);

  useEffect(() => {
    let lastTime = 0;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      if (now - lastTime < 1000) return;
      lastTime = now;
      navigate(current + (e.deltaY > 0 ? 1 : -1));
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [navigate, current]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') navigate(current + 1);
      if (e.key === 'ArrowUp') navigate(current - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate, current]);

  const leftY = -(current * 100);
  const rightY = -((n - 1 - current) * 100);

  return (
    <div className="w-screen h-screen overflow-hidden flex relative">

      {/* LEFT STACK */}
      <div className="w-[45%] h-screen overflow-hidden relative">
        <div
          className="absolute inset-x-0 top-0"
          style={{
            transform: `translateY(${leftY}vh)`,
            transition: 'transform 900ms cubic-bezier(0.77, 0, 0.175, 1)',
          }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="h-screen bg-[#090909] flex items-center justify-center px-16">
              <div className="max-w-[420px] w-full">
                <p className="text-[#e6ce7e] text-[11px] tracking-[0.2em] uppercase mb-5">
                  {slide.label}
                </p>
                <h2 className="text-white text-4xl font-light leading-tight mb-6">
                  {slide.headline}
                </h2>
                <p className="text-white/60 text-sm leading-relaxed mb-8">
                  {slide.body}
                </p>
                {slide.cta && (
                  <a
                    href={slide.cta.href || '#'}
                    className="inline-block border border-[#e6ce7e] text-[#e6ce7e] px-8 py-3 text-xs tracking-[0.15em] uppercase hover:bg-[#e6ce7e] hover:text-[#090909] transition-all duration-300"
                  >
                    {slide.cta.text}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT STACK — REVERSED ORDER */}
      <div className="w-[55%] h-screen overflow-hidden relative">
        <div
          className="absolute inset-x-0 top-0"
          style={{
            transform: `translateY(${rightY}vh)`,
            transition: 'transform 900ms cubic-bezier(0.77, 0, 0.175, 1)',
          }}
        >
          {[...slides].reverse().map((slide, i) => {
            const originalIndex = n - 1 - i;
            return (
              <div key={i} className="h-screen">
                {renderRight(slide, originalIndex)}
              </div>
            );
          })}
        </div>
      </div>

      {/* DOT NAV */}
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => navigate(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current ? 'bg-[#e6ce7e] scale-125' : 'bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </nav>

      {/* COUNTER */}
      <div className="fixed bottom-6 left-8 z-50 text-white/40 text-xs font-mono tracking-widest">
        {String(current + 1).padStart(2, '0')}/{String(n).padStart(2, '0')}
      </div>

      {/* ARROWS */}
      <div className="fixed bottom-6 right-10 z-50 flex flex-col gap-2">
        <button onClick={() => navigate(current - 1)} className="text-white/40 hover:text-white text-xs">↑</button>
        <button onClick={() => navigate(current + 1)} className="text-white/40 hover:text-white text-xs">↓</button>
      </div>
    </div>
  );
}

function renderRight(slide: any, index: number) {
  if (index === 3) {
    return (
      <div className="w-full h-full bg-[#090909] flex items-center justify-center p-12 overflow-hidden">
        <div className="w-full grid grid-cols-3 gap-4 max-h-[70vh]">
          {[
            { label: 'Now', items: ['Interceptor Core'] },
            { label: 'Near', items: ['Interceptor Legal', 'Interceptor HIPAA', 'Interceptor Financial', 'Interceptor HR'] },
            { label: 'Horizon', items: ['Interceptor Federal', 'Interceptor EU'] },
          ].map(col => (
            <div key={col.label} className="flex flex-col">
              <div className="bg-[#355663] px-3 py-2 mb-4">
                <span className="text-[#e6ce7e] text-[9px] tracking-[0.2em] uppercase font-medium">{col.label}</span>
              </div>
              <div className="border-l border-white/10 pl-4 space-y-3">
                {col.items.map(item => (
                  <p key={item} className="text-white/80 text-xs leading-relaxed">{item}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (index === 4) {
    return (
      <div className="w-full h-full bg-[#090909] flex items-center justify-center p-12 overflow-hidden">
        <table className="w-full">
          <tbody className="divide-y divide-white/10">
            {[
              ['Legal', 'Law firm compliance'],
              ['HIPAA', 'Healthcare regulatory'],
              ['Financial', 'Banking and finance'],
              ['HR', 'Human resources'],
              ['Federal', 'US federal requirements'],
            ].map(([name, desc]) => (
              <tr key={name}>
                <td className="py-4 text-[#e6ce7e] text-xs font-medium w-24">{name}</td>
                <td className="py-4 text-white/60 text-xs">{desc}</td>
                <td className="py-4 text-right">
                  <span className="border border-white/20 text-white/30 text-[9px] tracking-widest px-2 py-1">COMING SOON</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return <div className="w-full h-full bg-[#0d1f26]" />;
}
