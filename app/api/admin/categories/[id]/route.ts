import { NextResponse } from "next/server";
import { auth } from "../../../../../lib/auth";
import { prisma } from "../../../../../lib/prisma";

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
        await prisma.category.delete({ where: { id } });
        return NextResponse.json({ success: true });
    } catch {
        return NextResponse.json(
            { error: "Нельзя удалить категорию — в ней есть товары. Сначала перенеси или удали их." },
            { status: 409 }
        );
    }
}