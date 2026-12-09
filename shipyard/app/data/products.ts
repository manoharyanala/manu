export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  emoji: string;
  color: string;
  featured: boolean;
  stock: number;
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  { id: "field-notebook", name: "Field Notes Notebook", price: 18, category: "Stationery", description: "A durable, pocket-sized notebook for sketches, plans, and everyday ideas.", emoji: "📓", color: "sand", featured: true, stock: 42, image: "/products/field-notebook.svg", imageAlt: "Open cream notebook with a warm rust-colored cover and lined pages" },
  { id: "studio-headphones", name: "Studio Headphones", price: 89, category: "Audio", description: "Comfortable over-ear headphones with balanced sound for focused work.", emoji: "🎧", color: "lavender", featured: true, stock: 18, image: "/products/studio-headphones.svg", imageAlt: "Over-ear studio headphones with a padded lavender headband and ear cups" },
  { id: "ceramic-mug", name: "Everyday Ceramic Mug", price: 24, category: "Home", description: "A hand-finished ceramic mug made for slow mornings and coffee breaks.", emoji: "☕", color: "mint", featured: false, stock: 31, image: "/products/ceramic-mug.svg", imageAlt: "Hand-finished ivory ceramic mug with a curved handle" },
  { id: "maker-toolkit", name: "Maker Toolkit", price: 56, category: "Tools", description: "A compact set of useful tools for small fixes and creative projects.", emoji: "🧰", color: "peach", featured: true, stock: 12, image: "/products/maker-toolkit.svg", imageAlt: "Open peach-colored maker tool case with a compact selection of tools" },
  { id: "desk-lamp", name: "Arc Desk Lamp", price: 72, category: "Workspace", description: "A clean, adjustable desk lamp that brings warm light to your workspace.", emoji: "💡", color: "blue", featured: false, stock: 9, image: "/products/desk-lamp.svg", imageAlt: "Adjustable blue-gray desk lamp with an angled warm brass shade" },
  { id: "canvas-tote", name: "Canvas Daily Tote", price: 32, category: "Accessories", description: "A lightweight everyday carryall with room for the things you need.", emoji: "👜", color: "rose", featured: false, stock: 25, image: "/products/canvas-tote.svg", imageAlt: "Natural blush canvas tote bag with long shoulder straps" },
  { id: "portable-speaker", name: "Pocket Speaker", price: 64, category: "Audio", description: "A small portable speaker that makes it easy to bring music anywhere.", emoji: "🔊", color: "yellow", featured: true, stock: 16, image: "/products/portable-speaker.svg", imageAlt: "Compact dark green portable speaker with a circular central driver" }
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
