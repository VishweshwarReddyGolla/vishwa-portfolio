import "./Projects.css";

const Projects = () => {
  const projectList = [
    {
      title: "Weather App",
      description: "Real-time weather search using city names, built with Flask and JavaScript.",
      tech: "HTML, CSS, JS, Python (Flask)",
      link: "https://VishweshwarReddyGolla.github.io/weather-app", // Add your GitHub or live link
    },
    {
      title: "E-Commerce Website",
      description: "A shopping interface with cart management and UI features.",
      tech: "HTML, CSS, JavaScript, React.js",
      link: "#", // Add your GitHub or live link
    },
    {
      title: "Corona Dashboard",
      description: "COVID-19 dashboard with charts and global case tracking using React.",
      tech: "React.js",
      link: "https://github.com/VishweshwarReddyGolla/Covid-Dashboard",
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Projects</h2>
        <div className="project-grid">
          {projectList.map((proj, index) => (
            <div key={index} className="project-card">
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>
              <p><strong>Tech:</strong> {proj.tech}</p>
              <a href={proj.link} target="_blank" rel="noopener noreferrer">View Project</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
