import type { ReactNode } from "react";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const ICONS: Record<string, ReactNode> = {
  whatsapp: <g {...S}><path d="M4 5h16v11H9l-5 4V5z" /><path d="M8 9.5h8M8 12.5h5" /></g>,
  "agentes-de-voz": <g {...S}><path d="M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3zM5 11a7 7 0 0014 0M12 18v3" /></g>,
  "assistente-pessoal": <g {...S}><circle cx="12" cy="12" r="8" /><path d="M8.5 13.5c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2M9 9.5h.01M15 9.5h.01" /></g>,
  "sites-profissionais": <g {...S}><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></g>,
  "aplicacoes-web": <g {...S}><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="8" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /><path d="M13 17h8" /></g>,
  "api-de-voz": <g {...S}><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" /></g>,
};

export function ServiceIcon({ slug, size = 26 }: { slug: string; size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">{ICONS[slug]}</svg>;
}

const SOCIAL: Record<string, ReactNode> = {
  instagram: <g {...S}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.2 6.8h.01" /></g>,
  facebook: <g {...S}><path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5A.5.5 0 0114 8z" /></g>,
  linkedin: <g {...S}><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5V16M8 8v.01M12 16v-5.5M12 13a2.5 2.5 0 015 0v3" /></g>,
  tiktok: <g {...S}><path d="M14 4v10.5a3.5 3.5 0 11-3.5-3.5M14 4c.4 2.2 1.9 3.6 4.5 3.8" /></g>,
  whatsapp: <g {...S}><path d="M12 3a9 9 0 00-7.7 13.6L3 21l4.5-1.2A9 9 0 1012 3z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.3-2.4-2.4l.8-1-1-2z" /></g>,
};

export function SocialIcon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">{SOCIAL[name]}</svg>;
}
