export const dynamic = "force-dynamic";
import { prisma } from "../../../lib/prisma";
import { OrderStatusSelect } from "./order-status-select";



export default async function AdminOrdersPage() {
    const orders = await prisma.order.findMany({
        include: { user: true, items: { include: { product: true } } },
        orderBy: { createdAt: "desc" },
    });

    return (
        <div>
            <h1 className="font-display text-2xl font-bold tracking-tight">Заказы</h1>

            <div className="mt-8 space-y-4">
                {orders.length === 0 && <p className="text-ink-soft">Заказов пока нет.</p>}

                {orders.map((order) => (
                    <div key={order.id} className="rounded-2xl border border-line p-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="font-mono text-sm text-ink-soft">
                                    #{order.id.slice(0, 8)} · {order.createdAt.toLocaleDateString("ru-RU")}
                                </p>
                                <p className="text-sm mt-1">{order.user.name ?? order.user.email}</p>
                            </div>
                            <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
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
        </div>
    );
}