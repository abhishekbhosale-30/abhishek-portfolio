import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {

  const form = useRef();

  const [status, setStatus] = useState("");

  const sendEmail = (event) => {
    event.preventDefault();

    setStatus("Sending...");

    emailjs
      .sendForm(
        "service_gka7igl",
        "template_ub4k3qh",
        form.current,
        {
          publicKey: "zUaEKpYUTz_OixyWd"
        }
      )
      .then(
        () => {
          setStatus("Message sent successfully! ✓");

          form.current.reset();

          setTimeout(() => {
            setStatus("");
          }, 4000);
        },
        (error) => {
          console.error("EmailJS Error:", error);

          setStatus(
            "Failed to send message. Please try again."
          );

          setTimeout(() => {
            setStatus("");
          }, 4000);
        }
      );
  };

  return (
    <section
      id="contact"
      className="contact-section"
    >

      <div className="contact-container">

        <div className="section-heading">

          <p>Let's Connect</p>

          <h2>Contact Me</h2>

        </div>


        <div className="contact-content">


          {/* =========================
              CONTACT INFORMATION
          ========================== */}

          <div className="contact-info">

            <h3>
              Let's work together
            </h3>

            <p>
              I am open to opportunities where I can apply my
              technical skills, learn new technologies and
              contribute to meaningful software projects.
            </p>


            <div className="contact-details">

              <div className="contact-item">

                <strong>
                  Email
                </strong>

                <span>
                  creativeabhi05@gmail.com
                </span>

              </div>


              <div className="contact-item">

                <strong>
                  Location
                </strong>

                <span>
                  Satara, Maharashtra, India
                </span>

              </div>

            </div>


            <div className="social-links">

              <a
                href="https://www.linkedin.com/in/abhishek-bhosale-b2271136b"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>


              <a
                href="https://github.com/abhishekbhosale-30"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

            </div>

          </div>


          {/* =========================
              CONTACT FORM
          ========================== */}

          <form
            ref={form}
            className="contact-form"
            onSubmit={sendEmail}
          >

            {/* NAME */}

            <div className="form-group">

              <label htmlFor="user_name">
                Name
              </label>

              <input
                id="user_name"
                type="text"
                name="user_name"
                placeholder="Enter your name"
                required
              />

            </div>


            {/* EMAIL */}

            <div className="form-group">

              <label htmlFor="user_email">
                Email
              </label>

              <input
                id="user_email"
                type="email"
                name="user_email"
                placeholder="Enter your email"
                required
              />

            </div>


            {/* MESSAGE */}

            <div className="form-group">

              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>

            </div>


            {/* SEND BUTTON */}

            <button
              type="submit"
              className="submit-btn"
              disabled={status === "Sending..."}
            >
              {status === "Sending..."
                ? "Sending..."
                : "Send Message"}
            </button>


            {/* STATUS */}

            {status && (
              <p
                style={{
                  marginTop: "12px",
                  textAlign: "center",
                  color:
                    status.includes("successfully")
                      ? "#00C9A7"
                      : "#FF6584",
                  fontSize: "14px",
                  fontWeight: "600"
                }}
              >
                {status}
              </p>
            )}

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;