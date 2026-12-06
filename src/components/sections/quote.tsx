"use client";
import { useEffect, useMemo, useState } from "react";
import { site } from "@/content/site";

type Answers = { artista: string; local: string; tamanho: string; estilo: string; ideia: string; nome: string };

const questions: { key: keyof Answers; q: string; options?: string[]; placeholder?: string }[] = [
  { key: "artista", q: "Com quem você quer tatuar?", options: ["Leticia Cardoso", "Luisa", "Ainda não sei"] },
  { key: "local", q: "Onde no corpo?", options: ["Braço", "Antebraço", "Perna", "Costas", "Peito", "Mão", "Costela", "Outro lugar"] },
  { key: "tamanho", q: "Qual o tamanho?", options: ["Pequena (até 10 cm)", "Média (10 a 20 cm)", "Grande (acima de 20 cm)", "Fechamento"] },
  { key: "estilo", q: "Qual estilo?", options: ["Realismo", "Blackwork", "Fine line / delicada", "Cobertura", "Homenagem", "Ainda não sei"] },
  { key: "ideia", q: "Me conta a ideia e a história por trás", placeholder: "Ex.: quero homenagear meu cachorro, com uma rosa e a data em que ele chegou..." },
  { key: "nome", q: "Como posso te chamar?", placeholder: "Seu nome" },
];

const empty: Answers = { artista: "", local: "", tamanho: "", estilo: "", ideia: "", nome: "" };

export function Quote() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>(empty);
  const current = questions[step];
  const done = step >= questions.length;

  const message = useMemo(
    () =>
      `Oi, Sunshine Ink! Vim pelo site e quero um orçamento.\n\n` +
      `Artista: ${a.artista}\nNome: ${a.nome}\nLocal: ${a.local}\nTamanho: ${a.tamanho}\nEstilo: ${a.estilo}\n\nIdeia: ${a.ideia}`,
    [a],
  );
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

  // botão "Orçamento com ..." da seção de artistas já escolhe a artista e pula a 1ª pergunta
  useEffect(() => {
    const onPick = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      setA({ ...empty, artista: name });
      setStep(1);
    };
    window.addEventListener("pick-artist", onPick);
    return () => window.removeEventListener("pick-artist", onPick);
  }, []);

  const choose = (v: string) => {
    setA((x) => ({ ...x, [current.key]: v }));
    setStep((s) => s + 1);
  };

  return (
    <section id="orcamento" data-chapter="dark" className="px-5 py-24 md:px-10 lg:py-32" aria-labelledby="orc-titulo">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <p className="label">orçamento</p>
          <h2 id="orc-titulo" className="mt-4 font-display text-[clamp(2rem,4.4vw,4.5rem)] font-light leading-[0.95] tracking-tight">
            Vem montar
            <br />
            <em className="text-gold">seu projeto</em>
            <br />
            com a gente
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-bone/70">
            Responde rapidinho e a mensagem já chega pronta no WhatsApp do estúdio, com tudo que a artista precisa para te passar o valor.
          </p>
        </div>

        <div className="rounded-sm border border-gold/20 bg-ink-2 p-6 text-bone shadow-[0_0_120px_-40px_rgba(201,164,90,0.35)] md:p-10">
          {/* progresso */}
          <div className="flex gap-1.5" aria-hidden>
            {questions.map((_, i) => (
              <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-bone/12">
                <span
                  className="block h-full origin-left bg-gold transition-transform duration-300 ease-[var(--ease-out)]"
                  style={{ transform: `scaleX(${i < step ? 1 : 0})` }}
                />
              </span>
            ))}
          </div>

          <div key={step} className="quote-step mt-8 min-h-[300px]">
            {!done ? (
              <>
                <p className="label">
                  {step + 1} de {questions.length}
                </p>
                <h3 className="mt-2 font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] italic leading-tight">{current.q}</h3>
                {current.options ? (
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {current.options.map((o) => (
                      <button
                        key={o}
                        type="button"
                        onClick={() => choose(o)}
                        className={`min-h-11 rounded-full border px-4 text-sm transition-[transform,background-color,border-color,color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] [@media(hover:hover)]:hover:border-gold ${
                          a[current.key] === o ? "border-gold bg-gold text-ink" : "border-bone/20"
                        }`}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                ) : (
                  <form
                    className="mt-6"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (a[current.key].trim()) setStep((s) => s + 1);
                    }}
                  >
                    {current.key === "ideia" ? (
                      <textarea
                        autoFocus
                        rows={4}
                        value={a.ideia}
                        onChange={(e) => setA((x) => ({ ...x, ideia: e.target.value }))}
                        placeholder={current.placeholder}
                        className="w-full resize-none rounded-sm border border-bone/20 bg-transparent p-4 text-base outline-none focus:border-gold"
                      />
                    ) : (
                      <input
                        autoFocus
                        value={a.nome}
                        onChange={(e) => setA((x) => ({ ...x, nome: e.target.value }))}
                        placeholder={current.placeholder}
                        className="min-h-12 w-full rounded-sm border border-bone/20 bg-transparent px-4 text-base outline-none focus:border-gold"
                      />
                    )}
                    <button
                      type="submit"
                      disabled={!a[current.key].trim()}
                      className="mt-4 min-h-11 rounded-full bg-gold px-6 text-sm text-ink transition-[transform,opacity] duration-150 ease-[var(--ease-out)] active:scale-[0.97] disabled:opacity-40"
                    >
                      continuar
                    </button>
                  </form>
                )}
              </>
            ) : (
              <>
                <h3 className="font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] italic leading-tight">Tudo pronto, {a.nome}.</h3>
                <pre className="mt-6 whitespace-pre-wrap rounded-sm bg-ink p-5 font-mono text-sm leading-relaxed text-bone/80">{message}</pre>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex min-h-12 items-center rounded-full bg-gold px-7 text-sm font-medium text-ink transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
                >
                  enviar no WhatsApp ↗
                </a>
              </>
            )}
          </div>

          <div className="mt-6 flex justify-between text-xs text-bone/50">
            <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="min-h-11 disabled:opacity-0">
              ← voltar
            </button>
            {done ? (
              <button type="button" onClick={() => { setA(empty); setStep(0); }} className="min-h-11">
                recomeçar
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
