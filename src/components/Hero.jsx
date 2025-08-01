

import "./Hero.css";
// import profile from '../assets/profile.jpg';
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <motion.h1 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Hi, I'm <span>Vishweshwar Reddy</span>
        </motion.h1>

        <motion.h2 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Frontend Developer
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          I build beautiful, fast and accessible web apps using React.js
        </motion.p>

        <motion.a 
          href="#contact" 
          className="btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Let's Connect
        </motion.a>
      </div>

      <motion.div 
        className="hero-image"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img src="https://i.postimg.cc/9FhHt4Hv/profile.jpg" alt="My Profile" className="profile-img" />
      </motion.div>
    </section>
  );
};

export default Hero;
