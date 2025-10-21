import React from "react";

const About = () => {
  return (
    <section className="container py-5 text-center">
      <h2 className="fw-bold text-primary mb-3">
        <i className="bi bi-info-circle-fill me-2 text-white"></i><p className="text-white">About Travel Hub</p>
      </h2>
      <p className="lead text-white mx-auto" style={{ maxWidth: "700px" }}>
        Travel Hub is a modern platform that simplifies travel booking. From
        flights to hotels, we help travelers plan and manage their adventures
        effortlessly with real-time reviews and curated experiences.
      </p>
    </section>
  );
};

export default About;
