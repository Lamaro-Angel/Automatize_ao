import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { siInstagram, siMessenger, siWhatsapp } from "simple-icons";

/**
 * Logótipo da Automatize em vidro 3D, que roda devagar e se inclina para o cursor,
 * com os canais (WhatsApp, Messenger, Instagram e telefone) em órbita.
 * Sem WebGL mostra o logótipo plano; com "movimento reduzido" fica parado.
 */

const LIME = 0xd0f41b;
const BLACK = 0x000000;

// Símbolo do robô (o mesmo de /brand/automatize-simbolo-lima.svg), sem metadados.
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="350 170 840 620">
<path d="M470.8,463.3 Q455.0,390.0 530.0,390.0 L1004.0,390.0 Q1079.0,390.0 1063.2,463.3 L1020.8,659.6 Q1006.0,728.0 936.0,728.0 L598.0,728.0 Q528.0,728.0 513.2,659.6 Z" fill="none" stroke="#D0F41B" stroke-width="52"/>
<rect x="710" y="326" width="116" height="48" rx="6" fill="#D0F41B"/>
<rect x="752" y="276" width="32" height="56" fill="#D0F41B"/>
<circle cx="768" cy="241" r="46" fill="#D0F41B"/>
<rect x="612" y="484" width="74" height="162" rx="37" fill="#D0F41B"/>
<rect x="850" y="484" width="74" height="162" rx="37" fill="#D0F41B"/>
<path d="M436.2,511.9 Q434.0,484.0 408.8,496.1 L414.7,493.3 Q384.0,508.0 388.1,541.8 L393.9,590.2 Q398.0,624.0 428.0,639.9 L427.6,639.7 Q447.0,650.0 445.3,628.1 Z" fill="#D0F41B"/>
<path d="M1089.2,622.1 Q1087.0,650.0 1111.7,636.9 L1106.0,639.9 Q1136.0,624.0 1140.1,590.2 L1145.9,541.8 Q1150.0,508.0 1119.3,493.3 L1119.8,493.5 Q1100.0,484.0 1098.3,505.9 Z" fill="#D0F41B"/>
</svg>`;

// Ícone genérico de telefone (24×24).
const PHONE_PATH = "M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z";

// Ícone genérico de site (globo), desenhado com traço (24×24).
const GLOBE_PATH = "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c-2.6 2.6-3.8 5.6-3.8 9s1.2 6.4 3.8 9M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9M4.5 7.5h15M4.5 16.5h15";

const CHANNELS: { path: string; bg: string; fg?: string; stroke?: boolean }[] = [
  { path: siWhatsapp.path, bg: `#${siWhatsapp.hex}` },
  { path: siMessenger.path, bg: `#${siMessenger.hex}` },
  { path: siInstagram.path, bg: `#${siInstagram.hex}` },
  { path: PHONE_PATH, bg: "#7651D6" },
  { path: GLOBE_PATH, bg: "#D0F41B", fg: "#014F2A", stroke: true },
];

