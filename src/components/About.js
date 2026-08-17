import React from "react";

function About() {
  return (
    <section id="about" className="about-section">

      <div className="about-container">

        <div className="section-heading">
          <p>Get To Know Me</p>
          <h2>About Me</h2>
        </div>

        <div className="about-content">

          <div className="about-text">

            <h3>
              Computer Science Graduate
            </h3>

            <p>
              I am Abhishek Bhosale, a motivated and enthusiastic
              B.Sc. Computer Science graduate with a strong academic
              background and a passion for learning new technologies.
            </p>

            <p>
              I have developed my technical foundation in Java, HTML,
              CSS, JavaScript, Servlets, JSP, JDBC, MySQL and Spring Boot
              basics.
            </p>

            <p>
              I enjoy developing web applications and continuously
              improving my programming and problem-solving skills.
              I am seeking an opportunity where I can apply my knowledge,
              enhance my skills and contribute to an organization.
            </p>

          </div>

          <div className="about-details">

            <div className="detail-item">
              <span>Name</span>
              <strong>Abhishek Bhosale</strong>
            </div>

            <div className="detail-item">
              <span>Qualification</span>
              <strong>B.Sc. Computer Science</strong>
            </div>

            <div className="detail-item">
              <span>CGPA</span>
              <strong>9.44 / 10</strong>
            </div>

            <div className="detail-item">
              <span>Location</span>
              <strong>Satara, Maharashtra</strong>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;