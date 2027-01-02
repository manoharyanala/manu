import Image from "next/image";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

const Reviews = dynamic(() => import("./components/Reviews"), {
  loading: () => <div className="reviews-loading" aria-live="polite">Loading customer notes…</div>,
});

export const metadata: Metadata = {
  title: "ShipYard — Thoughtful things, well made",
  description: "Shop a considered collection of useful objects for your desk, your home, and wherever ideas happen.",
};

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <Link href="#top" className="brand" aria-label="ShipYard home">shipyard<span>®</span></Link>
        <nav aria-label="Main navigation">
          <a href="#catalog">Shop</a>
          <a href="#about">Our approach</a>
        </nav>
        <span className="header-note">Thoughtful things, well made.</span>
      </header>
      <section className="hero" id="top">
        <div className="hero-copy">
          <span className="eyebrow">THE EVERYDAY EDIT · VOL. 01</span>
          <h1>Good things<br />for <em>good work.</em></h1>
          <p>A considered collection of useful objects for your desk, your home, and wherever ideas happen.</p>
          <a className="primary-button" href="#catalog">Explore the collection <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-art" aria-label="Illustration of a curated collection of everyday objects">
          <div className="hero-sun" />
          <Image
            src="/products/field-notebook.svg"
            alt="Open cream Field Notes notebook from the ShipYard collection"
            width={480}
            height={360}
            priority
            sizes="(max-width: 800px) 86vw, 38vw"
            className="hero-product-image"
          />
          <span className="hero-caption">OBJECTS WITH PURPOSE / EST. 2026</span>
        </div>
      </section>
      <section className="catalog-section" id="catalog">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A SMALL, GOOD COLLECTION</span>
            <h2>Shop the edit<span>.</span></h2>
          </div>
          <p>{products.length} considered essentials<br />Selected for everyday use</p>
        </div>
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
      <Reviews />
      <footer id="about" className="site-footer">
        <Link href="#top" className="brand">shipyard<span>®</span></Link>
        <p>Less, but better. Useful things for the way you live and work.</p>
        <span>© 2026 ShipYard Supply Co.</span>
      </footer>
    </main>
  );
}
