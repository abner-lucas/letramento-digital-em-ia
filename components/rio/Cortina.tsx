/**
 * Abertura da primeira visita: a frase vira fichas de token e a cortina sobe.
 * Só CSS (funciona sem JavaScript); o script do <head> esconde nas visitas seguintes.
 */
const FICHAS = ['Letra', 'mento', 'digi', 'tal', 'em', 'IA'];

export default function Cortina() {
  return (
    <div className="cortina print:hidden" aria-hidden>
      <div className="flex flex-col items-center gap-5">
        <p className="flex flex-wrap justify-center font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
          {FICHAS.map((f, i) => (
            <span
              key={f}
              className={`ficha ${i % 2 ? 'corte' : ''} rounded-xl border border-white/15 bg-white/5 px-2 py-1 sm:px-3 ${i === 5 ? 'text-tucupi' : ''}`}
              style={{ animationDelay: `${0.08 * i}s, 0.75s` }}
            >
              {f}
            </span>
          ))}
        </p>
        <span className="font-mono text-xs tracking-wide text-white/60">
          6 tokens · Módulo 1 → Módulo 4
        </span>
      </div>
    </div>
  );
}
