import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CraftAndReviews } from './components/CraftAndReviews';
import { CustomizerModal } from './components/CustomizerModal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import {
  SIZES,
  STORE_INFO,
  type AddonOption,
  type CartItem,
  type MenuItem,
  type SauceOption,
  type SizeOption,
} from './data/menuData';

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

  const showToast = (message: string) => {
    setToastMessage(message);
  };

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
    const addonKey = addons
      .map((a) => a.id)
      .sort()
      .join(',');
    const cartItemId = `${menuItem.id}__${size.id}__${sauce.id}__${addonKey}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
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
          quantity,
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
            ? { ...item, quantity: item.quantity + 1 }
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
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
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
          onSelectDish={(dish) => setCustomizingDish(dish)}
          onQuickAdd={handleQuickAdd}
        />
        <CraftAndReviews />
        <LocationSection />
      </main>

      <footer className="border-t border-zinc-800 bg-zinc-950 py-8 text-xs text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.brandName} · {STORE_INFO.city},{' '}
            {STORE_INFO.address}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#menu" className="hover:text-white transition-colors">
              Меню
            </a>
            <a href="#craft" className="hover:text-white transition-colors">
              Про мангал
            </a>
            <a href="#location" className="hover:text-white transition-colors">
              Як дістатися
            </a>
            <a
              href={STORE_INFO.phoneHref}
              className="font-mono tabular-nums text-zinc-300 hover:text-white transition-colors"
            >
              {STORE_INFO.phoneDisplay}
            </a>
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
        onClearCart={handleClearCart}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <Check className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="ml-2 text-xs font-semibold text-orange-400 hover:text-orange-300 cursor-pointer whitespace-nowrap"
          >
            До кошика
          </button>
        </div>
      )}
    </div>
  );
}
