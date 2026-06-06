// Contact.jsx — contact info panel plus an interactive form.
// The form uses controlled inputs (React state), does basic validation,
// captures the entered data, and then redirects the user to the Home page.
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// The shape of the form data, with empty starting values.
const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  message: "",
};

function Contact() {
  const navigate = useNavigate(); // lets us redirect programmatically
  const [form, setForm] = useState(EMPTY_FORM); // captured user input
  const [errors, setErrors] = useState({}); // per-field validation messages
  const [submitted, setSubmitted] = useState(false); // success state

  // Update state whenever a field changes (one handler for every input).
  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  // Simple validation — returns an object of error messages (empty = valid).
  function validate(data) {
    const found = {};
    if (!data.firstName.trim()) found.firstName = "First name is required.";
    if (!data.lastName.trim()) found.lastName = "Last name is required.";
    if (!data.email.trim()) {
      found.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      found.email = "Please enter a valid email address.";
    }
    if (!data.message.trim()) found.message = "Please enter a message.";
    return found;
  }

  // Handle form submission.
  function handleSubmit(event) {
    event.preventDefault(); // stop the browser's default page reload

    try {
      const validationErrors = validate(form);
      setErrors(validationErrors);

      // If anything failed validation, stop here and show the errors.
      if (Object.keys(validationErrors).length > 0) return;

      // "Capture" the data. In a real app this would be sent to a server;
      // here we log it so we can confirm it was captured.
      console.log("Message captured:", form);

      // Show a brief confirmation, then redirect to the Home page.
      setSubmitted(true);
      setForm(EMPTY_FORM);
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      // Catch any unexpected error so the app never crashes.
      console.error("Form submission failed:", error);
      setErrors({ form: "Something went wrong. Please try again." });
    }
  }

  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Get In Touch</p>
        <h2 className="section-title">Contact Me</h2>
        <p className="lead" style={{ marginBottom: 48 }}>
          Have an opportunity or a question? Send a message.
        </p>

        <div className="contact__grid">
          {/* Left: static contact information panel */}
          <aside className="info-panel">
            <h3>Contact Details</h3>
            <div className="info-row">
              <span>✉</span>
              <a href="mailto:mirienagwu@gmail.com">mirienagwu@gmail.com</a>
            </div>
            <div className="info-row">
              <span>⌖</span>
              <span>East York, Toronto, ON</span>
            </div>
            <div className="info-row">
              <span>in</span>
              <a
                href="https://www.linkedin.com/in/mirien-a-b4b808366"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/your-handle
              </a>
            </div>
            <p style={{ marginTop: 22, opacity: 0.8, fontSize: "0.92rem" }}>
              I usually reply within a day or two.
            </p>
          </aside>

          {/* Right: the interactive message form */}
          <div>
            {submitted ? (
              <div className="form-success">
                ✓ Thanks! Your message was captured. Redirecting you home…
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {errors.form && <p className="field-error">{errors.form}</p>}

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="firstName">First Name</label>
                    <input
                      id="firstName"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                    />
                    {errors.firstName && (
                      <p className="field-error">{errors.firstName}</p>
                    )}
                  </div>
                  <div className="form-field">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      id="lastName"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                    />
                    {errors.lastName && (
                      <p className="field-error">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="phone">Contact Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <p className="field-error">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                  />
                  {errors.message && (
                    <p className="field-error">{errors.message}</p>
                  )}
                </div>

                <button type="submit" className="btn btn-primary">
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
