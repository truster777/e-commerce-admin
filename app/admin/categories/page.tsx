import { prisma } from "../../../lib/prisma";
import { CategoryForm } from "./category-form";
import { DeleteCategoryButton } from "./delete-button";

export default async function AdminCategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold tracking-tight">Категории</h1>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-120 text-sm">
            <thead>
              <tr className="border-b border-line text-left text-ink-soft">
                <th className="px-5 py-3 font-normal">Название</th>
                <th className="px-5 py-3 font-normal">Slug</th>
                <th className="px-5 py-3 font-normal">Товаров</th>
                <th className="px-5 py-3 font-normal"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td className="px-5 py-3 font-medium">{cat.name}</td>
                  <td className="px-5 py-3 font-mono text-ink-soft">{cat.slug}</td>
                  <td className="px-5 py-3 font-mono">{cat._count.products}</td>
                  <td className="px-5 py-3 text-right">
                    <DeleteCategoryButton categoryId={cat.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h2 className="font-medium mb-4">Новая категория</h2>
          <CategoryForm />
        </div>
      </div>
    </div>
  );
}