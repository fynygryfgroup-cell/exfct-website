"use client"
import React, { useEffect, useRef } from 'react';

interface EnforcementEvent {
  id: number;
  date: string;
  title: string;
  jurisdiction: string;
  description: string;
  status: 'active' | 'imminent' | 'upcoming';
}

const ENFORCEMENT_EVENTS: EnforcementEvent[] = [
  { id: 1, date: 'AUG 2, 2026', title: 'EU AI Act Article 50', jurisdiction: 'EU', description: 'Chatbot identification and AI-generated content disclosure', status: 'imminent' },
  { id: 2, date: 'JAN 1, 2026', title: 'Texas TRAIGA 2.0', jurisdiction: 'US-TX', description: 'Categorical AI bans for government and private sector', status: 'active' },
  { id: 3, date: 'JAN 1, 2026', title: 'California AI Laws', jurisdiction: 'US-CA', description: 'SB 53, AB 2013, SB 942 - Frontier AI transparency and watermarking', status: 'active' },
  { id: 4, date: 'FEB 2026', title: 'Illinois AI Video Interview Act', jurisdiction: 'US-IL', description: 'Employer consent for AI interview analysis', status: 'active' },
  { id: 5, date: 'AUG 2025', title: 'EU AI Act GPAI', jurisdiction: 'EU', description: 'General Purpose AI systemic risk obligations', status: 'active' },
  { id: 6, date: 'JAN 1, 2027', title: 'Colorado SB 26-189', jurisdiction: 'US-CO', description: 'ADMT pre-use notices, adverse-outcome explanations, human review rights', status: 'imminent' },
  { id: 7, date: 'JAN 1, 2027', title: 'California CCPA ADM', jurisdiction: 'US-CA', description: 'Automated decision-making consumer opt-outs and pre-use notices', status: 'imminent' },
  { id: 8, date: 'JAN 1, 2027', title: 'Colorado Chatbot Safety Law', jurisdiction: 'US-CO', description: 'SB 26-1263 - Chatbot transparency and safety requirements', status: 'imminent' },
  { id: 9, date: 'DEC 2, 2027', title: 'EU AI Act Annex III', jurisdiction: 'EU', description: 'Full high-risk AI operator obligations', status: 'upcoming' },
  { id: 10, date: 'AUG 2, 2028', title: 'EU AI Act Annex I', jurisdiction: 'EU', description: 'Safety-embedded AI systems full enforcement', status: 'upcoming' },
  { id: 11, date: '2027', title: 'FedRAMP / EO 14110', jurisdiction: 'US-FED', description: 'Federal AI governance and risk management requirements', status: 'upcoming' },
  { id: 12, date: 'Q1 2027', title: 'SEC / FINRA / DORA', jurisdiction: 'US-EU', description: 'Financial sector AI compliance and operational resilience', status: 'upcoming' },
  { id: 13, date: '2027', title: 'HIPAA AI Requirements', jurisdiction: 'US-FED', description: 'Healthcare AI privacy and security obligations', status: 'upcoming' },
  { id: 14, date: '2027', title: 'State AI Acts', jurisdiction: 'US-STATE', description: 'Multiple state-level AI governance laws coming online', status: 'upcoming' },
];

type StatusType = 'active' | 'imminent' | 'upcoming';

const STATUS_STYLES: Record<StatusType, { borderColor: string; bg: string; accent: string; label: string }> = {
  active: { borderColor: '#355663', bg: 'rgba(53, 86, 99, 0.1)', accent: '#355663', label: 'ACTIVE' },
  imminent: { borderColor: '#e6ce7e', bg: 'rgba(230, 206, 126, 0.08)', accent: '#e6ce7e', label: 'IMMINENT' },
  upcoming: { borderColor: '#355663', bg: 'rgba(107, 114, 128, 0.06)', accent: '#355663', label: 'UPCOMING' },
};

const containerStyle: React.CSSProperties = { height: '100%', display: 'flex', flexDirection: 'column', background: '#0f1f2a', padding: '2rem', gap: '1.5rem' };
const headerStyle: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' };
const headerTitleStyle: React.CSSProperties = { fontFamily: "'Montserrat', sans-serif", fontSize: '0.7rem', fontWeight: 400, letterSpacing: '0.15em', color: '#355663', textTransform: 'uppercase' };
const headerSubtitleStyle: React.CSSProperties = { fontFamily: "'Montserrat', sans-serif", fontSize: '0.65rem', color: '#f5f0e8' };
const scrollContainerStyle: React.CSSProperties = { flex: 1, overflowX: 'auto', overflowY: 'hidden', display: 'flex', gap: '1rem', alignItems: 'center', paddingBottom: '1rem', scrollbarWidth: 'none' };

