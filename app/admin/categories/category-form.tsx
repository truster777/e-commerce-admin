"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function CategoryForm() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setIsSaving(true);
        setError("");

        const response = await fetch("/api/admin/categories", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, slug }),
        });

        if (!response.ok) {
            setError("Не удалось создать категорию");
            setIsSaving(false);
            return;
        }

        setName("");
        setSlug("");
        setIsSaving(false);
        router.refresh();
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3 rounded-2xl border border-line p-5">
            <div>
                <label className="text-sm text-ink-soft">Название</label>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm focus:border-ink focus:outline-none"
                    required
                />
            </div>
            <div>
                <label className="text-sm text-ink-soft">Slug</label>
                <input
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm font-mono focus:border-ink focus:outline-none"
                    required
                />
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button
                type="submit"
                disabled={isSaving}
                className="w-full rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-white hover:bg-accent transition-colors disabled:opacity-50"
            >
                {isSaving ? "Создаём..." : "Добавить"}
            </button>
        </form>
    );
}