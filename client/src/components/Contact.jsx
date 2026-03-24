function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact & Location</h2>
      <div className="contact-layout">
        <article className="card">
          <p>
            <strong>Address:</strong> 123 Market Street, City Center
          </p>
          <p>
            <strong>Phone:</strong> +1 555 102 3004
          </p>
          <p>
            <strong>Email:</strong> hello@glowlinesalon.com
          </p>
          <p>
            <strong>Hours:</strong> Mon - Sat, 10:00 AM - 8:00 PM
          </p>
        </article>

        <iframe
          title="Glowline Salon Location"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=city%20center&output=embed"
        />
      </div>
    </section>
  );
}

export default Contact;
