"use client";

const reviews = [
  { quote: "The little details make this feel like a collection, not just a shop.", author: "Maya R.", item: "Field Notes Notebook" },
  { quote: "Thoughtful design, useful every day. Exactly what I was looking for.", author: "Daniel K.", item: "Everyday Ceramic Mug" },
  { quote: "A simple, lovely upgrade to my desk setup.", author: "Ari S.", item: "Arc Desk Lamp" },
];

export default function Reviews() {
  return (
    <section className="reviews-section" aria-labelledby="reviews-title">
      <span className="eyebrow">KIND WORDS</span>
      <h2 id="reviews-title">Good things, said simply<span>.</span></h2>
      <div className="reviews-grid">
        {reviews.map((review) => (
          <figure className="review-card" key={review.author}>
            <blockquote>“{review.quote}”</blockquote>
            <figcaption><strong>{review.author}</strong><span>{review.item}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
