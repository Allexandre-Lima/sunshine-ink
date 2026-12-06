"use client";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { SunBurst } from "@/components/sun/sun-burst";
import { site } from "@/content/site";

type Answers = { artista: string; local: string; tamanho: string; estilo: string; ideia: string; nome: string };
type Q = { key: keyof Answers | "referencia"; q: string; hint?: string; options?: string[]; placeholder?: string };

const questions: Q[] = [
  { key: "artista", q: "Com quem você quer tatuar?", options: ["Leticia Cardoso", "Luisa", "Ainda não sei"] },
  { key: "local", q: "Onde no corpo?", options: ["Braço", "Antebraço", "Perna", "Costas", "Peito", "Mão", "Costela", "Outro lugar"] },
  { key: "tamanho", q: "Qual o tamanho?", options: ["Pequena · até 10 cm", "Média · 10 a 20 cm", "Grande · acima de 20 cm", "Fechamento"] },
  { key: "estilo", q: "Qual estilo?", options: ["Realismo", "Blackwork", "Fine line", "Cobertura", "Homenagem", "Ainda não sei"] },
  { key: "referencia", q: "Tem alguma referência?", hint: "Uma foto, um desenho ou um print ajudam a artista a entender a ideia. É opcional." },
  { key: "ideia", q: "Conta a ideia e a história por trás", placeholder: "Ex.: quero homenagear meu cachorro, com uma rosa e a data em que ele chegou..." },
  { key: "nome", q: "Como podemos te chamar?", placeholder: "Seu nome" },
];

const empty: Answers = { artista: "", local: "", tamanho: "", estilo: "", ideia: "", nome: "" };