const getCardStyle = (status: StatusType): React.CSSProperties => {
  const style = STATUS_STYLES[status];
  return { minWidth: '280px', height: '180px', background: style.bg, border: '1px solid ' + style.borderColor, borderRadius: '8px', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', flexShrink: 0, position: 'relative', overflow: 'hidden' };
};
const getIndicatorStyle = (status: StatusType): React.CSSProperties => {
  const style = STATUS_STYLES[status];
  return { position: 'absolute', top: 0, left: 0, width: '3px', height: '100%', background: style.accent };
};
const getDateStyle = (status: StatusType): React.CSSProperties => {
  const style = STATUS_STYLES[status];
  return { fontFamily: "'Montserrat', sans-serif", fontSize: '0.85rem', fontWeight: 700, color: style.accent, letterSpacing: '0.05em' };
};
const titleStyle: React.CSSProperties = { fontFamily: "'Montserrat', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#f5f0e8', letterSpacing: '0.02em' };
const getJurisdictionStyle = (status: StatusType): React.CSSProperties => {
  const style = STATUS_STYLES[status];
  return { display: 'inline-block', fontFamily: "'Montserrat', sans-serif", fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.1em', color: '#0f1f2a', background: style.accent, padding: '2px 6px', borderRadius: '3px', alignSelf: 'flex-start' };
};
const descriptionStyle: React.CSSProperties = { fontFamily: "'Montserrat', sans-serif", fontSize: '0.7rem', fontWeight: 300, color: '#f5f0e8', lineHeight: 1.5, flexGrow: 1 };
const getStatusLabelStyle = (status: StatusType): React.CSSProperties => {
  const style = STATUS_STYLES[status];
  return { fontFamily: "'Montserrat', sans-serif", fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.12em', color: style.accent, textTransform: 'uppercase', borderTop: '1px solid ' + style.borderColor, paddingTop: '0.5rem', marginTop: '0.5rem' };
};
const coverageContainerStyle: React.CSSProperties = { padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)', borderRadius: '6px' };
const coverageTitleStyle: React.CSSProperties = { fontFamily: "'Montserrat', sans-serif", fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.14em', color: '#f5f0e8', marginBottom: '0.75rem', textTransform: 'uppercase' };
const coverageBarContainerStyle: React.CSSProperties = { height: '3px', background: 'rgba(255, 255, 255, 0.06)', borderRadius: '2px', overflow: 'hidden', marginBottom: '0.5rem' };
const coverageBarStyle: React.CSSProperties = { height: '100%', width: '100%', background: 'linear-gradient(to right, #e6ce7e 0%, #e6ce7e 30%, #355663 30%, #355663 100%)', borderRadius: '2px' };
const coverageLabelStyle: React.CSSProperties = { fontFamily: "'Montserrat', sans-serif", fontSize: '0.55rem', color: '#355663', letterSpacing: '0.06em' };

export default function EnforcementTimelinePanel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const scrollInterval = setInterval(() => {
      if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
        container.scrollLeft = 0;
      } else {
        container.scrollLeft += 1;
      }
    }, 50);
    return () => clearInterval(scrollInterval);
  }, []);

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <span style={headerTitleStyle}>ENFORCEMENT TIMELINE</span>
        <span style={headerSubtitleStyle}>14 Jurisdictional Deadlines</span>
      </div>
      <div ref={containerRef} style={scrollContainerStyle}>
        {ENFORCEMENT_EVENTS.map((event) => {
          const style = STATUS_STYLES[event.status];
          return (
            <div key={event.id} style={getCardStyle(event.status)}>
              <div style={getIndicatorStyle(event.status)} />
              <div style={getDateStyle(event.status)}>{event.date}</div>
              <div style={titleStyle}>{event.title}</div>
              <div style={getJurisdictionStyle(event.status)}>{event.jurisdiction}</div>
              <div style={descriptionStyle}>{event.description}</div>
              <div style={getStatusLabelStyle(event.status)}>{style.label}</div>
            </div>
          );
        })}
      </div>
      <div style={coverageContainerStyle}>
        <div style={coverageTitleStyle}>RTFCT FORENSIC COVERAGE</div>
        <div style={coverageBarContainerStyle}>
          <div style={coverageBarStyle} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={coverageLabelStyle}>NOW</span>
          <span style={coverageLabelStyle}>AUG 2, 2026</span>
          <span style={coverageLabelStyle}>JAN 1, 2027</span>
          <span style={coverageLabelStyle}>2028+</span>
        </div>
      </div>
    </div>
  );
}