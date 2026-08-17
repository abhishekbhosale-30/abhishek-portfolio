import React from "react";

function Home() {
  return (
    <section id="home" className="home-section">

      <div className="home-container">

        <div className="home-image">

          <img
            src="./images/profile.jpeg"
            alt="Abhishek Bhosale"
            className="profile-image"
          />

        </div>

        <div className="home-content">

          <p className="home-greeting">
            Hello, I'm
          </p>

          <h1>
            Abhishek Bhosale
          </h1>

          <h2>
            Java Full Stack Developer
          </h2>

          <p className="home-description">
            Computer Science graduate and aspiring Java Full Stack Developer
            with a strong foundation in Java, Spring Boot, React, MySQL and
            web development. I enjoy building responsive, user-friendly and
            scalable applications while continuously improving my technical
            skills.
          </p>


        </div>

      </div>

    </section>
  );
}

export default Home;