// Coordena a abertura com contagem: a primeira visita espera o preloader; as seguintes começam direto.
declare global {
  interface Window { __introDone?: boolean }
}

export function whenIntroDone(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  if (window.__introDone) {
    cb();
    return () => {};
  }
  const on = () => cb();
  window.addEventListener("intro:done", on, { once: true });
  return () => window.removeEventListener("intro:done", on);
}

export function markIntroDone() {
  window.__introDone = true;
  document.documentElement.classList.add("intro-done");
  try { sessionStorage.setItem("sunshine:visited", "1"); } catch {}
  window.dispatchEvent(new Event("intro:done"));
}

// roda antes da pintura (inline no <head>): visitante que já viu a abertura pula o preloader
export const introBootScript = `try{if(sessionStorage.getItem("sunshine:visited")||matchMedia("(prefers-reduced-motion: reduce)").matches){window.__introDone=true;document.documentElement.classList.add("intro-done")}}catch(e){window.__introDone=true;document.documentElement.classList.add("intro-done")}`;
