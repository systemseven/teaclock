import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { ProductArt } from "@/components/product-art";
import { formatPrice, getProduct, products } from "@/lib/products";

// Every product page is prerendered, so navigation does not need a loading state.
export const instant = false;

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return { title: product?.name, description: product?.summary };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  return (
    <div className="wrap py-10">
      <Link href={`/#${product.category}s`} className="link">
        All {product.category}s
      </Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-[repeat(2,minmax(0,1fr))] lg:gap-16">
        <div className="flex items-end justify-center rounded-md bg-parchment px-8 pt-12">
          <ProductArt product={product} className="h-80 lg:h-112" />
        </div>
        <div className="self-center">
          <h1 className="text-5xl">{product.name}</h1>
          <p className="mt-3 text-2xl font-bold">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-prose text-xl">{product.description}</p>
          <ul className="my-8 divide-y divide-line border-y border-line">
            {product.details.map((detail) => (
              <li key={detail} className="py-3">
                {detail}
              </li>
            ))}
          </ul>
          <AddToCart slug={product.slug} />
        </div>
      </div>
    </div>
  );
}
