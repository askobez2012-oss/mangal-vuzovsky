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
            <div className="border-b border-zinc-200 pb-4">
              <h3 className="font-display text-2xl font-bold text-zinc-950">
                Відгуки гостей
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                Тут публікуватимуться відгуки після підтвердження їхніх авторів.
              </p>
            </div>
            <div className="mt-6 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6">
              <p className="text-sm leading-relaxed text-zinc-600">
                Поки що немає підтверджених відгуків. Ми не показуємо вигадані оцінки чи коментарі — цей розділ
                буде оновлено, коли з’являться реальні відгуки гостей.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
