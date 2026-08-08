import { prisma } from "../lib/prisma";
import Link from "next/link";
import { Header } from "./header";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category: activeSlug } = await searchParams;

  const [categories, products] = await Promise.all([
    prisma.category.findMany(),
    prisma.product.findMany({
      where: activeSlug ? { category: { slug: activeSlug } } : undefined,
      include: { category: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Header />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-mono text-sm text-accent mb-4">// электроника без лишнего</p>
        <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight max-w-2xl leading-tight">
          Техника, которая не отвлекает от дела.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink-soft">
          Отобранные гаджеты для тех, кому важен результат, а не коробка с логотипом.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${!activeSlug
                ? "border-ink bg-ink text-white"
                : "border-line text-ink-soft hover:border-ink hover:text-ink"
              }`}
          >
            Все товары
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/?category=${cat.slug}`}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${activeSlug === cat.slug
                  ? "border-ink bg-ink text-white"
                  : "border-line text-ink-soft hover:border-ink hover:text-ink"
                }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        {products.length === 0 ? (
          <p className="text-ink-soft">В этой категории пока нет товаров.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group rounded-2xl border border-line p-5 hover:border-ink transition-colors"
              >
                <div className="aspect-square rounded-xl bg-line/50 mb-4 overflow-hidden">
                  <img
                    src={`https://cataas.com/cat?width=500&height=500&unique=${product.id}`}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="text-xs text-ink-soft font-mono">{product.category.name}</p>
                <h3 className="font-display text-lg font-medium mt-1">{product.name}</h3>
                <p className="font-mono text-xs text-ink-soft mt-1">{product.spec}</p>
                <p className="font-mono text-base mt-3">
                  {product.price.toLocaleString("ru-RU")} ₽
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}