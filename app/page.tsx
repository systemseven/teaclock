import { ProductArt } from "@/components/product-art";
import { ProductGrid } from "@/components/product-grid";
import { products } from "@/lib/products";

const sections = [
  { id: "teas", title: "Teas", category: "tea" },
  { id: "clocks", title: "Clocks", category: "clock" },
] as const;

export default function Home() {
  return (
    <>
      <section className="on-forest bg-forest text-cream">
        <div className="wrap grid items-end gap-12 pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-8">
          <div className="lg:pb-16">
            <h1 className="text-5xl leading-tight sm:text-6xl">Good tea takes time</h1>
            <p className="mt-5 text-xl">Loose leaf teas, and clocks to steep them by.</p>
            <a href="#teas" className="btn mt-8 bg-cream text-forest hover:bg-parchment">
              Shop the shelf
            </a>
          </div>
          <div aria-hidden className="flex items-end justify-center gap-1 border-b-8 border-walnut">
            {products.slice(0, 5).map((product) => (
              <ProductArt key={product.slug} product={product} className="min-w-0 flex-1" />
            ))}
          </div>
        </div>
      </section>
      {sections.map(({ id, title, category }) => (
        <section key={id} id={id} className="wrap scroll-mt-4 py-14">
          <h2 className="mb-8 text-4xl">{title}</h2>
          <ProductGrid products={products.filter((p) => p.category === category)} />
        </section>
      ))}
    </>
  );
}
