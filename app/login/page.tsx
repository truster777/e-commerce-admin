"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        const result = await signIn("credentials", { email, password, redirect: false });

        if (result?.error) {
            setError("Неверный email или пароль");
            return;
        }
        router.push("/");
        router.refresh(); // чтобы шапка сразу подхватила новую сессию
    }

    return (
        <div className="min-h-screen bg-bg text-ink flex items-center justify-center px-6">
            <div className="w-full max-w-sm">
                <Link href="/" className="font-display text-xl font-bold tracking-tight">Node</Link>
                <h1 className="font-display text-2xl font-bold mt-6">Вход</h1>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-ink focus:outline-none"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-ink focus:outline-none"
                        required
                    />

                    {error && <p className="text-sm text-red-500">{error}</p>}

                    <button
                        type="submit"
                        className="w-full rounded-full bg-ink px-6 py-3 text-sm font-medium text-white hover:bg-accent transition-colors"
                    >
                        Войти
                    </button>
                </form>

                <p className="mt-6 text-sm text-ink-soft">
                    Нет аккаунта? <Link href="/register" className="text-accent hover:underline">Зарегистрироваться</Link>
                </p>
            </div>
        </div>
    );
}