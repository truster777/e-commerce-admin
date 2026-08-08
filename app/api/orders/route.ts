import { NextResponse } from "next/server";
import { auth } from "../../../lib/auth";
import { prisma } from "../../../lib/prisma";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Нужно войти в аккаунт" }, { status: 401 });
  }

  const { items } = await request.json();

  if (!items || items.length === 0) {
    return NextResponse.json({ error: "Корзина пуста" }, { status: 400 });
  }

  try {
    const order = await prisma.$transaction(async (tx) => {
      // сверяем остатки с живыми данными из базы, а не с тем, что прислал браузер 
      // клиенту не верим, цену и наличие товара всегда проверяем на сервере заново
      for (const item of items) {
        const product = await tx.product.findUniqueOrThrow({ where: { id: item.productId } });

        if (product.stock < item.quantity) {
          throw new Error(`Недостаточно на складе: «${product.name}» (осталось ${product.stock} шт.)`);
        }
      }

      const products = await tx.product.findMany({
        where: { id: { in: items.map((i: { productId: string }) => i.productId) } },
      });

      const total = items.reduce((sum: number, item: { productId: string; quantity: number }) => {
        const product = products.find((p) => p.id === item.productId)!;
        return sum + product.price * item.quantity;
      }, 0);

      const newOrder = await tx.order.create({
        data: {
          userId: session.user.id,
          total,
          items: {
            create: items.map((item: { productId: string; quantity: number }) => {
              const product = products.find((p) => p.id === item.productId)!;
              return { productId: item.productId, price: product.price, quantity: item.quantity };
            }),
          },
        },
      });

      // списываем остаток только после того, как заказ успешно создан
      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return newOrder;
    });

    return NextResponse.json({ orderId: order.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Не удалось оформить заказ";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}