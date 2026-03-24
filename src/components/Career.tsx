import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>

        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* AdaptNxt Internship */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Development Intern</h4>
                <h5>AdaptNxt Solutions</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Worked on real-world web applications, focusing on frontend-backend 
              integration, clean UI, and scalable development practices.
            </p>
          </div>

          {/* NGO */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Volunteer</h4>
                <h5>Vidya Education Society</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Contributed to education support, environmental initiatives, and 
              community welfare activities.
            </p>
          </div>

          {/* Current */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Computer Science Student</h4>
                <h5>Learning & Building</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building full-stack and AI-based projects while improving problem-solving 
              and development skills.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;