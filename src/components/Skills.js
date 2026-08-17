import React from "react";

function Skills() {

  const skillCategories = [
    {
      title: "Programming",
      skills: [
        "Java",
        "Python",
        "JavaScript"
      ]
    },
    {
      title: "Backend",
      skills: [
        "Spring Boot",
        "JDBC",
        "Servlets",
        "JSP",
        "Hibernate"
      ]
    },
    {
      title: "Frontend",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Bootstrap"
      ]
    },
   
    {
      title: "Tools",
      skills: [
        "Git",
        "GitHub",
        "Eclipse",
        "VS Code",
        "Postman",
        "MySQL"
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section">

      <div className="skills-container">

        <div className="section-heading">
          <p>What I Work With</p>
          <h2>Skills</h2>
        </div>

        <div className="skills-grid">

          {skillCategories.map((category, index) => (

            <div
              className="skill-card"
              key={index}
            >

              <h3>
                {category.title}
              </h3>

              <div className="skill-list">

                {category.skills.map(
                  (skill, skillIndex) => (

                    <span
                      className="skill-item"
                      key={skillIndex}
                    >
                      {skill}
                    </span>

                  )
                )}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;