// Services.jsx — renders the list of services offered.
import services from "../data/services.js";

function Services() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">What I Offer</p>
        <h2 className="section-title">Services</h2>
        <p className="lead" style={{ marginBottom: 48 }}>
          The skills I bring to a team or project.
        </p>

        <div className="grid grid-3">
          {services.map((service) => (
            <article className="card" key={service.id}>
              <div className="card__body">
                <div className="service-icon" aria-hidden="true">
                  {service.icon}
                </div>
                <h3 className="card__title">{service.title}</h3>
                <p className="card__text">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
