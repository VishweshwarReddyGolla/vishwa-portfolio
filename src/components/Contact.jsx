// import "./Contact.css";

// const Contact = () => {
//   return (
//     <section id="contact" className="contact">
//       <div className="container">
//         <h2>Contact Me</h2>
//         <p className="contact-intro">
//           Feel free to reach out for collaborations or just a friendly hello! 👋
//         </p>

//         <div className="contact-content">
//           <form
//             className="contact-form"
//             action="https://formspree.io/f/your-form-id"
//             method="POST"
//           >
//             <input type="text" name="name" placeholder="Your Name" required />
//             <input type="email" name="email" placeholder="Your Email" required />
//             <textarea name="message" rows="5" placeholder="Your Message" required />
//             <button type="submit">Send Message</button>
//           </form>

//           <div className="contact-info">
//             <h3>Get in Touch</h3>
//             <p><strong>Email:</strong> vishweshwarreddy799@gmail.com</p>
//             <p><strong>Location:</strong> Bangalore, India</p>
//             <div className="social-links">
//               <a href="https://github.com/VishweshwarReddyGolla" target="_blank" rel="noreferrer">GitHub</a>
//               <a href="https://www.linkedin.com/in/vishweshwar-reddy-golla/" target="_blank" rel="noreferrer">LinkedIn</a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;


// import { useState } from "react";
// import "./Contact.css";
// import { ToastContainer, toast } from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';

// const Contact = () => {
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const form = e.target;
//     const formData = new FormData(form);

//     fetch("https://formspree.io/f/your-form-id", {
//       method: "POST",
//       body: formData,
//       headers: {
//         Accept: "application/json",
//       },
//     })
//       .then((response) => {
//         if (response.ok) {
//           toast.success("✅ Message sent successfully!");
//           form.reset();
//         } else {
//           toast.error("❌ Failed to send message.");
//         }
//       })
//       .catch((error) => {
//         console.error("Error:", error);
//         toast.error("⚠️ Something went wrong!");
//       });
//   };

//   return (
//     <section id="contact" className="contact">
//       <div className="container">
//         <h2>Contact Me</h2>
//         <p className="contact-intro">
//           Feel free to reach out for collaborations or just a friendly hello! 👋
//         </p>

//         <div className="contact-content">
//           <form className="contact-form" onSubmit={handleSubmit}>
//             <input type="text" name="name" placeholder="Your Name" required />
//             <input type="email" name="email" placeholder="Your Email" required />
//             <textarea name="message" rows="5" placeholder="Your Message" required />
//             <button type="submit">Send Message</button>
//           </form>

//           <div className="contact-info">
//             <h3>Get in Touch</h3>
//             <p><strong>Email:</strong> vishweshwarreddy799@gmail.com</p>
//             <p><strong>Location:</strong> Bangalore, India</p>
//             <div className="social-links">
//               <a href="https://github.com/VishweshwarReddyGolla" target="_blank" rel="noreferrer">GitHub</a>
//               <a href="https://www.linkedin.com/in/vishweshwar-reddy-golla/" target="_blank" rel="noreferrer">LinkedIn</a>
//             </div>
//           </div>
//         </div>
//       </div>
//       <ToastContainer position="top-right" autoClose={3000} />
//     </section>
//   );
// };

// export default Contact;


// import React from "react";
// import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

// const Contact = () => {
//   return (
//     <section className="contact" id="contact">
//       <div className="contact-container">
//         <h2>Get in Touch</h2>
//         <p className="contact-intro">Let’s build something amazing together. Reach out and let's talk!</p>

//         <div className="contact-wrapper">
//           <form className="contact-form">
//             <input type="text" placeholder="Your Name" required />
//             <input type="email" placeholder="Your Email" required />
//             <textarea placeholder="Your Message" rows="5" required />
//             <button type="submit">Send Message</button>
//           </form>

//           <div className="contact-info">
//             <div className="info-item"><FaEnvelope /> vishwa@example.com</div>
//             <div className="info-item"><FaPhoneAlt /> +91-9876543210</div>

//             <div className="social-links">
//               <a href="#" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
//               <a href="#" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
//               <a href="#" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import "./Contact.css"
import React, { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

const Contact = () => {
  const [formStatus, setFormStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("Message sent successfully!");
    setTimeout(() => setFormStatus(""), 3000); // hide after 3 sec
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <h2>Get in Touch</h2>
        <p className="contact-intro">Let’s build something amazing together. Reach out and let's talk!</p>

        <div className="contact-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required />
            <button type="submit">Send Message</button>
            {formStatus && <p className="form-status">{formStatus}</p>}
          </form>

          <div className="contact-info">
            <div className="info-item"><FaEnvelope /> vishweshwarreddy799@gmail.com</div>
            <div className="info-item"><FaPhoneAlt /> +91-7997549160</div>

            <div className="social-links">
              <a href="https://www.linkedin.com/in/vishweshwar-reddy-golla/"><FaLinkedin /></a>
              <a href="https://github.com/VishweshwarReddyGolla"><FaGithub /></a>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
