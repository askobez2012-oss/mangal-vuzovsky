import { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import {
  ADDONS,
  SAUCES,
  SIZES,
  type AddonOption,
  type MenuItem,
  type SauceOption,
  type SizeOption,
} from '../data/menuData';
import { DishVisual } from './DishArtwork';

interface CustomizerModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToCart: (payload: {
    menuItem: MenuItem;
    size: SizeOption;
    sauce: SauceOption;
    addons: AddonOption[];
    quantity: number;
    unitPrice: number;
  }) => void;
}

export function CustomizerModal({ dish, onClose, onAddToCart }: CustomizerModalProps) {
  const [selectedSize, setSelectedSize] = useState<SizeOption>(SIZES[0]);
  const [selectedSauce, setSelectedSauce] = useState<SauceOption>(SAUCES[0]);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!dish) return;
    setSelectedSize(SIZES[0]);
    setSelectedSauce(SAUCES[0]);
    setSelectedAddonIds([]);
    setQuantity(1);
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  const selectedAddons = ADDONS.filter((addon) => selectedAddonIds.includes(addon.id));
  const addonsPrice = selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
  const unitPrice = dish.basePrice + selectedSize.priceDelta + addonsPrice;
  const totalPrice = unitPrice * quantity;
  const totalWeight = dish.baseWeight + selectedSize.weightDelta;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = () => {
    onAddToCart({
      menuItem: dish,
      size: selectedSize,
      sauce: selectedSauce,
      addons: selectedAddons,
      quantity,
      unitPrice,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-950/65 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-xl sm:rounded-2xl border border-zinc-200"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative h-44 w-full shrink-0 bg-zinc-900 sm:h-52">
          <DishVisual item={dish} />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/20 to-transparent"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити вікно вибору"
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950/80 text-white transition-colors hover:bg-zinc-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <p className="text-xs text-zinc-300">
              {dish.categoryLabel} <span aria-hidden="true">·</span>{' '}
              <span className="font-mono tabular-nums">
                {totalWeight} {dish.unit}
              </span>
            </p>
            <h3 id="customizer-title" className="mt-1 font-display text-2xl font-bold leading-tight">
              {dish.name}
            </h3>
          </div>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-zinc-600">{dish.description}</p>

          <div>
            <p className="text-sm font-semibold text-zinc-950">Оберіть розмір</p>
            <div className="mt-2.5 grid grid-cols-2 gap-3">
              {SIZES.map((size) => {
                const isSelected = selectedSize.id === size.id;
                const displayWeight = dish.baseWeight + size.weightDelta;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
                      isSelected
                        ? 'border-zinc-950 bg-zinc-950 text-white'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-900 hover:border-zinc-400'
                    }`}
                  >
                    <span className="text-sm font-semibold">{size.label}</span>
                    <span
                      className={`mt-1 font-mono text-xs tabular-nums ${
                        isSelected ? 'text-zinc-300' : 'text-zinc-500'
                      }`}
                    >
                      {displayWeight} {dish.unit}{' '}
                      {size.priceDelta > 0 ? `(+${size.priceDelta} ₴)` : '(базова)'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-zinc-950">Соус на вибір</p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SAUCES.map((sauce) => {
                const isSelected = selectedSauce.id === sauce.id;
                return (
                  <button
                    key={sauce.id}
                    type="button"
                    onClick={() => setSelectedSauce(sauce)}
                    className={`flex items-start justify-between gap-2 rounded-xl border p-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
                      isSelected
                        ? 'border-orange-600 bg-orange-50/70 text-zinc-950'
                        : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">{sauce.label}</p>
                      <p className="mt-0.5 text-xs leading-snug text-zinc-500">
                        {sauce.description}
                      </p>
                    </div>
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        isSelected
                          ? 'border-orange-600 bg-orange-600 text-white'
                          : 'border-zinc-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="h-3 w-3" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-zinc-950">Додаткові інгредієнти</p>
            <div className="mt-2.5 divide-y divide-zinc-100 rounded-xl border border-zinc-200 bg-white">
              {ADDONS.map((addon) => {
                const checked = selectedAddonIds.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className="flex min-h-[46px] cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-zinc-50 transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                        className="h-4 w-4 rounded border-zinc-300 accent-orange-600"
                      />
                      <span className="text-sm text-zinc-900">{addon.label}</span>
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-zinc-600">
                      {addon.price > 0 ? `+${addon.price} ₴` : '0 ₴'}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-zinc-200 bg-zinc-50 px-5 py-4 sm:px-6">
          <div className="flex items-center rounded-lg border border-zinc-300 bg-white">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Зменшити кількість"
              className="flex h-10 w-10 items-center justify-center text-zinc-700 hover:bg-zinc-100 cursor-pointer rounded-l-lg"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="w-8 text-center font-mono text-sm font-semibold tabular-nums text-zinc-950">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(20, q + 1))}
              aria-label="Збільшити кількість"
              className="flex h-10 w-10 items-center justify-center text-zinc-700 hover:bg-zinc-100 cursor-pointer rounded-r-lg"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-orange-500 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
          >
            <span>Додати в кошик</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{totalPrice} ₴</span>
          </button>
        </div>
      </div>
    </div>
  );
}
