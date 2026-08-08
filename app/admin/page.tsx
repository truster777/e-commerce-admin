export const dynamic = "force-dynamic";
import { prisma } from "../../lib/prisma";


export default async function AdminOverview() {
    const [productsCount, ordersCount, revenue, lowStock] = await Promise.all([
        prisma.product.count(),
        prisma.order.count(),
        prisma.order.aggregate({ _sum: { total: true } }),
        prisma.product.count({ where: { stock: { lt: 5 } } }),
    ]);

    const stats = [
        { label: "Товаров", value: productsCount },
        { label: "Заказов", value: ordersCount },
        { label: "Выручка", value: `${(revenue._sum.total ?? 0).toLocaleString("ru-RU")} ₽` },
        { label: "Мало на складе", value: lowStock },
    ];

    return (
        <div>
            <h1 className="font-display text-2xl font-bold tracking-tight">Обзор</h1>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-line p-5">
                        <p className="text-sm text-ink-soft">{stat.label}</p>
                        <p className="font-mono text-2xl mt-2">{stat.value}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}