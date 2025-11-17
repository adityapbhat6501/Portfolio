// src/components/Projects.jsx
import React, { useState } from "react";

const Projects = () => {
  const [activeTab, setActiveTab] = useState("fullstack");

  const fullstackProjects = [
    { title: "E-Commerce API", desc: "Scalable RESTful API for inventory management and order processing, built with Node.js and MongoDB." },
    { title: "Real-Time Chat App", desc: "WebSockets-based platform using React and Express, supporting group chat and presence detection." },
    { title: "DevOps CI/CD Pipeline", desc: "Automated deployment setup for a web app using Docker, Jenkins, and Kubernetes." },
  ];

  const mlProjects = [
    { title: "Image Captioning Model", desc: "Deep learning solution (CNN + RNN) built in PyTorch to generate natural language descriptions for images." },
    { title: "Time Series Forecasting", desc: "LSTM model to predict energy consumption for a utility company with 95% accuracy." },
    { title: "Financial Fraud Detection", desc: "Implemented an Isolation Forest algorithm for anomaly detection in transaction datasets." },
  ];

  return (
    <section id="projects" className="retro-box-bw p-6 md:p-10">
      <h2 className="text-4xl border-b-4 border-dashed border-gray-400 pb-2 mb-6 uppercase">
        Projects<span className="blinking-cursor">_</span>
      </h2>

      <div className="flex space-x-4 mb-6">
        <button
          className={`brick-button px-6 py-2 uppercase text-lg ${activeTab === "fullstack" ? "bg-black text-white" : ""}`}
          onClick={() => setActiveTab("fullstack")}
        >
          Full Stack Development
        </button>
        <button
          className={`brick-button px-6 py-2 uppercase text-lg ${activeTab === "ml" ? "bg-black text-white" : ""}`}
          onClick={() => setActiveTab("ml")}
        >
          Machine Learning
        </button>
      </div>

      {activeTab === "fullstack" &&
        fullstackProjects.map((proj, idx) => (
          <div key={idx} className="border-4 border-black p-4 bg-white text-black mb-4">
            <span className="text-lg font-bold">[{proj.title}]</span> {proj.desc}
          </div>
        ))}

      {activeTab === "ml" &&
        mlProjects.map((proj, idx) => (
          <div key={idx} className="border-4 border-black p-4 bg-white text-black mb-4">
            <span className="text-lg font-bold">[{proj.title}]</span> {proj.desc}
          </div>
        ))}
    </section>
  );
};

export default Projects;
