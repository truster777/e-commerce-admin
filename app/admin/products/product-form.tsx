"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Category = { id: string; name: string };

type ProductFormValues = {
    id?: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    spec: string;
    stock: number;
    categoryId: string;
};

export function ProductForm({
    categories,
    initialValues,
}: {
    categories: Category[];
    initialValues?: ProductFormValues;
}) {
    const router = useRouter();
    const isEditing = Boolean(initialValues?.id);

    const [values, setValues] = useState<ProductFormValues>(
        initialValues ?? {
            name: "",
            slug: "",
            description: "",
            price: 0,
            spec: "",
            stock: 0,
            categoryId: categories[0]?.id ?? "",
        }
    );
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    function updateField<K extends keyof ProductFormValues>(field: K, value: ProductFormValues[K]) {
        setValues((prev) => ({ ...prev, [field]: value }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setIsSaving(true);
        setError("");

        const url = isEditing ? `/api/admin/products/${initialValues!.id}` : "/api/admin/products";
        const method = isEditing ? "PATCH" : "POST";

        const response = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
        });

        if (!response.ok) {
            setError("Не удалось сохранить товар. Проверь, что все поля заполнены верно.");
            setIsSaving(false);
            return;
        }

        router.push("/admin/products");
        router.refresh();
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
            <div>
                <label className="text-sm text-ink-soft">Название</label>
                <input
                    value={values.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line px-4 py-2.5 text-sm focus:border-ink focus:outline-none"
                    required
                />
            </div>

            <div>
                <label className="text-sm text-ink-soft">Slug (для адреса страницы, латиницей)</label>
                <input
                    value={values.slug}
                    onChange={(e) => updateField("slug", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line px-4 py-2.5 text-sm font-mono focus:border-ink focus:outline-none"
                    required
                />
            </div>

            <div>
                <label className="text-sm text-ink-soft">Категория</label>
                <select
                    value={values.categoryId}
                    onChange={(e) => updateField("categoryId", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line px-4 py-2.5 text-sm focus:border-ink focus:outline-none"
                >
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-sm text-ink-soft">Цена, ₽</label>
                    <input
                        type="number"
                        value={values.price}
                        onChange={(e) => updateField("price", Number(e.target.value))}
                        className="mt-1 w-full rounded-lg border border-line px-4 py-2.5 text-sm font-mono focus:border-ink focus:outline-none"
                        required
                        min={0}
                    />
                </div>
                <div>
                    <label className="text-sm text-ink-soft">Остаток на складе</label>
                    <input
                        type="number"
                        value={values.stock}
                        onChange={(e) => updateField("stock", Number(e.target.value))}
                        className="mt-1 w-full rounded-lg border border-line px-4 py-2.5 text-sm font-mono focus:border-ink focus:outline-none"
                        required
                        min={0}
                    />
                </div>
            </div>

            <div>
                <label className="text-sm text-ink-soft">Характеристики (кратко, напр. "27&quot; / 165Hz / QHD")</label>
                <input
                    value={values.spec}
                    onChange={(e) => updateField("spec", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line px-4 py-2.5 text-sm font-mono focus:border-ink focus:outline-none"
                />
            </div>

            <div>
                <label className="text-sm text-ink-soft">Описание</label>
                <textarea
                    value={values.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    rows={4}
                    className="mt-1 w-full rounded-lg border border-line px-4 py-2.5 text-sm focus:border-ink focus:outline-none"
                />
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <button
                type="submit"
                disabled={isSaving}
                className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white hover:bg-accent transition-colors disabled:opacity-50"
            >
                {isSaving ? "Сохраняем..." : isEditing ? "Сохранить изменения" : "Создать товар"}
            </button>
        </form>
    );
}