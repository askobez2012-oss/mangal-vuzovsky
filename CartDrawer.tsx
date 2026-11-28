import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_INFO, type CartItem } from '../data/menuData';

type FulfillmentMode = 'pickup' | 'delivery';
type TimeOption = 'asap' | '15min' | '30min' | 'custom';

interface ConfirmedOrder {
  orderNumber: string;
  fulfillment: FulfillmentMode;
  customerName: string;
  phone: string;
  address?: string;
  readyTimeLabel: string;
  total: number;
  itemsCount: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [timeSlot, setTimeSlot] = useState<TimeOption>('asap');
  const [customTime, setCustomTime] = useState('18:30');
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const needsDeliveryFee =
    fulfillment === 'delivery' && subtotal > 0 && subtotal < STORE_INFO.freeDeliveryThreshold;
  const deliveryCost = needsDeliveryFee ? STORE_INFO.deliveryFee : 0;
  const grandTotal = subtotal + deliveryCost;

  const getReadyTimeLabel = (): string => {
    switch (timeSlot) {
      case 'asap':
        return fulfillment === 'pickup' ? 'За 7–10 хвилин' : 'За 25–35 хвилин';
      case '15min':
        return 'Через 15 хвилин';
      case '30min':
        return 'Через 30 хвилин';
      case 'custom':
        return `На ${customTime || 'обраний час'}`;
    }
  };

  const handleSubmitOrder = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = customerName.trim();
    const digitsCount = phone.replace(/\D/g, '').length;

    if (trimmedName.length < 2) {
      setFormError('Вкажіть, будь ласка, ваше ім’я (щонайменше 2 літери).');
      return;
    }
    if (digitsCount < 9) {
      setFormError('Перевірте номер телефону — потрібно щонайменше 9 цифр.');
      return;
    }
    if (fulfillment === 'delivery' && address.trim().length < 5) {
      setFormError('Вкажіть вулицю, будинок і під’їзд для доставки по району.');
      return;
    }

    setFormError(null);
    const randomNum = Math.floor(1000 + Math.random() * 8999);

