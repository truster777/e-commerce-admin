import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const links = [
    { href: "/admin", label: "Обзор" },
    { href: "/admin/products", label: "Товары" },
    { href: "/admin/orders", label: "Заказы" },
    { href: "/admin/categories", label: "Категории" },
  ];

  return (
    <div className="min-h-screen bg-bg text-ink lg:flex">
      {/* на мобиле  горизонтальное меню сверху со скроллом, на десктопе  боковая колонка */}
      <aside className="border-b border-line px-4 py-4 lg:w-56 lg:border-b-0 lg:border-r lg:px-4 lg:py-6 lg:flex lg:flex-col lg:gap-1">
        <Link href="/" className="font-display text-lg font-bold tracking-tight px-1 lg:px-3 lg:mb-6 block">
          Node <span className="text-accent">/admin</span>
        </Link>
        <nav className="flex gap-4 overflow-x-auto mt-3 lg:mt-0 lg:flex-col lg:gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm hover:bg-line/50 lg:whitespace-normal"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/" className="hidden lg:block mt-auto rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-line/50">
          ← В магазин
        </Link>
      </aside>
      <main className="flex-1 px-4 py-6 lg:px-10 lg:py-8 overflow-x-auto">{children}</main>
    </div>
  );
}