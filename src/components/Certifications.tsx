import "./styles/Certifications.css";

const certifications = [
  {
    image: "/images/cert1.webp",
    title: "Coursera",
    // issuer: "Issuer Name"
  },
  {
    image: "/images/cert2.webp",
    title: "IBM",
    // issuer: "Issuer Name"
  },
  {
    image: "/images/cert3.webp",
    title: "HackerRank",
    // issuer: "Issuer Name"
  },
  {
    image: "/images/cert4.webp",
    title: "NPTEL",
    // issuer: "Issuer Name"
  },
  {
    image: "/images/cert5.webp",
    title: "Google",
    // issuer: "Issuer Name"
  },
  {
    image: "/images/cert6.webp",
    title: "CSE PathShala",
    // issuer: "Issuer Name"
  }
];

const Certifications = () => {
  return (
    <div className="certifications-section" id="certifications">
      <div className="certifications-wrapper">
        <div className="certifications-container">
          <h2>
            My <span>Certifications</span>
          </h2>

          <div className="certifications-grid">
            {Array.from({ length: Math.ceil(certifications.length / 3) }).map((_, rowIndex) => {
              const start = rowIndex * 3;
              const items = certifications.slice(start, start + 3);
              return (
                <div className="row" key={rowIndex}>
                  {items.map((cert, certIndex) => (
                    <div className="cert-card" key={certIndex}>
                      <img src={cert.image} alt={cert.title} />
                      <h3>{cert.title}</h3>
                      {/* <p>{cert.issuer}</p> */}
                      <button 
                        className="view-cert-btn" 
                        onClick={() => window.open(cert.image, '_blank')}
                      >
                        View Certificate
                      </button>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certifications;