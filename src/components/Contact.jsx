// src/components/Contact.jsx
import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="retro-box-bw p-6 md:p-10">
      <h2 className="text-4xl border-b-4 border-dashed border-gray-400 pb-2 mb-6 uppercase">
        Contact<span className="blinking-cursor">_</span>
      </h2>
      <div className="text-center space-y-4">
        <p className="text-2xl">Let's connect and build something impactful.</p>
        <p className="text-3xl text-gray-600">bhataditya2005@gmail.com</p>

        <div className="flex justify-center space-x-8 pt-4">
          {/* GitHub Icon from CDN */}
          <a
            href="https://github.com/adityapbhat6501"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-icon"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
              alt="GitHub"
              className="w-10 h-10"
            />
          </a>

          {/* LinkedIn Icon from CDN */}
          <a
            href="https://www.linkedin.com/in/aditya-bhat-776374391/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-icon"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
              alt="LinkedIn"
              className="w-10 h-10"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
