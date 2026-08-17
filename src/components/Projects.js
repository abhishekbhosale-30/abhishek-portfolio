import React from "react";

function Projects() {

  const projects = [
    {
      title: "BookMyShow Clone",
      type: "FULL STACK PROJECT",
      image: "/images/BookMyShowImage.png",
      description:
        "A movie booking web application where users can browse movies, theatres and shows, select seats and complete bookings.",
      technologies:
        "Java, Spring Boot, JSP, MySQL, Hibernate, HTML, CSS, JavaScript",
      github: "#",
      demo: "#"
    },
    {
      title: "Online Mobile Shoppe",
      type: "FULL STACK PROJECT",
      image: "/images/OnlineMobileShoppe_Thumbnail.png",
      description:
        "An e-commerce web application for browsing mobile phones, managing products, adding items to cart and placing orders.",
      technologies:
        "Java, JSP, Servlets, JDBC, MySQL, HTML, CSS, JavaScript",
      github: "#",
      demo: "#"
    },
    {
      title: "Student Management System",
      type: "WEB APPLICATION",
      image: "/images/StudentManagementSystem_Thumbnail.png",
      description:
        "A student management application for registration, login and managing student information with a Java backend and MySQL database.",
      technologies:
        "Java, Servlets, JDBC, MySQL, React, HTML, CSS",
      github: "#",
      demo: "#"
    },
   
    {
      title: "E-Learning Platform",
      type: "WEB APPLICATION",
      image: "/images/E-learning Project.png",
      description:
        "An e-learning platform designed to provide users with an organized environment for accessing courses and learning resources.",
      technologies:
        "Java, JSP, Servlets, JDBC, MySQL, HTML, CSS, JavaScript",
      github: "#",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="projects-section">

      <div className="projects-container">

        <div className="section-heading">
          <p>My Recent Work</p>
          <h2>Projects</h2>
        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <div
              className="project-card"
              key={index}
            >

              <div className="project-image">

                <img
                  src={project.image}
                  alt={`${project.title} project`}
                  className="project-image-file"
                />

              </div>

              <div className="project-content">

                <small className="project-type">
                  {project.type}
                </small>

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <div className="project-technologies">

                  <strong>
                    Technologies
                  </strong>

                  <span>
                    {project.technologies}
                  </span>

                </div>

                <div className="project-buttons">

                  {project.github !== "#" && (
                    <a
                      href={project.github}
                      className="project-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  )}

                  {project.demo !== "#" && (
                    <a
                      href={project.demo}
                      className="project-btn"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                    </a>
                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;