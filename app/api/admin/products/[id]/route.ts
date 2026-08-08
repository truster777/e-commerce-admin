import { NextResponse } from "next/server";
import { auth } from "../../../../../lib/auth";
import { prisma } from "../../../../../lib/prisma";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Нет доступа" }, { status: 403 });
  }

  const { id } = await params;
  const data = await request.json();

  const product = await prisma.product.update({
    where: { id },
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      price: Number(data.price),
      spec: data.spec,
      stock: Number(data.stock),
      categoryId: data.categoryId,
    },
  });

  return NextResponse.json(product);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();

  if (session?.user?.role !== "ADMIN") {
    return NextResponse.json({ error: "Нет доступа" }, { status: 403 });
  }

  const { id } = await params;

  try {
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    // P2003 это "нарушено ограничение внешнего ключа":
    // товар нельзя удалить, пока на него ссылаются существующие заказы
    return NextResponse.json(
      { error: "Нельзя удалить товар — он есть в чьих-то заказах. Можно обнулить остаток, чтобы скрыть его из продажи." },
      { status: 409 }
    );
  }
}