import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CartDrawer } from './CartDrawer';
import { CraftAndReviews } from './CraftAndReviews';
import { CustomizerModal } from './CustomizerModal';
import { Header } from './Header';
import { Hero } from './Hero';
import { LocationSection } from './LocationSection';
import { MenuSection } from './MenuSection';
import {
  SIZES,
  STORE_INFO,
  type AddonOption,
  type CartItem,
  type MenuItem,
  type SauceOption,
  type SizeOption,
} from './menuData';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [customizingDish, setCustomizingDish] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (message: string) => setToastMessage(message);

  const handleAddCustomizedItem = ({
    menuItem,
    size,
    sauce,
    addons,
    quantity,
    unitPrice,
  }: {
    menuItem: MenuItem;
    size: SizeOption;
    sauce: SauceOption;
    addons: AddonOption[];
    quantity: number;
    unitPrice: number;
  }) => {
    const addonKey = addons.map((a) => a.id).sort().join(',');
    const cartItemId = `${menuItem.id}__${size.id}__${sauce.id}__${addonKey}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);

      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item,
        );
      }

      return [
        ...prev,
        {
          cartItemId,
          menuItem,
          size,
          sauce,
          addons,
          quantity: Math.min(99, quantity),
          unitPrice,
        },
      ];
    });

    showToast(`Додано: ${menuItem.name}`);
  };

  const handleQuickAdd = (dish: MenuItem) => {
    const cartItemId = `${dish.id}__standard__none__`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);

      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: Math.min(99, item.quantity + 1) }
            : item,
        );
      }

      return [
        ...prev,
        {
          cartItemId,
          menuItem: dish,
          size: SIZES[0],
          sauce: null,
          addons: [],
          quantity: 1,
          unitPrice: dish.basePrice,
        },
      ];
    });

    showToast(`Додано: ${dish.name}`);
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: Math.max(0, Math.min(99, item.quantity + delta)) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.cartItemId !== cartItemId),
    );
  };

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <Header
        totalItems={totalItems}
        subtotal={subtotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Hero />
        <MenuSection
          onSelectDish={setCustomizingDish}
          onQuickAdd={handleQuickAdd}
        />
        <CraftAndReviews />
        <LocationSection />
      </main>

      <footer className="border-t border-zinc-800 bg-zinc-950 py-8 text-xs text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.brandName} ·{' '}
            {STORE_INFO.city}, {STORE_INFO.address}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#menu" className="transition-colors hover:text-white">
              Меню
            </a>
            <a href="#craft" className="transition-colors hover:text-white">
              Про мангал
            </a>
            <a href="#location" className="transition-colors hover:text-white">
              Як дістатися
            </a>
            {STORE_INFO.phoneDisplay && (
              <a
                href={STORE_INFO.phoneHref}
                className="font-mono tabular-nums text-zinc-300 transition-colors hover:text-white"
              >
                {STORE_INFO.phoneDisplay}
              </a>
            )}
          </div>
        </div>
      </footer>

      <CustomizerModal
        dish={customizingDish}
        onClose={() => setCustomizingDish(null)}
        onAddToCart={handleAddCustomizedItem}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <Check
            className="h-4 w-4 shrink-0 text-emerald-400"
            aria-hidden="true"
          />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="ml-2 cursor-pointer whitespace-nowrap text-xs font-semibold text-orange-400 hover:text-orange-300"
          >
            До кошика
          </button>
        </div>
      )}
    </div>
  );
}
