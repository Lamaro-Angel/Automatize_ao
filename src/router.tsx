import { createContext, useCallback, useContext, useEffect, useMemo, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from "react";

/** Roteador mínimo (sem bibliotecas): caminhos limpos com a History API. */
interface Ctx { path: string; navigate: (to: string, replace?: boolean) => void }
const RouterCtx = createContext<Ctx>({ path: "/", navigate: () => {} });

function clean(p: string): string {
  const x = p.replace(/\/+$/, "");
  return x === "" ? "/" : x;
}

function scrollToHash(hash: string) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const el = hash.length > 1 ? document.querySelector<HTMLElement>(hash) : null;
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    });
  });
}

export function RouterProvider({ children, initial }: { children: ReactNode; initial?: string }) {
  const [path, setPath] = useState(() => clean(initial ?? (typeof window !== "undefined" ? window.location.pathname : "/")));

  useEffect(() => {
    const onPop = () => setPath(clean(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((to: string, replace = false) => {
    const [rawPath, hash = ""] = to.split("#");
    const next = clean(rawPath || window.location.pathname);
    if (next !== clean(window.location.pathname)) (replace ? window.history.replaceState : window.history.pushState).call(window.history, null, "", to);
    else if (hash) window.history.replaceState(null, "", to);
    setPath(next);
    scrollToHash(hash ? `#${hash}` : "");
  }, []);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);
  return <RouterCtx.Provider value={value}>{children}</RouterCtx.Provider>;
}

export const useRouter = () => useContext(RouterCtx);

export function Link({ to, onClick, children, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { navigate } = useRouter();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return <a href={to} onClick={handle} {...rest}>{children}</a>;
}
