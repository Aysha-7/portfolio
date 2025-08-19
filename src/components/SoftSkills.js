import React from "react";
import "./SoftSkills.css";
import figma from "../assets/figma.jpg";
import photoshop from "../assets/ps.jpg";
import canva from "../assets/canva.jpg";
import vscode from "../assets/vscode.jpg";
import github from "../assets/githubb.jpg";

const softSkills = [
  "Active Listening",
  "Time Management",
  "Team Collaboration",
  "Skill Development",
  "Tutoring",
  "Creative Thinking",
];

const tools = [
  { name: "Figma", icon: figma },
  { name: "Photoshop", icon: photoshop },
  { name: "Canva", icon: canva },
  { name: "VS Code", icon: vscode },
  { name: "GitHub", icon: github },
];

const SoftSkills = () => {
  return (
    <section className="skills-container">
      <div className="glass-card">
        <h2>Soft Skills</h2>
        <ul className="skills-list">
          {softSkills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>

        <h2>Tools</h2>
        <div className="tools-grid">
          {tools.map((tool, index) => (
            <div className="tool-item" key={index}>
              <img src={tool.icon} alt={tool.name} />
              <span>{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoftSkills;
