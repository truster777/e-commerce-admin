import { prisma } from "../../../../lib/prisma";
import { ProductForm } from "../product-form";

export default async function NewProductPage() {
    const categories = await prisma.category.findMany();

    return (
        <div>
            <h1 className="font-display text-2xl font-bold tracking-tight">Новый товар</h1>
            <div className="mt-8">
                <ProductForm categories={categories} />
            </div>
        </div>
    );
}