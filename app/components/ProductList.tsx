import Image from "next/image";
import React from "react";

export type ApiProduct = {
  id: string;
  title: string;
  category?: string;
  description?: string;
  content?: string;
  imageUrl?: string;
  price: number;
  origin_price?: number;
  unit?: string;
};

export async function fetchProducts(apiPath: string): Promise<ApiProduct[]> {
  const response = await fetch(
    `https://vue3-course-api.hexschool.io/api/${apiPath}/products/all`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error(`Failed to load products (status: ${response.status})`);
  }

  const payload = await response.json();
  const products: ApiProduct[] = Object.values(payload?.products ?? {});
  return products;
}

function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "TWD",
    minimumFractionDigits: 0,
  }).format(amount);
}

export default async function ProductList({
  apiPath = process.env.NEXT_PUBLIC_API_PATH ?? "raychen",
}: {
  apiPath?: string;
}) {
  let products: ApiProduct[] = [];
  let errorMessage = "";

  try {
    products = await fetchProducts(apiPath);
  } catch (error) {
    errorMessage = (error as Error).message;
  }

  return (
    <section className="w-full space-y-6 bg-white p-8 shadow-sm ring-1 ring-zinc-100 dark:bg-zinc-900 dark:ring-zinc-800">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Catalog
          </p>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            客戶購物 - 產品 (Products)
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Data from vue3-course-api.hexschool.io/api/{apiPath}/products/all
          </p>
        </div>
      </div>

      {errorMessage ? (
        <p className="rounded border border-red-100 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50">
          Unable to load products. {errorMessage}
        </p>
      ) : products.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-300">No products available right now.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4 shadow-sm transition hover:-translate-y-[1px] hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
            >
              <div className="relative h-40 w-full overflow-hidden rounded-md bg-white/50 dark:bg-zinc-900">
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.title}
                    fill
                    className="object-contain"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-zinc-400 dark:text-zinc-600">
                    No image
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium uppercase tracking-wide text-amber-600 dark:text-amber-400">
                  {product.category ?? "Uncategorized"}
                </p>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {product.title}
                </h2>
                <p className="line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {product.description ?? product.content ?? ""}
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between text-base font-semibold text-zinc-900 dark:text-zinc-100">
                <span>{formatPrice(product.price)}</span>
                {product.origin_price ? (
                  <span className="text-sm font-normal text-zinc-500 line-through dark:text-zinc-500">
                    {formatPrice(product.origin_price)}
                  </span>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
