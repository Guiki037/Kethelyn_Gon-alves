// Figuras de traço fino que representam cada tema (decorativas: aria-hidden).
// Cada uma é desenhada pelo scroll (stroke-dashoffset) quando o card entra na tela.
const figures = {
  // Pensamentos que se embaraçam e, no fim, encontram uma saída
  ansiedade: (
    <>
      <path d="M22 70c8-30 40-34 44-12 4 20-30 26-26 4 4-24 46-28 52-4 5 20-22 30-30 14-7-14 14-30 34-20 14 7 14 24 4 34" />
      <path d="M100 86c4 6 6 12 6 18" />
      <circle cx="106" cy="108" r="2" className="fill" />
    </>
  ),
  // Um rosto que se reconhece no espelho
  autoestima: (
    <>
      <ellipse cx="60" cy="58" rx="30" ry="40" />
      <path d="M60 98v14M46 112h28" />
      <path d="M44 56c4-4 10-4 14 0M62 56c4-4 10-4 14 0" />
      <path d="M50 72c6 6 14 6 20 0" />
      <path d="M38 30c6-8 14-12 22-12" className="soft" />
    </>
  ),
  // Dois círculos que se encontram
  relacionamentos: (
    <>
      <circle cx="46" cy="60" r="28" />
      <circle cx="74" cy="60" r="28" />
      <path d="M60 36c8 7 8 41 0 48-8-7-8-41 0-48Z" className="fill soft-fill" />
    </>
  ),
  // Folha que se desprende e cai devagar
  luto: (
    <>
      <path d="M20 26c26 6 50 6 80 0" />
      <path d="M58 30c0 6 2 10 6 14" className="soft" />
      <path d="M70 58c-14 4-22 18-16 30 14-2 24-14 22-28-2-1-4-2-6-2Z" />
      <path d="M56 86 70 64" />
      <path d="M30 104c10-4 20 4 30 0s20-4 30 0" className="soft" />
    </>
  ),
  // Peso acumulado e espaço para respirar
  estresse: (
    <>
      <rect x="30" y="80" width="60" height="16" rx="8" />
      <rect x="36" y="62" width="48" height="14" rx="7" />
      <rect x="42" y="46" width="36" height="12" rx="6" />
      <path d="M60 38V18M52 26l8-8 8 8" className="soft" />
    </>
  ),
  // Caminho que muda de direção
  transicoes: (
    <>
      <path d="M16 96c20 0 26-18 38-34s24-28 50-28" />
      <path d="M94 24l10 10-10 10" />
      <circle cx="16" cy="96" r="4" />
      <path d="M20 70c6 2 10 6 12 12" className="soft" />
    </>
  ),
  // Broto crescendo
  adolescencia: (
    <>
      <path d="M60 104V54" />
      <path d="M60 70c-4-14-18-20-30-16 2 14 16 20 30 16Z" />
      <path d="M60 58c4-16 20-24 34-18-2 16-18 22-34 18Z" />
      <path d="M36 104h48" className="soft" />
    </>
  ),
  // Onda intensa que vai se acalmando
  regulacao: (
    <>
      <path d="M12 60c6-28 12-28 18 0s12 28 18 0 10-18 14 0 8 12 12 0 6-8 10 0 6 4 10 0 6-2 12 0" />
      <path d="M12 92h96" className="soft" />
    </>
  ),
  // Brasileiros no exterior: dois pontos ligados por um arco
  oceano: (
    <>
      <circle cx="24" cy="86" r="5" />
      <circle cx="98" cy="40" r="5" />
      <path d="M28 82C36 40 70 24 94 40" strokeDasharray="3 5" />
      <path d="M16 104c12-4 22 4 34 0s22-4 34 0 16 2 22 0" className="soft" />
    </>
  ),
};

export default function TopicFigure({ name, className = '' }) {
  return (
    <svg
      className={`figure ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {figures[name]}
    </svg>
  );
}
