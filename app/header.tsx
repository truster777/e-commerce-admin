"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "../lib/cart-context";

export function Header() {
    const { totalCount } = useCart();
    const { data: session } = useSession();

    return (
        <header className="border-b border-line">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
                <Link href="/" className="font-display text-xl font-bold tracking-tight">
                    Node
                </Link>
                <nav className="hidden gap-8 text-sm text-ink-soft sm:flex">
                    <Link href="/" className="hover:text-ink">Каталог</Link>
                </nav>
                <div className="flex items-center gap-4">
                    {session ? (
                        <>
                            <Link href="/orders" className="text-sm text-ink-soft hover:text-ink">
                                Мои заказы
                            </Link>
                            <span className="text-sm text-ink-soft hidden sm:inline">
                                {session.user.name ?? session.user.email}
                            </span>
                            <button
                                onClick={() => signOut()}
                                className="text-sm text-ink-soft hover:text-ink"
                            >
                                Выйти
                            </button>
                        </>
                    ) : (
                        <Link href="/login" className="text-sm text-ink-soft hover:text-ink">
                            Войти
                        </Link>
                    )}
                    <Link
                        href="/cart"
                        className="rounded-full border border-line px-4 py-2 text-sm hover:border-ink transition-colors"
                    >
                        Корзина ({totalCount})
                    </Link>
                </div>
            </div>
        </header>
    );
}