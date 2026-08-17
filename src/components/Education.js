import React from "react";

function Education() {

  const education = [

    {
      degree: "B.Sc. Computer Science",
      institution: "Y.C.I.S., Satara",
      duration: "2022 - 2025",
      result: "CGPA: 9.44 / 10",
      description:
        "Completed Bachelor of Science in Computer Science with a strong academic foundation in programming and software development."
    },

    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "D.P. Bhosale College, Koregaon",
      duration: "2020 - 2021",
      result: "78.17%",
      description:
        "Completed Higher Secondary Certificate with a strong academic foundation."
    },

    {
      degree: "Secondary School Certificate (SSC)",
      institution: "New English School, Kumthe",
      duration: "2018 - 2019",
      result: "85.80%",
      description:
        "Completed Secondary School Certificate with a solid academic foundation."
    }

  ];

  return (
    <section id="education" className="education-section">

      <div className="education-container">

        <div className="section-heading">
          <p>My Academic Journey</p>
          <h2>Education</h2>
        </div>

        <div className="education-list">

          {education.map((item, index) => (

            <div
              className="education-card"
              key={index}
            >

              <div className="education-year">
                {item.duration}
              </div>

              <div className="education-content">

                <h3>
                  {item.degree}
                </h3>

                <h4>
                  {item.institution}
                </h4>

                <p>
                  <strong>{item.result}</strong>
                </p>

                <p>
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Education;