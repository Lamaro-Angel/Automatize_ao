import "@testing-library/jest-dom/vitest";

class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}
// @ts-expect-error jsdom não tem IntersectionObserver
globalThis.IntersectionObserver = IO;
Element.prototype.scrollTo = function () {} as never;
window.matchMedia = window.matchMedia || ((q: string) => ({
  matches: false, media: q, onchange: null,
  addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
}));
// jsdom não tem canvas: devolve null (o logótipo 3D usa a versão plana).
HTMLCanvasElement.prototype.getContext = (() => null) as never;
