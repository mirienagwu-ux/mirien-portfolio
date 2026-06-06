// About.jsx — legal name, photo, a short bio, and a link to the resume PDF.
function About() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">About Me</p>
        <h2 className="section-title">Mirien Agwu</h2>

        <div className="about__grid">
          {/* Photo — replace /images/profile.svg with your head-and-shoulders shot */}
          <img
            className="about__photo"
            src="/images/me.webp.webp"
            alt="Portrait of Mirien Agwu"
          />

          <div className="about__body">
            <p>
              I'm an AI &amp; Software Engineering student at Centennial College
              (expected 2027), building toward a career in software engineering
              with a focus on cloud and data.
            </p>
            <p>
              I came into technology with a builder's mindset: I like
              understanding how systems fit together and turning requirements
              into working software. My coursework spans Java and
              object-oriented design, web development, databases, and software
              engineering — and outside class I build my own applications to
              keep learning by doing.
            </p>
            <p>
              I'm organised, self-directed, and genuinely enjoy the craft of
              writing clean, well-documented code. I'm currently seeking a
              12-month internship where I can contribute and grow.
            </p>

            {/* Resume link — place your PDF at /public/resume.pdf */}
            <a
              className="btn btn-primary"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              View My Resume (PDF) ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
