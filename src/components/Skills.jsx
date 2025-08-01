// import "./Skills.css";

// const Skills = () => {
//   return (
//     <section id="skills" className="skills">
//       <div className="container">
//         <h2>My Skills</h2>
//         <p className="skills-intro">Here are the technologies and tools I'm familiar with:</p>
//         <div className="skills-grid">
//           <div className="skill-box">
//             <h3>Frontend</h3>
//             <ul>
//               <li>HTML5</li>
//               <li>CSS3</li>
//               <li>JavaScript (ES6)</li>
//               <li>React.js</li>
//               <li>Vite</li>
//             </ul>
//           </div>
//           <div className="skill-box">
//             <h3>Backend</h3>
//             <ul>
//               <li>Python</li>
              
//               <li>Node.js (Basics)</li>
//             </ul>
//           </div>
//           <div className="skill-box">
//             <h3>Others</h3>
//             <ul>
//               <li>Git & GitHub</li>
//               <li>SQL</li>
//               <li>Responsive Design</li>
//               <li>Netlify, Render</li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;

// Skills.js
import "./Skills.css";
import { FaHtml5, FaCss3Alt, FaBootstrap, FaJs, FaReact, FaNodeJs, FaPython, FaFigma } from "react-icons/fa";
import { SiMongodb, SiExpress, SiMysql } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "Bootstrap", icon: <FaBootstrap /> },
  { name: "JavaScript", icon: <FaJs /> },
  { name: "React JS", icon: <FaReact /> },
  { name: "Node JS", icon: <FaNodeJs /> },
  { name: "Express JS", icon: <SiExpress /> },
  { name: "SQL", icon: <SiMysql /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Python", icon: <FaPython /> },
  { name: "Figma", icon: <FaFigma /> },
];

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="icon">{skill.icon}</div>
              <p>{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
