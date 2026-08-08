export const dynamic = "force-dynamic";

import { prisma } from "../../../lib/prisma";
import Link from "next/link";
import { DeleteProductButton } from "./delete-button";

export default async function AdminProductsPage() {
    const products = await prisma.product.findMany({
        include: { category: true },
        orderBy: { createdAt: "desc" },
    });

    return (
        <div>
            <div className="flex items-center justify-between">
                <h1 className="font-display text-2xl font-bold tracking-tight">Товары</h1>
                <Link
                    href="/admin/products/new"
                    className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-accent transition-colors"
                >
                    + Добавить товар
                </Link>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-160 text-sm">
                    <thead>
                        <tr className="border-b border-line text-left text-ink-soft">
                            <th className="px-5 py-3 font-normal">Товар</th>
                            <th className="px-5 py-3 font-normal">Категория</th>
                            <th className="px-5 py-3 font-normal">Цена</th>
                            <th className="px-5 py-3 font-normal">Остаток</th>
                            <th className="px-5 py-3 font-normal"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td className="px-5 py-3 font-medium">{product.name}</td>
                                <td className="px-5 py-3 text-ink-soft">{product.category.name}</td>
                                <td className="px-5 py-3 font-mono">{product.price.toLocaleString("ru-RU")} ₽</td>
                                <td className="px-5 py-3 font-mono">
                                    <span className={product.stock < 5 ? "text-red-500" : ""}>
                                        {product.stock}
                                    </span>
                                </td>
                                <td className="px-5 py-3 text-right">
                                    <Link
                                        href={`/admin/products/${product.id}`}
                                        className="text-accent hover:underline mr-4"
                                    >
                                        Изменить
                                    </Link>
                                    <DeleteProductButton productId={product.id} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}