function iconTexture(path: string, bg: string, fg = "#ffffff", stroke = false): THREE.Texture {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.beginPath();
  g.arc(size / 2, size / 2, size / 2 - 6, 0, Math.PI * 2);
  g.fillStyle = bg;
  g.fill();
  g.lineWidth = 8;
  g.strokeStyle = "rgba(255,255,255,0.85)";
  g.stroke();
  g.save();
  const s = 5.4; // 24 unidades → ~130 px
  g.translate(size / 2 - 12 * s, size / 2 - 12 * s);
  g.scale(s, s);
  if (stroke) {
    g.strokeStyle = fg;
    g.lineWidth = 1.9;
    g.lineCap = "round";
    g.lineJoin = "round";
    g.stroke(new Path2D(path));
  } else {
    g.fillStyle = fg;
    g.fill(new Path2D(path));
  }
  g.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function glowTexture(): THREE.Texture {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, "rgba(208,244,27,0.95)");
  grd.addColorStop(0.22, "rgba(90,200,60,0.75)");
  grd.addColorStop(0.5, "rgba(1,120,60,0.45)");
  grd.addColorStop(0.78, "rgba(1,79,42,0.15)");
  grd.addColorStop(1, "rgba(1,79,42,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildLogo(material: THREE.Material): THREE.Group {
  const data = new SVGLoader().parse(LOGO_SVG);
  const group = new THREE.Group();
  const toV3 = (x: number, y: number, z = 0) => new THREE.Vector3(x, -y, z);
  for (const p of data.paths) {
    const style = (p.userData?.style ?? {}) as { fill?: string; stroke?: string };
    if (style.fill && style.fill !== "none") {
      const shapes = SVGLoader.createShapes(p);
      const geo = new THREE.ExtrudeGeometry(shapes, { depth: 36, bevelEnabled: true, bevelThickness: 12, bevelSize: 9, bevelSegments: 3, curveSegments: 18 });
      // Rodar 180° em X (y e z invertidos) mantém as faces viradas para fora.
      geo.scale(1, -1, -1);
      group.add(new THREE.Mesh(geo, material));
    }
    if (style.stroke && style.stroke !== "none") {
      // O contorno da cabeça vira um tubo: arestas redondas que apanham a luz.
      for (const sub of p.subPaths) {
        const pts = sub.getSpacedPoints(160).map((v) => toV3(v.x, v.y));
        const curve = new THREE.CatmullRomCurve3(pts, true);
        const geo = new THREE.TubeGeometry(curve, 220, 28, 16, true);
        group.add(new THREE.Mesh(geo, material));
      }
    }
  }
  // Centrar e reduzir para ~2,6 unidades de largura.
  const box = new THREE.Box3().setFromObject(group);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const s = 2.6 / size.x;
  group.children.forEach((m) => {
    const mesh = m as THREE.Mesh;
    mesh.geometry.translate(-center.x, -center.y, -center.z);
    mesh.geometry.scale(s, s, s);
  });
  return group;
}

/** WebGL com placa gráfica a sério. Renderizadores por software (SwiftShader, llvmpipe)
 *  bloqueiam o processador: nesses casos fica o logótipo plano. */
function hasFastWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch {
    return false;
  }
}

/** Espera que a entrada com o logótipo termine e o navegador fique livre. */
function whenIdle(cb: () => void): () => void {
  let cancelled = false;
  let timer = 0;
  const go = () => {
    if (cancelled) return;
    const ric = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(() => { if (!cancelled) cb(); }, { timeout: 1200 });
    else timer = window.setTimeout(() => { if (!cancelled) cb(); }, 200);
  };
  const wait = () => {
    if (cancelled) return;
    if (document.getElementById("intro")) timer = window.setTimeout(wait, 250);
    else go();
  };
  wait();
  return () => { cancelled = true; window.clearTimeout(timer); };
}

/** Ligação de cada ícone em órbita, pela ordem: WhatsApp, Messenger, Instagram, telefone, site. */
export interface IconLink { href: string; label: string }