    setConfirmedOrder({
      orderNumber: `МНВ-${randomNum}`,
      fulfillment,
      customerName: trimmedName,
      phone: phone.trim(),
      address: fulfillment === 'delivery' ? address.trim() : undefined,
      readyTimeLabel: getReadyTimeLabel(),
      total: grandTotal,
      itemsCount: totalCount,
    });
    onClearCart();
  };

  const handleResetAfterOrder = () => {
    setConfirmedOrder(null);
    setComment('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Кошик та оформлення замовлення"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl border-l border-zinc-200"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-zinc-950" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-zinc-950">
              {confirmedOrder ? 'Замовлення прийнято' : 'Ваше замовлення'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити кошик"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {confirmedOrder ? (
            <div className="flex flex-col items-start py-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>

              <p className="mt-4 font-mono text-sm font-semibold text-orange-700">
                Номер замовлення #{confirmedOrder.orderNumber}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-zinc-950">
                Дякуємо, {confirmedOrder.customerName}! Вже розпалюємо жар.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Наш мангальник уже отримав чек. Якщо потрібно щось уточнити, ми зателефонуємо на{' '}
                <span className="font-mono font-medium text-zinc-900">{confirmedOrder.phone}</span>.
              </p>

              <dl className="mt-6 w-full space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-zinc-500">Спосіб отримання</dt>
                  <dd className="font-medium text-zinc-950">
                    {confirmedOrder.fulfillment === 'pickup'
                      ? 'Самовивіз (вул. Шишкіна, 48А)'
                      : 'Доставка по району'}
                  </dd>
                </div>
                {confirmedOrder.address && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-zinc-500">Адреса доставки</dt>
                    <dd className="text-right font-medium text-zinc-950">
                      {confirmedOrder.address}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-2">
                  <dt className="text-zinc-500">Орієнтовний час</dt>
                  <dd className="font-medium text-zinc-950">{confirmedOrder.readyTimeLabel}</dd>
                </div>
                <div className="flex justify-between gap-2 border-t border-zinc-200 pt-3">
                  <dt className="font-semibold text-zinc-950">До сплати ({confirmedOrder.itemsCount} позиц.)</dt>
                  <dd className="font-mono text-base font-bold tabular-nums text-zinc-950">
                    {confirmedOrder.total} ₴
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleResetAfterOrder}
                className="mt-6 w-full min-h-[44px] rounded-lg bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600 cursor-pointer"
              >
                Повернутися до меню
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 text-base font-semibold text-zinc-950">Кошик поки порожній</p>
              <p className="mt-1.5 max-w-xs text-sm text-zinc-500">
                Оберіть соковиту шаурму з мангалу або напої, щоб оформити швидке замовлення.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
              >
                Перейти до меню
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-zinc-200">
                {items.map((item) => {
                  const addonsText = item.addons.map((a) => a.label).join(', ');
                  return (
                    <li key={item.cartItemId} className="py-4 first:pt-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-zinc-950">
                            {item.menuItem.name}
                          </h3>
                          {item.menuItem.customizable && (
                            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                              {item.size.label}
                              {item.sauce ? ` · ${item.sauce.label}` : ''}
                              {addonsText ? ` · ${addonsText}` : ''}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          aria-label={`Видалити ${item.menuItem.name}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-100 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                            aria-label="Зменшити кількість"
                            className="flex h-8 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-200/70 cursor-pointer rounded-l-lg"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center font-mono text-xs font-semibold tabular-nums text-zinc-950">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                            aria-label="Збільшити кількість"
                            className="flex h-8 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-200/70 cursor-pointer rounded-r-lg"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-semibold tabular-nums text-zinc-950">
                          {item.unitPrice * item.quantity} ₴
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4 border-t border-zinc-200 pt-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Отримання замовлення
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-xl bg-zinc-100 p-1 border border-zinc-200">
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        fulfillment === 'pickup'
                          ? 'bg-zinc-950 text-white shadow-xs'
                          : 'text-zinc-700 hover:text-zinc-950'
                      }`}
                    >
                      Самовивіз (0 ₴)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        fulfillment === 'delivery'
                          ? 'bg-zinc-950 text-white shadow-xs'
                          : 'text-zinc-700 hover:text-zinc-950'
                      }`}
                    >
                      Доставка по району
                    </button>
                  </div>
                  {fulfillment === 'pickup' ? (
                    <p className="mt-2 text-xs text-zinc-500">
                      Забрати можна на вул. Шишкіна, 48А без черги.
                    </p>
                  ) : (
                    <p className="mt-2 text-xs text-zinc-500">
                      Вузовський та Таїрова: 45 ₴ (від {STORE_INFO.freeDeliveryThreshold} ₴ — безкоштовно).
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium text-zinc-700">
                    Ваше ім’я
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Наприклад, Андрій"
                    className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium text-zinc-700">
                    Номер телефону
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+38 (067) 123-45-67"
                    className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 font-mono text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                  />
                </div>

                {fulfillment === 'delivery' && (
                  <div>
                    <label htmlFor="order-address" className="block text-xs font-medium text-zinc-700">
                      Адреса на Вузовському або Таїрова
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Вул. Левітана, 62, під’їзд 2"
                      className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="order-time" className="block text-xs font-medium text-zinc-700">
                    Коли приготувати
                  </label>
                  <select
                    id="order-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value as TimeOption)}
                    className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                  >
                    <option value="asap">Якнайшвидше (7–10 хв на мангалі)</option>
                    <option value="15min">Через 15 хвилин</option>
                    <option value="30min">Через 30 хвилин</option>
                    <option value="custom">На конкретний час</option>
                  </select>
                </div>

                {timeSlot === 'custom' && (
                  <div>
                    <label htmlFor="order-custom-time" className="block text-xs font-medium text-zinc-700">
                      Оберіть бажаний час (10:00–21:45)
                    </label>
                    <input
                      id="order-custom-time"
                      type="time"
                      min="10:00"
                      max="21:45"
                      value={customTime}
                      onChange={(e) => setCustomTime(e.target.value)}
                      className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 font-mono text-sm text-zinc-950 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="order-comment" className="block text-xs font-medium text-zinc-700">
                    Коментар до замовлення (необов’язково)
                  </label>
                  <textarea
                    id="order-comment"
                    rows={2}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Наприклад: добре підрум’янити лаваш, серветки з собою"
                    className="mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                  />
                </div>

                {formError && (
                  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {formError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {!confirmedOrder && items.length > 0 && (
          <div className="border-t border-zinc-200 bg-zinc-50 px-5 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Страви ({totalCount} шт.)</span>
                <span className="font-mono tabular-nums">{subtotal} ₴</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>{fulfillment === 'pickup' ? 'Самовивіз (Вузовський)' : 'Доставка'}</span>
                <span className="font-mono tabular-nums">
                  {deliveryCost === 0 ? 'Безкоштовно' : `${deliveryCost} ₴`}
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-200 pt-2 text-base font-bold text-zinc-950">
                <span>Разом до сплати</span>
                <span className="font-mono tabular-nums">{grandTotal} ₴</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-orange-500 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
            >
              <span>Підтвердити замовлення</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{grandTotal} ₴</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
