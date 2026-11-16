import type { ReactNode } from "react";

/** Ícones de traço simples (24×24), desenhados para a Automatize. */
const P: Record<string, ReactNode> = {
  saude: <><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" /><path d="M12 9v5M9.5 11.5h5" /></>,
  beleza: <><circle cx="6.5" cy="7" r="2.5" /><circle cx="6.5" cy="17" r="2.5" /><path d="M8.6 8.4L20 17M8.6 15.6L20 7" /></>,
  restauracao: <><path d="M6 3v7a2 2 0 002 2v9M10 3v7a2 2 0 01-2 2M8 3v6" /><path d="M17 21V3c-2 1-3 4-3 7h3" /></>,
  ensino: <><path d="M2.5 9L12 4.5 21.5 9 12 13.5z" /><path d="M6.5 11v4.5c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2V11M21.5 9v5" /></>,
  oficinas: <><path d="M14.5 6.5a4 4 0 00-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 005.3-5.3l-2.5 2.5-2.5-.5-.5-2.5z" /></>,
  comercio: <><path d="M5 8h14l-1 12H6z" /><path d="M9 8V6.5a3 3 0 016 0V8" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9.5h8M8 12.5h5" /></>,
  sparkle: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M9 14.5l2 2 4-4" /></>,
  bell: <><path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 004 0" /></>,
  refresh: <><path d="M20 11a8 8 0 00-14.5-4.5L4 8M4 13a8 8 0 0014.5 4.5L20 16" /><path d="M4 4v4h4M20 20v-4h-4" /></>,
  team: <><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19a5.5 5.5 0 0111 0" /><circle cx="17" cy="9.5" r="2.3" /><path d="M16 14.2a4.5 4.5 0 015 4.3" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="M8 12.2l2.7 2.7L16 9.6" /></>,
  imobiliaria: <><path d="M3.5 11L12 4l8.5 7" /><path d="M6 10v10h12V10" /><path d="M10 20v-5h4v5" /></>,
  hotel: <><path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 00-3-3h-7v6" /><circle cx="7" cy="11" r="1.8" /></>,
  ginasio: <><path d="M6.5 8v8M17.5 8v8M3.5 10v4M20.5 10v4M6.5 12h11" /></>,
  advogados: <><path d="M12 4v16M7 20h10M5 7h14" /><path d="M5 7l-2.5 6a2.8 2.8 0 005 0zM19 7l-2.5 6a2.8 2.8 0 005 0z" /></>,
  igreja: <><path d="M12 3v4M10 5h4" /><path d="M12 7l-6 4v9h12v-9z" /><path d="M10 20v-4a2 2 0 014 0v4" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
};

export function Icon({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {P[name]}
    </svg>
  );
}
