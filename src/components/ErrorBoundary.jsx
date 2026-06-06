// ErrorBoundary.jsx — catches JavaScript errors anywhere in the child
// component tree and shows a fallback UI instead of a blank/crashed page.
// (Error boundaries must be class components — React has no Hook equivalent.)
import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  // Called by React when a descendant component throws during rendering.
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  // Good place to log the error to a monitoring service in a real app.
  componentDidCatch(error, info) {
    console.error("Caught by ErrorBoundary:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container center-state">
          <div>
            <h1>Oops.</h1>
            <p className="lead">
              Something went wrong, but the site is still running.
            </p>
            <p style={{ marginTop: 20 }}>
              <a className="btn btn-primary" href="/">
                Back to Home
              </a>
            </p>
          </div>
        </div>
      );
    }
    // No error — render the app normally.
    return this.props.children;
  }
}

export default ErrorBoundary;
