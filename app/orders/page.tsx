export const dynamic = "force-dynamic";

import { auth } from "../../lib/auth";
import { prisma } from "../../lib/prisma";
import { redirect } from "next/navigation";
import { Header } from "../header";

export default async function OrdersPage() {
    const session = await auth();
    if (!session?.user) redirect("/login");

    const orders = await prisma.order.findMany({
        where: { userId: session.user.id },
        include: { items: { include: { product: true } } },
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="min-h-screen bg-bg text-ink">
            <Header />
            <main className="mx-auto max-w-3xl px-6 py-12">
                <h1 className="font-display text-3xl font-bold tracking-tight">Мои заказы</h1>

                {orders.length === 0 ? (
                    <p className="mt-6 text-ink-soft">Заказов пока нет.</p>
                ) : (
                    <div className="mt-8 space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="rounded-2xl border border-line p-6">
                                <div className="flex items-center justify-between">
                                    <p className="font-mono text-sm text-ink-soft">
                                        #{order.id.slice(0, 8)} · {order.createdAt.toLocaleDateString("ru-RU")}
                                    </p>
                                    <span className="rounded-full bg-line/50 px-3 py-1 text-xs font-mono">
                                        {order.status}
                                    </span>
                                </div>
                                <div className="mt-4 divide-y divide-line">
                                    {order.items.map((item) => (
                                        <div key={item.id} className="flex justify-between py-2 text-sm">
                                            <span>{item.product.name} × {item.quantity}</span>
                                            <span className="font-mono">{(item.price * item.quantity).toLocaleString("ru-RU")} ₽</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-4 flex justify-between border-t border-line pt-4 font-mono">
                                    <span>Итого</span>
                                    <span>{order.total.toLocaleString("ru-RU")} ₽</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}