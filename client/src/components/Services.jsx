const services = [
  {
    title: "Hair Styling & Color",
    description: "Precision cuts, global color, highlights, and keratin treatments."
  },
  {
    title: "Skin & Facial Care",
    description: "Hydrating facials, cleanup sessions, and skin analysis plans."
  },
  {
    title: "Bridal Makeup",
    description: "Event and bridal makeup with trial consultation and look planning."
  }
];

function Services() {
  return (
    <section id="services" className="section">
      <h2>Our Services</h2>
      <div className="grid">
        {services.map((service) => (
          <article key={service.title} className="card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
