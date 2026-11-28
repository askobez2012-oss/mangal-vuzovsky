import { useState } from 'react';
import { Plus, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS, type CategoryId, type MenuItem } from '../data/menuData';
import { DishVisual } from './DishArtwork';

interface MenuSectionProps {
  onSelectDish: (dish: MenuItem) => void;
  onQuickAdd: (dish: MenuItem) => void;
}

export function MenuSection({ onSelectDish, onQuickAdd }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');

  const filteredItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-orange-700 uppercase">
            Смажимо на замовлення
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Меню мангалу
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Фільтр категорій меню"
          className="flex flex-wrap items-center gap-1.5 rounded-xl bg-zinc-100 p-1.5 border border-zinc-200"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
                  isActive
                    ? 'bg-zinc-950 text-white shadow-sm'
                    : 'text-zinc-700 hover:bg-zinc-200/70 hover:text-zinc-950'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
              <DishVisual item={item} />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                <span>
                  {item.categoryLabel} <span aria-hidden="true">·</span>{' '}
                  <span className="font-mono tabular-nums">
                    {item.baseWeight} {item.unit}
                  </span>
                </span>
                {item.highlightNote && (
                  <span className="font-medium text-orange-700">{item.highlightNote}</span>
                )}
              </div>

              <h3 className="mt-2 text-lg font-semibold leading-snug text-zinc-950">
                {item.name}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                {item.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-zinc-100 pt-4">
                <div>
                  <span className="font-mono text-lg font-semibold tabular-nums text-zinc-950">
                    {item.basePrice} ₴
                  </span>
                  {item.customizable && (
                    <span className="ml-1.5 text-xs text-zinc-500">від</span>
                  )}
                </div>

                {item.customizable ? (
                  <button
                    type="button"
                    onClick={() => onSelectDish(item)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-orange-600 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Обрати склад</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onQuickAdd(item)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
                  >
                    <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>У кошик</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
