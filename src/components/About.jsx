// src/components/About.jsx
import React from "react";
import profileImage from "../assests/images/pic.jpeg"; // ✅ Your image path

const About = () => {
  return (
    <section id="about" className="retro-box-bw p-6 md:p-10">
      <h2 className="text-4xl border-b-4 border-dashed border-gray-400 pb-2 mb-6 uppercase">
        About<span className="blinking-cursor">_</span>
      </h2>

      <div className="md:flex md:items-center md:space-x-8">
        {/* ✅ Image section */}
        <div className="mb-6 md:mb-0 w-32 h-32 md:w-48 md:h-48 flex-shrink-0 mx-auto md:mx-0">
          <div className="w-full h-full border-4 border-gray-400 rounded-lg overflow-hidden bg-gray-700">
            <img
              src={profileImage}
              alt="Aditya Bhat"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Text content */}
        <div>
          <p className="leading-relaxed">
            I am a dedicated technologist specializing in the intersection of scalable{" "}
            <strong>Full Stack development</strong> and predictive{" "}
            <strong>Machine Learning</strong> models. My passion lies in building{" "}
            <strong>end-to-end applications</strong>, from robust server architecture to
            sophisticated data pipelines. I transform complex data problems into practical,
            performant software solutions. Whether it's architecting a microservice or
            fine-tuning a neural network, I focus on code quality, scalability, and delivering
            tangible business value.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
