import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className={`product-art ${product.color}`} aria-hidden="true">
        <span className="product-emoji">{product.emoji}</span>
        {product.featured && <span className="featured-tag">Staff pick</span>}
      </div>
      <div className="product-card-copy">
        <div className="product-card-meta">
          <span>{product.category}</span>
          <span className="stock-label">{product.stock > 0 ? "In stock" : "Sold out"}</span>
        </div>
        <div className="product-card-title-row">
          <h2>{product.name}</h2>
          <strong>${product.price.toFixed(2)}</strong>
        </div>
        <p>{product.description}</p>
        <span className="card-link">View details <span aria-hidden="true">↗</span></span>
      </div>
    </Link>
  );
}
