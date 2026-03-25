import "./styles/Education.css";
import { FaGraduationCap, FaSchool, FaCertificate } from "react-icons/fa";

const educationTimeline = [
  {
    degree: "Bachelor of Technology (Computer Science and Engineering)",
    institution: "Lovely Professional University, Punjab, India",
    detail: "CGPA: 8.68",
    duration: "August 2023 – Present",
    icon: <FaGraduationCap />
  },
  {
    degree: "Intermediate (12th)",
    institution: "JMK International School, Pathankot, Punjab",
    detail: "Percentage: 90%",
    duration: "April 2022 – March 2023",
    icon: <FaSchool />
  },
  {
    degree: "Matriculation (10th)",
    institution: "JMK International School, Pathankot, Punjab",
    detail: "Percentage: 92.8%",
    duration: "April 2020 – March 2021",
    icon: <FaCertificate />
  }
];

const Education = () => {
  return (
    <div className="education-section section-container" id="education">
      <h2>
        My <span>Education</span>
      </h2>

      <div className="education-content">
        {educationTimeline.map((item, index) => (
          <div className="education-card" key={index}>
            <div className="education-icon">{item.icon}</div>
            <div className="education-details">
              <h3>{item.degree}</h3>
              <p className="institution">{item.institution}</p>
              <p className="highlight">{item.detail}</p>
              <p className="duration">{item.duration}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
