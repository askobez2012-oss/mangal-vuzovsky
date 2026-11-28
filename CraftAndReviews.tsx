import { NEIGHBOR_REVIEWS } from '../data/menuData';

export function CraftAndReviews() {
  return (
    <section
      id="craft"
      className="border-y border-zinc-200 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-orange-700 uppercase">
              Чому смакує інакше
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Свій мангал на районі без компромісів
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              Ми відкрили цю точку на Вузовському для сусідів, друзів і всіх, хто повертається з роботи чи моря.
              Замість вертикального електровертіла ми тримаємо живий жар із дубового та фруктового вугілля.
            </p>
            <p className="mt-3 text-base leading-relaxed text-zinc-600">
              М’ясо нарізаємо вручну перед самим замовленням, а вже загорнуту шаурму підсушуємо на решітці —
              так лаваш тримає форму і не розмокає дорогою додому.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-6">
              <div>
                <dt className="text-xs text-zinc-500">Час приготування</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums text-zinc-950">
                  7–10 хв
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Вага стандартної порції</dt>
                <dd className="mt-1 font-mono text-2xl font-semibold tabular-nums text-zinc-950">
                  420+ г
                </dd>
              </div>
            </dl>
          </div>

          <div id="reviews" className="lg:col-span-7">
            <div className="flex items-baseline justify-between border-b border-zinc-200 pb-4">
              <h3 className="font-display text-2xl font-bold text-zinc-950">
                Відгуки сусідів із Вузовського
              </h3>
              <span className="text-xs text-zinc-500">Живі враження гостей</span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4">
              {NEIGHBOR_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 p-5"
                >
                  <p className="text-sm leading-relaxed text-zinc-800 sm:text-base">
                    «{review.quote}»
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 pt-3 text-xs">
                    <span className="font-semibold text-zinc-950">
                      {review.author}{' '}
                      <span className="font-normal text-zinc-500">· {review.street}</span>
                    </span>
                    <span className="text-orange-700 font-medium">{review.dishNote}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
