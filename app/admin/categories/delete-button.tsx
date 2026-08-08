"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeleteCategoryButton({ categoryId }: { categoryId: string }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("Удалить эту категорию?")) return;

    setIsDeleting(true);
    const response = await fetch(`/api/admin/categories/${categoryId}`, { method: "DELETE" });

    if (!response.ok) {
      const data = await response.json();
      alert(data.error ?? "Не удалось удалить категорию");
      setIsDeleting(false);
      return;
    }

    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="text-red-500 hover:underline disabled:opacity-50"
    >
      {isDeleting ? "..." : "Удалить"}
    </button>
  );
}