"use client"
import React from 'react';
import OmnibusSource, { isOmnibusDate } from '@/components/OmnibusSource';

type WaveStatus = 'imminent' | 'upcoming' | 'future';

interface Wave {
  wave: number;
  date: string;
  jurisdiction: 'EU' | 'US';
  title: string;
  subtitle: string;
  product: string;
  status: WaveStatus;
}

const WAVES: Wave[] = [
  {
    wave: 1,
    date: 'AUG 2, 2026',
    jurisdiction: 'EU',
    title: 'EU Transparency',
    subtitle: 'Article 50 — Chatbot identification, AI-generated content disclosure',
    product: 'VLT + Interceptor Core',
    status: 'imminent',
  },
  {
    wave: 2,
    date: 'JAN 1, 2027',
    jurisdiction: 'US',
    title: 'US State AI Laws Coverage',
    subtitle: 'Colorado SB 26-189 (ADMT), effective January 1, 2027, + California CCPA Automated Decision-Making',
    product: 'Interceptor Core',
    status: 'upcoming',
  },
  {
    wave: 3,
    date: 'DEC 2, 2027',
    jurisdiction: 'EU',
    title: 'EU High-Risk Enforcement',
    subtitle: 'AI Act Annex III — Full high-risk operator obligations',
    product: 'Interceptor EU',
    status: 'upcoming',
  },
  {
    wave: 4,
    date: 'AUG 2, 2028',
    jurisdiction: 'EU',
    title: 'EU Safety-Critical',
    subtitle: 'AI Act Annex I — Safety-embedded AI full enforcement',
    product: 'Interceptor EU',
    status: 'future',
  },
];

const STATUS_CONFIG: Record<WaveStatus, { color: string; text: string; bg: string; label: string }> = {
  imminent: { color: '#C9A227', text: '#C9A227', bg: 'rgba(232,93,4,0.12)', label: 'IMMINENT' },
  upcoming: { color: '#C9A227', text: '#C9A227', bg: 'rgba(201,168,76,0.10)', label: 'UPCOMING' },
  future:   { color: '#1A1A1A', text: '#C9A227', bg: 'rgba(107,114,128,0.10)', label: 'HORIZON' },
};

const JX_BADGE: Record<string, { label: string; color: string }> = {
  EU: { label: 'EU', color: '#1A1A1A' },
  US: { label: 'US', color: '#1A1A1A' },
};

export default function WaveTimeline() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: '2.5rem 2rem',
        gap: '0',
        justifyContent: 'space-between',
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: '1fr 1fr',
          gap: '1rem',
          flex: 1,
        }}
      >
        {WAVES.map((w) => {
          const s = STATUS_CONFIG[w.status];
          const j = JX_BADGE[w.jurisdiction];
          return (
            <div
              key={w.wave}
              style={{
                background: s.bg,
                border: `1px solid ${s.color}33`,
                borderRadius: '6px',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '3px',
                  height: '100%',
                  background: s.color,
                  borderRadius: '6px 0 0 6px',
                }}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span
                  style={{
                    fontSize: '0.6rem',
                    fontWeight: 300,
                    letterSpacing: '0.12em',
                    color: s.text,
                  }}
                >
                  WAVE {w.wave}
                </span>
                <span
                  style={{
                    fontSize: '0.55rem',
                    fontWeight: 300,
                    letterSpacing: '0.1em',
                    color: '#fff',
                    background: j.color,
                    padding: '1px 5px',
                    borderRadius: '3px',
                  }}
                >
                  {j.label}
                </span>
                <span
                  style={{
                    fontSize: '0.55rem',
                    fontWeight: 300,
                    letterSpacing: '0.1em',
                    color: s.text,
                    marginLeft: 'auto',
                  }}
                >
                  {s.label}
                </span>
              </div>
              <div
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 300,
                  color: '#FFFFFF',
                  letterSpacing: '0.02em',
                }}
              >
                {w.date}
              </div>
              <div
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 300,
                  color: '#FFFFFF',
                }}
              >
                {w.title}
              </div>
              <div
                style={{
                  fontSize: '0.65rem',
                  color: '#FFFFFF',
                  lineHeight: 1.7,
                  flexGrow: 1,
                }}
              >
                {w.subtitle}
                {isOmnibusDate(w.date) && <OmnibusSource />}
              </div>
              <div
                style={{
                  fontSize: '0.6rem',
                  fontWeight: 300,
                  letterSpacing: '0.08em',
                  color: s.text,
                  borderTop: `1px solid ${s.color}33`,
                  paddingTop: '0.4rem',
                  marginTop: '0.2rem',
                }}
              >
                {w.product}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: '1.25rem',
          padding: '0.75rem 1rem',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '6px',
        }}
      >
        <div
          style={{
            fontSize: '0.6rem',
            fontWeight: 300,
            letterSpacing: '0.14em',
            color: '#FFFFFF',
            marginBottom: '0.5rem',
          }}
        >
          RTFCT FORENSIC COVERAGE
        </div>
        <div
          style={{
            height: '4px',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: '100%',
              background:
                'linear-gradient(to right, #C9A227 0%, #C9A227 33%, #C9A227 66%, #1A1A1A 100%)',
              borderRadius: '2px',
            }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '0.35rem',
          }}
        >
          {WAVES.map((w) => (
            <span
              key={w.wave}
              style={{
                fontSize: '0.55rem',
                color: '#C9A227',
                letterSpacing: '0.06em',
              }}
            >
              {w.date.split(',')[0]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}