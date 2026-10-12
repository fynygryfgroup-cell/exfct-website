export const OMNIBUS_URL = 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng';

export default function OmnibusSource({ className = '' }: { className?: string }) {
  return (
    <a
      href={OMNIBUS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`block mt-2 text-[0.7rem] tracking-[0.12em] uppercase text-[#C9A227] hover:underline font-['Montserrat',sans-serif] ${className}`}
    >
      Deferred by Regulation (EU) 2026/1744 — EUR-Lex
    </a>
  );
}

export function isOmnibusDate(date: string): boolean {
  return /DEC(EMBER)?\.?\s*(2,?\s*)?2027/i.test(date);
}
