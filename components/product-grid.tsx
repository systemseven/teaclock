import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import { ProductArt } from "./product-art";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(3,minmax(0,1fr))]">
      {products.map((product) => (
        <li key={product.slug}>
          <Link href={`/products/${product.slug}`} className="group block">
            <div className="flex justify-center rounded-md bg-parchment px-8 pt-10">
              <ProductArt
                product={product}
                className="h-64 transition-transform duration-200 group-hover:-translate-y-2 motion-reduce:transition-none"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h3 className="text-2xl">{product.name}</h3>
              <p className="text-lg font-bold">{formatPrice(product.price)}</p>
            </div>
            <p className="mt-1 text-lg text-muted">{product.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
