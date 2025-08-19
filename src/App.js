import React from "react";
import './App.css';
import SoftSkills from "./components/SoftSkills"; 
import githubPreview from './assets/github.jpg';
import linkedinPreview from './assets/linkedin.jpg';

function App() {
  return (
    <div className="app">
      {/* Hero Section */}
      <section className="section hero">
        <div className="hero-left">
          <h1 className="hero-title">Aysha Ameera</h1>
          <p className="hero-sub">
            Motivated Computer Science Student | UI/UX & Front-End Enthusiast
          </p>
          <a href="AYSHA AMEERA.docx" download className="hero-btn">
            Download Resume
          </a>
        </div>
        <div className="hero-image">
      <img src={require("./assets/profile.png")} alt="Aysha Ameera" className="profile-pic" />
    </div>
      </section>

      {/* About Me Section */}
      {/* About Me Section */}
<section className="section glass-box about">
  <h2 className="section-title">About Me</h2>
  <p className="about-text">
    Passionate about digital design and development, I love creating intuitive and aesthetic user experiences.  
    As a CS student, I’m eager to contribute to meaningful projects and continuously grow.
  </p>
</section>


      {/* Soft Skills */}
      <SoftSkills/>

      {/* Projects Section */}
      <section className="section">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          <div className="project-card red">
            <h3>Netflix Clone</h3>
            <p>Responsive UI using HTML/CSS with layout and usability emphasis.</p>
            <a href="https://github.com/Aysha-7/netflix-clone" target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <div className="project-card yellow">
            <h3>Event Portal</h3>
            <p>Department portal with clean UX and simple navigation.</p>
            <a href="https://github.com/Aysha-7/task-tracker-web-app" target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <div className="project-card purple">
            <h3>Affiliate Marketing</h3>
            <p>3-month campaign exploring digital marketing and user behavior.</p>
          </div>
        </div>
      </section>

      {/* GitHub & LinkedIn Mobile Previews */}
     {/* GitHub & LinkedIn Mobile Previews */}
{/* GitHub & LinkedIn Mobile Previews */}
<section className="section phone-section">
  <h2 className="section-title">Connect</h2>
  <div className="phone-preview">

    {/* GitHub Phone */}
    <a 
      href="https://github.com/Aysha-7" 
      target="_blank" 
      rel="noreferrer" 
      className="phone-box"
    >
      <img src={require("./assets/github.jpg")} alt="GitHub Preview" className="phone" />
      <p>GitHub</p>
    </a>

    {/* LinkedIn Phone */}
    <a 
      href="https://linkedin.com/in/aysha-ameera-60394b290" 
      target="_blank" 
      rel="noreferrer" 
      className="phone-box"
    >
      <img src={require("./assets/linkedin.jpg")} alt="LinkedIn Preview" className="phone" />
      <p>LinkedIn</p>
    </a>

  </div>
</section>


    </div>
  );
}

export default App;
