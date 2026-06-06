// Home.jsx — landing page with a welcome message, mission statement,
// and buttons that route the visitor to the About and Contact pages.
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        {/* Left column: welcome + call-to-action */}
        <div>
          <p className="eyebrow reveal">AI &amp; Software Engineering</p>
          <h1 className="reveal">
            Hi, I'm Mirien — I build <em>thoughtful</em> software.
          </h1>
          <p className="lead reveal">
            A second-year AI &amp; Software Engineering student focused on web
            development, cloud, and data. I turn ideas into clean, reliable
            applications.
          </p>
          <div className="hero__cta reveal">
            <Link to="/about" className="btn btn-primary">
              About Me →
            </Link>
            <Link to="/projects" className="btn btn-ghost">
              View My Work
            </Link>
          </div>
        </div>

        {/* Right column: mission statement panel */}
        <aside className="hero__panel reveal">
          <h3>My Mission</h3>
          <p>
            To build technology that is clear, dependable, and genuinely useful —
            and to keep growing as an engineer who solves real problems for real
            people.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default Home;
