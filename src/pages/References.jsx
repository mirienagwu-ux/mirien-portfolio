// References.jsx — renders testimonials from the references data.
import references from "../data/references.js";

// Small helper: turn a full name into initials for the avatar circle.
function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function References() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Kind Words</p>
        <h2 className="section-title">References</h2>
        <p className="lead" style={{ marginBottom: 48 }}>
          What people I've worked with have to say.
        </p>

        <div className="grid grid-3">
          {references.map((ref) => (
            <blockquote className="quote" key={ref.id}>
              <p className="quote__text">“{ref.testimonial}”</p>
              <footer className="quote__who">
                <span className="quote__avatar" aria-hidden="true">
                  {getInitials(ref.name)}
                </span>
                <span>
                  <span className="quote__name">{ref.name}</span>
                  <br />
                  <span className="quote__role">
                    {ref.position}, {ref.company}
                  </span>
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export default References;
