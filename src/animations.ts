import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const INTRO_KEY = "automatize.intro";

function revealPage() {
  document.documentElement.classList.remove("preanim");
}

/** Animações de scroll e de entrada. Só corre no navegador e respeita "reduzir movimento". */
export function initAnimations() {
  const intro = document.getElementById("intro");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    intro?.remove();
    revealPage();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("gsap-on");

  // Scroll suave com inércia
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href") ?? "";
    if (id.length < 2) return;
    const el = document.querySelector<HTMLElement>(id);
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(el, { offset: id === "#topo" ? 0 : -10, duration: 1.3 });
    history.replaceState(null, "", id);
  });

  // Entrada: logótipo e depois o hero
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  const playIntro = intro && !intro.classList.contains("skip");
  if (playIntro) {
    lenis.stop();
    tl.from("#intro .intro-mark", { scale: 0.5, opacity: 0, duration: 0.8 })
      .from("#intro .intro-word", { yPercent: 110, duration: 0.7 }, "-=0.45")
      .from("#intro .intro-tag", { opacity: 0, y: 10, duration: 0.5 }, "-=0.35")
      .to("#intro", { yPercent: -100, duration: 0.9, ease: "expo.inOut", delay: 0.35 })
      .add(() => {
        intro.remove();
        lenis.start();
        try { sessionStorage.setItem(INTRO_KEY, "1"); } catch { /* sem armazenamento */ }
      });
  } else {
    intro?.remove();
  }

  const heroAt = playIntro ? "-=0.55" : 0;
  tl.add(revealPage, heroAt)
    .from(".hero-title .line-in", { yPercent: 115, duration: 1.1, stagger: 0.08 }, "<")
    .from(".hero-fade", { y: 26, opacity: 0, duration: 0.9, stagger: 0.08 }, "<0.25")
    .from(".hero-photo", { clipPath: "inset(100% 0% 0% 0% round 32px)", duration: 1.3 }, "<")
    .from(".phone", { y: 90, rotate: 9, opacity: 0, duration: 1.2 }, "<0.1")
    .from(".float-card", { scale: 0.6, opacity: 0, duration: 0.8, ease: "back.out(1.7)", stagger: 0.15 }, "<0.45");

  const mm = gsap.matchMedia();

  // Parallax no hero (só em ecrãs grandes)
  mm.add("(min-width: 960px)", () => {
    gsap.utils.toArray<HTMLElement>(".hero [data-speed]").forEach((el) => {
      const s = parseFloat(el.dataset.speed ?? "1");
      gsap.to(el, {
        y: () => (1 - s) * 420,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      });
    });
    gsap.to(".hero-copy", {
      y: 120, opacity: 0.2, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
  });

  // Galeria que desliza de lado ao fazer scroll
  const track = document.querySelector<HTMLElement>(".gallery-track");
  if (track) {
    gsap.fromTo(
      track,
      { x: () => window.innerWidth * 0.1 },
      {
        x: () => -(track.scrollWidth - window.innerWidth * 0.9),
        ease: "none",
        scrollTrigger: { trigger: ".gallery", start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true },
      },
    );
    gsap.utils.toArray<HTMLElement>(".gallery-img img").forEach((img) => {
      gsap.fromTo(img, { scale: 1.25 }, {
        scale: 1, ease: "none",
        scrollTrigger: { trigger: ".gallery", start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }

  // Foto que se abre ao entrar no ecrã
  gsap.utils.toArray<HTMLElement>(".clip-reveal").forEach((el) => {
    gsap.fromTo(el, { clipPath: "inset(18% 18% 18% 18% round 32px)" }, {
      clipPath: "inset(0% 0% 0% 0% round 32px)", ease: "none",
      scrollTrigger: { trigger: el, start: "top 90%", end: "center 55%", scrub: true },
    });
    const img = el.querySelector("img");
    if (img) gsap.fromTo(img, { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });
  gsap.from(".notif", {
    x: 60, opacity: 0, duration: 1, ease: "expo.out",
    scrollTrigger: { trigger: ".schedule-visual", start: "center 75%" },
  });

  // Cartões empilhados: o de trás encolhe quando o seguinte chega
  const cards = gsap.utils.toArray<HTMLElement>(".stack-card");
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next) return;
    gsap.to(card.querySelector(".stack-inner"), {
      scale: 0.92, filter: "brightness(0.55)", ease: "none",
      scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
    });
  });

  // Botão magnético
  mm.add("(hover: hover) and (min-width: 860px)", () => {
    document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
      };
      const leave = () => { xTo(0); yTo(0); };
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
    });
  });

  // Recalcular posições quando as fotos carregam ou o idioma muda
  window.addEventListener("load", () => ScrollTrigger.refresh());
  window.addEventListener("automatize:lang", () => requestAnimationFrame(() => ScrollTrigger.refresh()));
}
