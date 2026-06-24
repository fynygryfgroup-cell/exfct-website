'use client';
import { useState, useEffect } from 'react';

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setExiting(true), 2200);
    const t2 = setTimeout(() => setVisible(false), 3100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] bg-[#090909] flex items-center justify-center"
      style={{
        transform: exiting ? 'translateY(-100%)' : 'translateY(0)',
        transition: exiting ? 'transform 900ms cubic-bezier(0.77, 0, 0.175, 1)' : 'none',
      }}
    >
      <div className="flex gap-1">
        {['R','T','F','C','T'].map((letter, i) => (
          <span
            key={i}
            className="text-[#e6ce7e] text-7xl font-light tracking-[0.4em]"
            style={{
              opacity: 0,
              animation: `letterIn 0.4s ease forwards`,
              animationDelay: `${i * 130}ms`,
            }}
          >
            {letter}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes letterIn {
          0%   { opacity: 0; transform: translateY(14px); }
          60%  { opacity: 1; transform: translateY(-3px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