export default function HeroLogo3D({ links = [], onOpen }: { links?: (IconLink | null)[]; onOpen?: (link: IconLink) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const linksRef = useRef(links);
  linksRef.current = links;
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;
  const [fallback, setFallback] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let cleanup: (() => void) | undefined;
    const cancelWait = whenIdle(() => {
      if (!hasFastWebGL()) { setFallback(true); return; }
      cleanup = mount(host);
      if (cleanup) setLive(true);
    });
    return () => { cancelWait(); cleanup?.(); };
  }, []);

  function mount(host: HTMLDivElement): (() => void) | undefined {

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const light = window.innerWidth < 720 || (navigator.hardwareConcurrency ?? 8) <= 4;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      setFallback(true);
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, light ? 1.5 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(BLACK);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 7.4);

    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rim = new THREE.PointLight(LIME, 18, 12);
    rim.position.set(-3, -1.5, 2.5);
    scene.add(rim);

    // Brilho lima atrás do vidro: dá-lhe algo para refractar.
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), depthWrite: false, transparent: true }));
    glow.scale.set(4.4, 4.4, 1);
    glow.position.z = -1.3;
    scene.add(glow);

    const glass = light
      ? new THREE.MeshPhysicalMaterial({ color: LIME, roughness: 0.12, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08, transparent: true, opacity: 0.62, envMapIntensity: 1.4 })
      : new THREE.MeshPhysicalMaterial({
          color: 0xf4ffd0, roughness: 0.06, metalness: 0, transmission: 1, thickness: 0.55, ior: 1.45,
          attenuationColor: new THREE.Color(LIME), attenuationDistance: 0.9,
          clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0.35, iridescenceIOR: 1.3, envMapIntensity: 1.3,
          specularIntensity: 1,
        });

    const logo = buildLogo(glass);
    const tilt = new THREE.Group();
    tilt.add(logo);
    scene.add(tilt);

    // Órbita dos canais.
    const orbit = new THREE.Group();
    orbit.rotation.set(0.42, 0, -0.16);
    scene.add(orbit);
    const R = 2.15;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(R, 0.006, 8, 200),
      new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0.28, depthWrite: false }),
    );
    ring.rotation.x = Math.PI / 2;
    orbit.add(ring);
    const icons = CHANNELS.map((ch, i) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: iconTexture(ch.path, ch.bg, ch.fg, ch.stroke), alphaTest: 0.5, transparent: false }));
      sp.scale.set(0.36, 0.36, 1);
      sp.userData.phase = (i / CHANNELS.length) * Math.PI * 2;
      orbit.add(sp);
      return sp;
    });

    const placeIcons = (t: number) => {
      icons.forEach((sp) => {
        const a = sp.userData.phase + t * 0.38;
        sp.position.set(Math.cos(a) * R, Math.sin(t * 1.1 + sp.userData.phase) * 0.06, Math.sin(a) * R);
      });
    };

    // Ícones clicáveis: o cursor muda, o ícone cresce e a órbita abranda por cima dele.
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let hovered: THREE.Sprite | null = null;
    const pick = (e: MouseEvent): number | null => {
      const r = renderer.domElement.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(icons, false)[0];
      if (!hit) return null;
      const idx = icons.indexOf(hit.object as THREE.Sprite);
      return linksRef.current[idx] ? idx : null;
    };
    const onHover = (e: PointerEvent) => {
      const idx = pick(e);
      hovered = idx == null ? null : icons[idx];
      renderer.domElement.style.cursor = idx == null ? "" : "pointer";
      renderer.domElement.title = idx == null ? "" : linksRef.current[idx]!.label;
    };
    const onClick = (e: MouseEvent) => {
      const idx = pick(e);
      if (idx != null) onOpenRef.current?.(linksRef.current[idx]!);
    };
    renderer.domElement.addEventListener("pointermove", onHover);
    renderer.domElement.addEventListener("click", onClick);

    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w / h < 0.9 ? 8.6 : 7.4;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    let raf = 0;
    let visible = true;
    const clock = new THREE.Clock();
    let lastT = 0;
    let orbitT = 0;
    const frame = () => {
      raf = 0;
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();
      const dt = Math.min(0.05, t - lastT);
      lastT = t;
      orbitT += dt * (hovered ? 0.12 : 1);
      icons.forEach((sp) => {
        const want = sp === hovered ? 0.46 : 0.36;
        sp.scale.x += (want - sp.scale.x) * 0.2;
        sp.scale.y = sp.scale.x;
      });
      const wantY = target.x * 1.25 + Math.sin(t * 0.45) * 0.55;
      const wantX = target.y * 0.7 + Math.sin(t * 0.3) * 0.12;
      tilt.rotation.y += (wantY - tilt.rotation.y) * 0.06;
      tilt.rotation.x += (wantX - tilt.rotation.x) * 0.06;
      tilt.position.y = Math.sin(t * 0.9) * 0.06;
      placeIcons(orbitT);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && !reduced) raf = requestAnimationFrame(frame); };

    if (reduced) {
      placeIcons(0.8);
      tilt.rotation.set(0.15, -0.6, 0);
      renderer.render(scene, camera);
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      start();
    }
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); });
    io.observe(host);
    const onVis = () => { if (!document.hidden) start(); };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("pointermove", onHover);
      renderer.domElement.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVis);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material & { map?: THREE.Texture } | undefined;
        mat?.map?.dispose?.();
        mat?.dispose?.();
      });
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }

  return (
    <div ref={ref} className="hero-3d-canvas" aria-hidden="true">
      {(fallback || !live) && <img className="hero-3d-flat" src="/brand/automatize-simbolo-lima.svg" alt="" width="420" height="310" />}
    </div>
  );
}
