import { ShoppingBag } from 'lucide-react';
import { STORE_INFO } from '../data/menuData';

interface HeaderProps {
  totalItems: number;
  subtotal: number;
  onOpenCart: () => void;
}

export function Header({ totalItems, subtotal, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-zinc-50/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:gap-8">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 rounded-sm"
        >
          {STORE_INFO.brandName}
        </a>

        <nav
          aria-label="Основна навігація"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#menu"
            className="whitespace-nowrap shrink-0 py-1 hover:text-zinc-950 hover:underline hover:underline-offset-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 rounded-sm"
          >
            Меню
          </a>
          <a
            href="#craft"
            className="whitespace-nowrap shrink-0 py-1 hover:text-zinc-950 hover:underline hover:underline-offset-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 rounded-sm"
          >
            Про мангал
          </a>
          <a
            href="#reviews"
            className="whitespace-nowrap shrink-0 py-1 hover:text-zinc-950 hover:underline hover:underline-offset-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 rounded-sm"
          >
            Відгуки
          </a>
          <a
            href="#location"
            className="whitespace-nowrap shrink-0 py-1 hover:text-zinc-950 hover:underline hover:underline-offset-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 rounded-sm"
          >
            Локація
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[42px] items-center gap-2.5 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-orange-700 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
            aria-label={`Відкрити кошик. Товарів у кошику: ${totalItems}`}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Кошик</span>
            {totalItems > 0 && (
              <span className="font-mono text-xs font-medium tabular-nums text-orange-300">
                {totalItems} · {subtotal} ₴
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
