import { useState } from 'react';
import { ArrowDown, Flame, MapPin } from 'lucide-react';
import { STORE_INFO } from './menuData';

const HERO_IMAGE_PATH = `${import.meta.env.BASE_URL}hero_mangal_shawarma_1795862637619.jpg`;

const CRAFT_PILLARS = [
  {
    index: '01.',
    title: 'Справжній мангал і вугілля',
    detail: 'М’ясо смажиться на деревному вугіллі — без газових пальників та електричних грилів.',
  },
  {
    index: '02.',
    title: 'Фірмові соуси з нуля',
    detail: 'Щодня збиваємо часниковий, томатний із кінзою та гостру домашню аджику.',
  },
  {
    index: '03.',
    title: 'Свіже м’ясо щоранку',
    detail: 'Маринуємо охолоджене куряче стегно та добірну телятину партіями під денний потік.',
  },
  {
    index: '04.',
    title: 'Готово за 7 хвилин',
    detail: 'Замовляйте онлайн дорогою додому й забирайте гарячий пакунок без черги.',
  },
];

export function Hero() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="bg-zinc-950 text-zinc-50 border-b border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-zinc-400">
              {STORE_INFO.city} <span aria-hidden="true">·</span> {STORE_INFO.district}{' '}
              <span aria-hidden="true">·</span> {STORE_INFO.address}
            </p>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-white leading-[1.06]"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              Справжня шаурма на живому вугіллі
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Смажимо соковите м’ясо на справжньому мангалі просто тут, на Вузовському. Хрусткий лаваш із решітки,
              аромат димку та домашні соуси — забирайте гарячою без черги.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-orange-500 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                <span>Замовити зараз</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#location"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-zinc-700 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:border-zinc-500 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                <MapPin className="h-4 w-4 text-orange-400 shrink-0" aria-hidden="true" />
                <span>Де ми на Вузовському</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-zinc-800 pt-5 text-xs text-zinc-400">
              <span className="font-medium text-zinc-200">{STORE_INFO.hours}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">Видача: {STORE_INFO.prepTime}</span>
              {STORE_INFO.phoneDisplay && (
                <span aria-hidden="true">·</span>
              )}
              {STORE_INFO.phoneDisplay && (
                <a
                  href={STORE_INFO.phoneHref}
                  className="font-mono tabular-nums text-zinc-200 hover:text-orange-400 transition-colors"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
              {!heroImgFailed ? (
                <>
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Шаурма у підрум'яненому лаваші на решітці мангалу з деревним вугіллям"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/15 to-transparent"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-orange-950/40 p-8 text-center">
                  <Flame className="h-12 w-12 text-orange-500" aria-hidden="true" />
                  <p className="mt-4 font-display text-2xl font-semibold text-white">
                    Живий вогонь і деревне вугілля
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-zinc-400">
                    Шаурма на мангалі, Одеса, Вузовський
                  </p>
                </div>
              )}

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-zinc-200">
                <span>Свіжа партія з жару</span>
                <span className="font-mono tabular-nums text-zinc-300">10:00 – 22:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-zinc-800 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar.index} className="flex flex-col">
              <span className="font-mono text-xs font-medium text-orange-400 tabular-nums">
                {pillar.index}
              </span>
              <h2 className="mt-1.5 text-base font-semibold text-white">{pillar.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
