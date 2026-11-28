import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/menuData';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const fullAddress = `${STORE_INFO.city}, ${STORE_INFO.address}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="location" className="bg-zinc-950 py-14 text-zinc-50 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-orange-400 uppercase">
                Де нас знайти
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Чекаємо на Вузовському
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-zinc-300">
                Зручно заїхати машиною або зайти пішки після прогулянки. Оформлюйте передзамовлення на сайті —
                і ми передамо гарячий пакунок рівно до вашого приходу.
              </p>

              <dl className="mt-8 space-y-5 border-t border-zinc-800 pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-zinc-400">Адреса та орієнтир</dt>
                    <dd className="mt-0.5 text-base font-medium text-white">
                      {STORE_INFO.city}, {STORE_INFO.address}
                    </dd>
                    <dd className="mt-0.5 text-sm text-zinc-400">{STORE_INFO.landmark}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-zinc-400">Графік роботи</dt>
                    <dd className="mt-0.5 text-base font-medium text-white">{STORE_INFO.hours}</dd>
                    <dd className="mt-0.5 text-sm text-zinc-400">
                      Без вихідних · Останнє замовлення о 21:45
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-zinc-400">Телефон для швидкого дзвінка</dt>
                    <dd className="mt-0.5">
                      <a
                        href={STORE_INFO.phoneHref}
                        className="font-mono text-base font-semibold tabular-nums text-white hover:text-orange-400 transition-colors"
                      >
                        {STORE_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-zinc-800 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span>Адресу скопійовано</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                    <span>Скопіювати адресу</span>
                  </>
                )}
              </button>

              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white whitespace-nowrap shrink-0"
              >
                <span>Маршрут на карті</span>
                <ExternalLink className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>

              <a
                href={STORE_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-orange-500 hover:text-white whitespace-nowrap shrink-0"
              >
                Telegram
              </a>

              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-orange-500 hover:text-white whitespace-nowrap shrink-0"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 p-5 sm:p-6">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Схема орієнтиру · мкрн Вузовський</span>
                <span className="font-mono text-zinc-300">Одеса</span>
              </div>

              <div className="my-4 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
                <svg
                  viewBox="0 0 560 320"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Схема розташування на мікрорайоні Вузовський: вулиця Шишкіна, 48А поруч із Люстдорфською дорогою"
                >
                  <rect width="560" height="320" fill="#09090B" />

                  <rect x="34" y="34" width="140" height="85" rx="6" fill="#18181B" stroke="#27272A" />
                  <rect x="206" y="34" width="170" height="85" rx="6" fill="#18181B" stroke="#27272A" />
                  <rect x="34" y="156" width="140" height="125" rx="6" fill="#18181B" stroke="#27272A" />
                  <rect x="206" y="156" width="170" height="125" rx="6" fill="#16221B" stroke="#23382C" />

                  <text x="291" y="222" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontFamily="Manrope, sans-serif">
                    Сквер на Вузовському
                  </text>

                  <path d="M0 138 H560" stroke="#3F3F46" strokeWidth="14" />
                  <path d="M190 0 V320" stroke="#3F3F46" strokeWidth="10" />
                  <path d="M412 0 L438 320" stroke="#52525B" strokeWidth="18" />
                  <path d="M0 296 H560" stroke="#27272A" strokeWidth="8" />

                  <text x="92" y="142" fill="#D4D4D8" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">
                    вул. Шишкіна
                  </text>
                  <text
                    x="432"
                    y="168"
                    fill="#E4E4E7"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Manrope, sans-serif"
                    transform="rotate(-84 432 168)"
                  >
                    Люстдорфська дорога
                  </text>
                  <text x="198" y="24" fill="#A1A1AA" fontSize="10" fontFamily="Manrope, sans-serif">
                    пров. Шишкіна
                  </text>

                  <circle cx="348" cy="138" r="22" fill="#EA580C" opacity="0.22" />
                  <circle cx="348" cy="138" r="10" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2.5" />

                  <rect x="218" y="72" width="182" height="44" rx="8" fill="#18181B" stroke="#EA580C" strokeWidth="1.5" />
                  <text x="309" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Manrope, sans-serif">
                    Мангал на Вузовському
                  </text>
                  <text x="309" y="108" textAnchor="middle" fill="#FB923C" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    вул. Шишкіна, 48А
                  </text>
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                <span>Доставка по Вузовському та Таїрова — 45 ₴</span>
                <span className="font-mono tabular-nums text-zinc-200">
                  Від 500 ₴ — безкоштовно
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
