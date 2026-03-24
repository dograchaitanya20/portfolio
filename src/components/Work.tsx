import "./styles/Work.css";
import WorkImage from "./WorkImage";

const projects = [
  {
    title: "PricePrawl – Price Tracker",
    category: "Full Stack",
    tools: "PHP, MySQL, JavaScript, Tailwind",
    image: "/images/priceprawl.webp",
    link: "https://priceprawl.infinityfreeapp.com/?i=1",
  },
  {
    title: "Real-Time Captioning Platform",
    category: "AI + Accessibility",
    tools: "React, Node.js, Socket.io, Web Speech API",
    image: "/images/caption.webp",
    link: "https://captions-frontend.vercel.app/login",
  },
  {
    title: "Business Card Generator",
    category: "Web App",
    tools: "HTML, CSS, JavaScript, html2canvas",
    image: "/images/businesscard.webp",
    link: "https://dograchaitanya20.github.io/Business-Card-Generator/",
  },
];

const Work = () => {
  const projectRows = [] as typeof projects[];
  for (let i = 0; i < projects.length; i += 3) {
    projectRows.push(projects.slice(i, i + 3));
  }

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        {projectRows.map((row, rowIndex) => (
          <div className="row" key={rowIndex}>
            {row.map((project, index) => (
              <div className="card" key={index}>
                <h3>{project.title}</h3>
                <p className="category">{project.category}</p>
                <p className="tools">{project.tools}</p>
                <div className="card-btns">
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    Live
                  </a>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </div>
                <WorkImage image={project.image} alt={project.title} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Work;