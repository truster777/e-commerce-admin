import { prisma } from "../../../lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AddToCartButton } from "./add-to-cart-button";
import { Header } from "../../header";
import type { Metadata } from "next";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const product = await prisma.product.findUnique({ where: { slug } });

    if (!product) return { title: "Товар не найден — Node" };

    return {
        title: `${product.name} — Node`,
        description: product.description,
    };
}

export default async function ProductPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    const product = await prisma.product.findUnique({
        where: { slug },
        include: { category: true },
    });

    // товара с таким slug нет - отдаём стандартную 404-страницу next.js
    if (!product) notFound();

    return (
        <div className="min-h-screen bg-bg text-ink">
            <Header />

            <main className="mx-auto max-w-6xl px-6 py-12">
                <Link href="/" className="text-sm text-ink-soft hover:text-ink">
                    ← Назад в каталог
                </Link>

                <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2">
                    <div className="aspect-square rounded-2xl overflow-hidden bg-line/50">
                        <img
                            src={`https://cataas.com/cat?width=800&height=800&unique=${product.id}`}
                            alt={product.name}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div>
                        <p className="font-mono text-sm text-accent">{product.category.name}</p>
                        <h1 className="font-display text-4xl font-bold tracking-tight mt-2">
                            {product.name}
                        </h1>
                        <p className="font-mono text-sm text-ink-soft mt-3">{product.spec}</p>

                        <p className="font-mono text-3xl mt-6">
                            {product.price.toLocaleString("ru-RU")} ₽
                        </p>

                        <p className="mt-6 text-ink-soft leading-relaxed">
                            {product.description}
                        </p>

                        <p className="mt-4 text-sm text-ink-soft">
                            {product.stock > 0
                                ? `В наличии: ${product.stock} шт.`
                                : "Нет в наличии"}
                        </p>

                        <AddToCartButton
                            productId={product.id}
                            slug={product.slug}
                            name={product.name}
                            price={product.price}
                            inStock={product.stock > 0}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}