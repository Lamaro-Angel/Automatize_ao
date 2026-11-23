import type { Lang } from "./index";
import { PT_LABELS, type CountdownLabels } from "../components/Countdown";

/** Página do Imagine (workshops e formações). Por agora sem detalhes:
 *  imagem de fundo, "Saber mais", "Quero participar" e contagem até 05.02.2027. */
export interface ImagineText {
  title: string;
  more: string;
  join: string;
  ask: string;
  waMessage: string;
  timer: CountdownLabels;
}

export const imagine: Record<Lang, ImagineText> = {
  pt: {
    title: "Imagine",
    more: "Saber mais",
    join: "Quero participar",
    ask: "O que é o Imagine?",
    waMessage: "Olá! Quero participar no Imagine, os workshops e formações da Automatize.",
    timer: PT_LABELS,
  },
  en: {
    title: "Imagine",
    more: "Learn more",
    join: "I want to join",
    ask: "What is Imagine?",
    waMessage: "Hello! I'd like to join Imagine, Automatize's workshops and training.",
    timer: { d: "days", h: "hours", m: "min", s: "sec", aria: (r) => `${r.d} days, ${r.h} hours, ${r.m} minutes and ${r.s} seconds left` },
  },
  fr: {
    title: "Imagine",
    more: "En savoir plus",
    join: "Je veux participer",
    ask: "Qu'est-ce que Imagine ?",
    waMessage: "Bonjour ! Je voudrais participer à Imagine, les ateliers et formations d'Automatize.",
    timer: { d: "jours", h: "heures", m: "min", s: "sec", aria: (r) => `Il reste ${r.d} jours, ${r.h} heures, ${r.m} minutes et ${r.s} secondes` },
  },
};
