import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | ShipYard`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) notFound();

  return (
    <main className="detail-page">
      <header className="site-header">
        <Link href="/" className="brand" aria-label="ShipYard home">shipyard<span>®</span></Link>
        <nav aria-label="Main navigation"><Link href="/#catalog">Shop</Link></nav>
        <span className="header-note">Thoughtful things, well made.</span>
      </header>
      <div className="detail-content">
        <Link href="/#catalog" className="back-link">← Back to the collection</Link>
        <div className="detail-grid">
          <div className={`detail-image-wrap ${product.color}`}>
            <Image src={product.image} alt={`${product.name} product photograph`} width={960} height={720} priority sizes="(max-width: 800px) 100vw, 55vw" />
          </div>
          <section className="detail-copy">
            <span className="eyebrow">{product.category}</span>
            <h1>{product.name}</h1>
            <p className="detail-price">${product.price.toFixed(2)}</p>
            <p>{product.description}</p>
            <p className="detail-stock">{product.stock > 0 ? "Available now" : "Currently sold out"}</p>
            <span className="primary-button detail-button">A considered everyday essential</span>
          </section>
        </div>
      </div>
    </main>
  );
}
