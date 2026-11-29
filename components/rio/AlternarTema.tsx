'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

// O tema vive na classe `dark` do <html> (aplicada antes da pintura pelo layout).
const assinar = (aviso: () => void) => {
  const obs = new MutationObserver(aviso);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => obs.disconnect();
};
const lerEscuro = () => document.documentElement.classList.contains('dark');

export default function AlternarTema({ className = '' }: { className?: string }) {
  const escuro = useSyncExternalStore(assinar, lerEscuro, () => false);

  const alternar = (e: React.MouseEvent<HTMLButtonElement>) => {
    const aplicar = () => {
      document.documentElement.classList.toggle('dark', !escuro);
      try {
        localStorage.setItem('tema', escuro ? 'claro' : 'escuro');
      } catch {}
    };
    const doc = document as Document & { startViewTransition?: (f: () => void) => { ready: Promise<void> } };
    const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!doc.startViewTransition || reduzir) return aplicar();
    const { clientX: x, clientY: y } = e;
    const raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    doc.startViewTransition(aplicar).ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.16,1,0.3,1)', pseudoElement: '::view-transition-new(root)' },
      ),
    );
  };

  return (
    <button
      type="button"
      onClick={alternar}
      aria-pressed={escuro}
      aria-label={escuro ? 'Usar tema claro' : 'Usar tema escuro'}
      title={escuro ? 'Tema claro' : 'Tema escuro'}
      className={`grid h-10 w-10 place-items-center rounded-full border border-linha bg-cartao text-tinta transition-colors hover:border-linha-forte ${className}`}
    >
      {escuro ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
