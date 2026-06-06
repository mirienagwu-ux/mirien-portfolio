// NotFound.jsx — shown for any URL that doesn't match a real route (404).
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container center-state">
      <div>
        <h1>404</h1>
        <p className="lead">This page doesn't exist.</p>
        <p style={{ marginTop: 20 }}>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
}

export default NotFound;
