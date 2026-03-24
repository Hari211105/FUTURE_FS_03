const testimonials = [
  {
    name: "Riya M.",
    review: "Best bridal look experience. The team understood exactly what I wanted."
  },
  {
    name: "Nina K.",
    review: "Super clean setup, friendly staff, and perfect haircut every time."
  },
  {
    name: "Sara P.",
    review: "Loved the facial and skin consultation. Highly recommended."
  }
];

function Testimonials() {
  return (
    <section id="reviews" className="section">
      <h2>Client Reviews</h2>
      <div className="grid">
        {testimonials.map((item) => (
          <blockquote key={item.name} className="card quote">
            <p>“{item.review}”</p>
            <cite>- {item.name}</cite>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
