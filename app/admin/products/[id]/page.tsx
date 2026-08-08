import { prisma } from "../../../../lib/prisma";
import { notFound } from "next/navigation";
import { ProductForm } from "../product-form";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [product, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id } }),
    prisma.category.findMany(),
  ]);

  if (!product) notFound();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold tracking-tight">Изменить товар</h1>
      <div className="mt-8">
        <ProductForm categories={categories} initialValues={product} />
      </div>
    </div>
  );
}