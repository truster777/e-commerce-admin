import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const categories = await Promise.all(
    [
      { name: "Аудио", slug: "audio" },
      { name: "Носимые", slug: "wearables" },
      { name: "Периферия", slug: "peripherals" },
      { name: "Дисплеи", slug: "displays" },
    ].map((c) => prisma.category.create({ data: c }))
  );

  const findCat = (name: string) => categories.find((c) => c.name === name)!.id;

  await prisma.product.createMany({
    data: [
      { name: "Наушники Aria", slug: "aria", description: "Беспроводные наушники с активным шумоподавлением.", price: 12990, spec: "40mm / 30h / ANC", stock: 25, categoryId: findCat("Аудио") },
      { name: "Часы Pulse", slug: "pulse", description: "Умные часы с AMOLED-экраном и защитой от воды.", price: 18990, spec: "AMOLED / 5ATM", stock: 15, categoryId: findCat("Носимые") },
      { name: "Клавиатура Type-K", slug: "type-k", description: "Механическая клавиатура с горячей заменой свитчей.", price: 8990, spec: "Hot-swap / RGB", stock: 30, categoryId: findCat("Периферия") },
      { name: "Монитор View 27", slug: "view-27", description: "27-дюймовый монитор с высокой частотой обновления.", price: 32990, spec: '27" / 165Hz / QHD', stock: 10, categoryId: findCat("Дисплеи") },
      { name: "Колонка Echo Mini", slug: "echo-mini", description: "Компактная Bluetooth-колонка для дома и путешествий.", price: 6990, spec: "Bluetooth 5.3", stock: 40, categoryId: findCat("Аудио") },
      { name: "Мышь Glide", slug: "glide", description: "Беспроводная игровая мышь с высокой точностью сенсора.", price: 4990, spec: "26000 DPI", stock: 35, categoryId: findCat("Периферия") },
    ],
  });

  console.log("База засеяна");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());