export function Quote() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>(empty);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const current = questions[step];
  const done = step >= questions.length;

  const message = useMemo(
    () =>
      `Oi, Sunshine Ink! Vim pelo site e quero um orçamento.\n\n` +
      `Artista: ${a.artista}\nNome: ${a.nome}\nLocal: ${a.local}\nTamanho: ${a.tamanho}\nEstilo: ${a.estilo}\n` +
      `Referência: ${file ? "vou mandar a imagem aqui na conversa" : "não tenho"}\n\nIdeia: ${a.ideia}`,
    [a, file],
  );
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
  const canShareFile = typeof navigator !== "undefined" && !!file && !!navigator.canShare?.({ files: [file] });

  // botão "Orçamento com ..." da seção de artistas já escolhe a artista e pula a 1ª pergunta
  useEffect(() => {
    const onPick = (e: Event) => {
      setA({ ...empty, artista: (e as CustomEvent<string>).detail });
      setStep(1);
    };
    window.addEventListener("pick-artist", onPick);
    return () => window.removeEventListener("pick-artist", onPick);
  }, []);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  // cada pergunta entra com as palavras subindo e as opções em cascata; os raios do progresso acendem
  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.to("[data-ray-step]", {
        scaleY: (i) => (i < step ? 1 : i === step ? 0.6 : 0.25),
        opacity: (i) => (i <= step ? 1 : 0.25),
        duration: reduce ? 0 : 0.5,
        ease: "power3.out",
        stagger: 0.02,
      });
      if (reduce) return;
      const h = root.current?.querySelector("[data-q]");
      if (!h) return;
      const split = SplitText.create(h, { type: "words", mask: "words" });
      gsap.from(split.words, { yPercent: 110, duration: 0.6, ease: "expo.out", stagger: 0.04 });
      gsap.from("[data-opt]", { opacity: 0, y: 18, scale: 0.97, duration: 0.45, ease: "power3.out", stagger: { each: 0.035, from: "start" }, delay: 0.12 });
      return () => split.revert();
    },
    { scope: root, dependencies: [step], revertOnUpdate: true },
  );

  const next = () => setStep((s) => s + 1);
  const choose = (v: string) => {
    setA((x) => ({ ...x, [current.key]: v }));
    next();
  };

  const pickFile = (f: File | undefined | null) => {
    if (!f || !f.type.startsWith("image/")) return;
    if (preview) URL.revokeObjectURL(preview);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };
  const clearFile = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
  };

  // no computador o link do WhatsApp não leva anexo: copiamos a imagem para colar na conversa (Ctrl+V)
  const copyImage = async () => {
    if (!file || !preview) return;
    try {
      const img = document.createElement("img");
      img.src = preview;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      c.getContext("2d")!.drawImage(img, 0, 0);
      const blob = await new Promise<Blob>((r) => c.toBlob((b) => r(b!), "image/png"));
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  const shareImage = async () => {
    if (!file) return;
    try {
      await navigator.share({ files: [file], text: message });
    } catch {
      /* cancelado */
    }
  };

  const optionClass =
    "group relative flex min-h-16 items-center justify-between gap-4 overflow-hidden rounded-sm border border-bone/15 px-5 text-left transition-[transform,border-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] [@media(hover:hover)]:hover:border-gold";

  return (
    <section ref={root} id="orcamento" data-chapter="dark" className="px-5 py-24 md:px-10 lg:py-32" aria-labelledby="orc-titulo">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="label">orçamento</p>
          <h2 id="orc-titulo" className="mt-4 font-display text-[clamp(2.25rem,4.6vw,4.75rem)] font-light leading-[0.95]">
            Vem montar
            <br />
            <em className="text-gold">seu projeto</em>
            <br />
            com a gente
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-bone/70">
            Responde rapidinho e a mensagem chega pronta no WhatsApp do estúdio, com tudo que a artista precisa para te passar o valor.
          </p>
          {/* resumo vivo das respostas */}
          <ul className="mt-10 hidden max-w-sm gap-2 lg:grid">
            {questions.map((q, i) => {
              const v = q.key === "referencia" ? (file ? "imagem anexada" : step > i ? "sem referência" : "") : a[q.key as keyof Answers];
              return (
                <li key={q.key} className={`flex justify-between gap-4 border-b border-bone/10 pb-2 text-sm transition-opacity duration-300 ${v ? "opacity-100" : "opacity-30"}`}>
                  <span className="text-bone/50">{q.key === "referencia" ? "referência" : q.key}</span>
                  <span className="truncate text-right text-gold-light">{v ? (q.key === "ideia" ? "✓" : v) : "—"}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative rounded-sm border border-gold/20 bg-ink-2 p-6 text-bone shadow-[0_0_120px_-40px_rgba(201,164,90,0.35)] md:p-10">
          {/* progresso em raios de sol */}
          <div className="flex h-8 items-end gap-2" aria-label={`Passo ${Math.min(step + 1, questions.length)} de ${questions.length}`}>
            {questions.map((q) => (
              <span key={q.key} data-ray-step className="h-full w-[2px] origin-bottom rounded-full bg-gold" style={{ transform: "scaleY(0.25)", opacity: 0.25 }} />
            ))}
            <span className="label ml-3 self-center">{done ? "pronto" : `${step + 1} de ${questions.length}`}</span>
          </div>

          <div className="mt-8 min-h-[380px]">
            {!done ? (
              <>
                <h3 key={`q-${step}`} data-q className="font-display text-[clamp(1.9rem,3.2vw,3rem)] font-light italic leading-tight">{current.q}</h3>
                {current.hint && <p className="mt-3 text-sm text-bone/60">{current.hint}</p>}

                {current.options ? (
                  <div className={`mt-8 grid gap-3 ${current.options.length > 4 ? "sm:grid-cols-2" : ""}`}>
                    {current.options.map((o, i) => {
                      const sel = a[current.key as keyof Answers] === o;
                      return (
                        <button key={o} data-opt type="button" onClick={() => choose(o)} className={`${optionClass} ${sel ? "border-gold" : ""}`}>
                          {/* varredura dourada no hover */}
                          <span aria-hidden className={`absolute inset-0 origin-left bg-gold transition-transform duration-300 ease-[var(--ease-out)] ${sel ? "scale-x-100" : "scale-x-0 [@media(hover:hover)]:group-hover:scale-x-100"}`} />
                          <span className={`relative font-display text-xl transition-colors duration-200 md:text-2xl ${sel ? "text-ink" : "[@media(hover:hover)]:group-hover:text-ink"}`}>{o}</span>
                          <span className={`relative font-mono text-[11px] tracking-[0.2em] transition-colors duration-200 ${sel ? "text-ink/70" : "text-gold/70 [@media(hover:hover)]:group-hover:text-ink/70"}`}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : current.key === "referencia" ? (
                  <div className="mt-8">
                    {!preview ? (
                      <label
                        data-opt
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => { e.preventDefault(); pickFile(e.dataTransfer.files?.[0]); }}
                        className="group flex min-h-48 cursor-pointer flex-col items-center justify-center gap-3 rounded-sm border border-dashed border-gold/40 px-6 text-center transition-colors duration-200 [@media(hover:hover)]:hover:border-gold [@media(hover:hover)]:hover:bg-gold/5"
                      >
                        <svg viewBox="-12 -12 24 24" className="size-10 text-gold transition-transform duration-500 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:rotate-45" aria-hidden>
                          {Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.cos(t) * 4} y1={Math.sin(t) * 4} x2={Math.cos(t) * (i % 2 ? 8 : 11)} y2={Math.sin(t) * (i % 2 ? 8 : 11)} stroke="currentColor" strokeWidth="1" strokeLinecap="round" />; })}
                        </svg>
                        <span className="font-display text-2xl italic">Toque para escolher uma imagem</span>
                        <span className="text-xs text-bone/50">ou arraste para cá · JPG, PNG ou print</span>
                        <input type="file" accept="image/*" className="sr-only" onChange={(e) => pickFile(e.target.files?.[0])} />
                      </label>
                    ) : (
                      <div data-opt className="flex items-center gap-5 rounded-sm border border-gold/40 p-4">
                        <div className="relative size-24 shrink-0 overflow-hidden rounded-sm">
                          <Image src={preview} alt="Referência escolhida" fill unoptimized className="object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm">{file?.name}</p>
                          <button type="button" onClick={clearFile} className="mt-2 min-h-11 text-sm text-gold-light underline-offset-4 hover:underline">trocar imagem</button>
                        </div>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={next}
                      className="mt-6 min-h-11 rounded-full bg-gold px-6 text-sm text-ink transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
                    >
                      {file ? "continuar" : "seguir sem referência"}
                    </button>
                  </div>
                ) : (
                  <form
                    className="mt-8"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (a[current.key as keyof Answers].trim()) next();
                    }}
                  >
                    {current.key === "ideia" ? (
                      <textarea
                        data-opt
                        autoFocus
                        rows={5}
                        value={a.ideia}
                        onChange={(e) => setA((x) => ({ ...x, ideia: e.target.value }))}
                        placeholder={current.placeholder}
                        className="w-full resize-none rounded-sm border border-bone/20 bg-transparent p-4 text-base outline-none transition-colors focus:border-gold"
                      />
                    ) : (
                      <input
                        data-opt
                        autoFocus
                        value={a.nome}
                        onChange={(e) => setA((x) => ({ ...x, nome: e.target.value }))}
                        placeholder={current.placeholder}
                        className="min-h-14 w-full rounded-sm border border-bone/20 bg-transparent px-4 font-display text-2xl outline-none transition-colors focus:border-gold"
                      />
                    )}
                    <button
                      type="submit"
                      disabled={!a[current.key as keyof Answers].trim()}
                      className="mt-5 min-h-11 rounded-full bg-gold px-6 text-sm text-ink transition-[transform,opacity] duration-150 ease-[var(--ease-out)] active:scale-[0.97] disabled:opacity-40"
                    >
                      continuar
                    </button>
                  </form>
                )}
              </>
            ) : (
              <>
                <h3 key={`q-${step}`} data-q className="font-display text-[clamp(1.9rem,3.2vw,3rem)] font-light italic leading-tight">Tudo pronto, {a.nome}.</h3>
                <pre data-opt className="mt-6 whitespace-pre-wrap rounded-sm bg-ink p-5 font-mono text-sm leading-relaxed text-bone/80">{message}</pre>
                <div data-opt className="mt-6 flex flex-wrap gap-3">
                  <SunBurst>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      data-magnetic
                      className="relative inline-flex min-h-12 items-center rounded-full bg-gold px-7 text-sm font-medium text-ink transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
                    >
                      abrir conversa no WhatsApp ↗
                    </a>
                  </SunBurst>
                  {file && canShareFile && (
                    <button type="button" onClick={shareImage} className="inline-flex min-h-12 items-center rounded-full border border-gold/50 px-6 text-sm text-gold-light active:scale-[0.97]">
                      enviar a referência
                    </button>
                  )}
                  {file && !canShareFile && (
                    <button type="button" onClick={copyImage} className="inline-flex min-h-12 items-center rounded-full border border-gold/50 px-6 text-sm text-gold-light active:scale-[0.97]">
                      {copied ? "imagem copiada ✓" : "copiar a referência"}
                    </button>
                  )}
                </div>
                {file && (
                  <p data-opt className="mt-4 max-w-md text-xs leading-relaxed text-bone/55">
                    {canShareFile
                      ? "Depois de abrir a conversa, toque em “enviar a referência” e escolha o WhatsApp do estúdio para mandar a imagem."
                      : "O link do WhatsApp não leva anexos. Copie a referência e cole na conversa (Ctrl+V) depois que ela abrir."}
                  </p>
                )}
              </>
            )}
          </div>

          <div className="mt-6 flex justify-between text-xs text-bone/50">
            <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="min-h-11 disabled:opacity-0">
              ← voltar
            </button>
            {done ? (
              <button type="button" onClick={() => { setA(empty); clearFile(); setCopied(false); setStep(0); }} className="min-h-11">
                recomeçar
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
