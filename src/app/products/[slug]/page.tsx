import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "./ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} — ${product.subtitle}`,
    description: product.description || `${product.name}: ${product.subtitle}. ${product.currency}${product.price.toLocaleString()}.`,
  };
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id
  ).slice(0, 3);

  return (
    <div className="pt-28 md:pt-36 pb-20">
      {/* Breadcrumb */}
      <div className="px-6 md:px-16 max-w-[1440px] mx-auto mb-8 md:mb-12">
        <nav className="flex items-center gap-2 font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-on-surface-variant">
          <Link href="/collections" className="hover:text-primary transition-colors">
            Archive
          </Link>
          <span className="opacity-40">/</span>
          <span className="text-primary">{product.name}</span>
        </nav>
      </div>

      {/* Product Detail */}
      <section className="px-6 md:px-16 max-w-[1440px] mx-auto">
        <ProductDetailClient product={product} />
      </section>

      {/* Related Products */}
      <section className="px-6 md:px-16 max-w-[1440px] mx-auto mt-24 md:mt-40">
        <h2 className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase mb-8 md:mb-12 opacity-50">
          You May Also Love
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {relatedProducts.map((related) => (
            <Link
              key={related.id}
              href={`/products/${related.slug}`}
              className="group cursor-pointer block"
            >
              <div className="relative overflow-hidden mb-4 md:mb-6 aspect-[3/4] bg-surface-container rounded-lg">
                <Image
                  alt={related.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={related.image}
                  width={400}
                  height={533}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <h3 className="font-serif text-xl mb-1">{related.name}</h3>
              <p className="font-sans text-base text-on-surface-variant mb-2">
                {related.subtitle}
              </p>
              <span className="font-sans text-[11px] font-semibold tracking-widest uppercase">
                {related.currency}{related.price.toLocaleString()}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
