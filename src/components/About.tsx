import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>

        <p className="para para1">
          I am a <span className="highlight">Computer Science student</span> passionate about 
          <span className="highlight"> web development</span>, 
          <span className="highlight"> AI</span>, and building real-world solutions. 
          I enjoy solving complex problems, learning new technologies, and creating 
          user-friendly, impactful applications.
        </p>

        <p className="para para2">
          I have gained practical experience through my internship at 
          <span className="highlight"> AdaptNXT Technologies Pvt. Lmtd</span>, where I worked on 
          web application development and learned industry-level practices. 
          Along with this, I have developed projects that combine creativity with 
          technical skills to solve everyday challenges.
        </p>

      </div>
    </div>
  );
};

export default About;