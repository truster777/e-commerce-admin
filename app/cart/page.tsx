"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useCart } from "../../lib/cart-context";
import { Header } from "../header";

export default function CartPage() {
    const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart();
    const { data: session } = useSession();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    async function handleCheckout() {
        if (!session) {
            router.push("/login");
            return;
        }

        setIsSubmitting(true);
        setError("");

        const response = await fetch("/api/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items }),
        });

        const data = await response.json();

        if (!response.ok) {
            setError(data.error ?? "Не удалось оформить заказ");
            setIsSubmitting(false);
            return;
        }

        clearCart();
        router.push("/orders");
    }

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-bg text-ink">
                <Header />
                <div className="mx-auto max-w-6xl px-6 py-24 text-center">
                    <p className="text-ink-soft">Корзина пуста.</p>
                    <Link href="/" className="mt-4 inline-block text-accent hover:underline">
                        Вернуться в каталог
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-bg text-ink">
            <Header />
            <main className="mx-auto max-w-3xl px-6 py-12">
                <h1 className="font-display text-3xl font-bold tracking-tight">Корзина</h1>

                <div className="mt-8 divide-y divide-line">
                    {items.map((item) => (
                        <div key={item.productId} className="flex items-center gap-4 py-5">
                            <div className="flex-1">
                                <Link href={`/product/${item.slug}`} className="font-medium hover:text-accent">
                                    {item.name}
                                </Link>
                                <p className="font-mono text-sm text-ink-soft mt-1">
                                    {item.price.toLocaleString("ru-RU")} ₽
                                </p>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                    className="h-8 w-8 rounded-full border border-line hover:border-ink"
                                >
                                    −
                                </button>
                                <span className="font-mono w-6 text-center">{item.quantity}</span>
                                <button
                                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                    className="h-8 w-8 rounded-full border border-line hover:border-ink"
                                >
                                    +
                                </button>
                            </div>

                            <p className="font-mono w-24 text-right">
                                {(item.price * item.quantity).toLocaleString("ru-RU")} ₽
                            </p>

                            <button
                                onClick={() => removeItem(item.productId)}
                                className="text-ink-soft hover:text-ink text-sm"
                            >
                                Убрать
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
                    <span className="text-lg">Итого</span>
                    <span className="font-mono text-2xl">{totalPrice.toLocaleString("ru-RU")} ₽</span>
                </div>

                {error && <p className="text-sm text-red-500 mt-4">{error}</p>}

                <button
                    onClick={handleCheckout}
                    disabled={isSubmitting}
                    className="mt-6 w-full rounded-full bg-ink px-6 py-4 text-sm font-medium text-white hover:bg-accent transition-colors disabled:opacity-50"
                >
                    {isSubmitting ? "Оформляем..." : session ? "Оформить заказ" : "Войти и оформить"}
                </button>
            </main>
        </div>
    );
}