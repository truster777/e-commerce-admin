"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        const response = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            setError(data.error ?? "Что-то пошло не так");
            return;
        }

        // сразу логиним юзера после успешной регистрации, чтобы не заставлять вводить пароль дважды
        await signIn("credentials", { email, password, redirect: false });
        router.push("/");
        router.refresh();
    }

    return (
        <div className="min-h-screen bg-bg text-ink flex items-center justify-center px-6">
            <div className="w-full max-w-sm">
                <Link href="/" className="font-display text-xl font-bold tracking-tight">Node</Link>
                <h1 className="font-display text-2xl font-bold mt-6">Регистрация</h1>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <input
                        type="text"
                        placeholder="Имя"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-lg border border-line px-4 py-3 text-sm focus:border-ink focus:outline-none"
                    />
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
                        minLength={6}
                    />

                    {error && <p className="text-sm text-red-500">{error}</p>}

                    <button
                        type="submit"
                        className="w-full rounded-full bg-ink px-6 py-3 text-sm font-medium text-white hover:bg-accent transition-colors"
                    >
                        Создать аккаунт
                    </button>
                </form>

                <p className="mt-6 text-sm text-ink-soft">
                    Уже есть аккаунт? <Link href="/login" className="text-accent hover:underline">Войти</Link>
                </p>
            </div>
        </div>
    );
}