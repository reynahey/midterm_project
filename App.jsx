import React, { useState, useEffect } from 'react';
import './Appstyle.css';
import profileImg from './assets/profile.jpg';


function App() {
  const [isDark, setIsDark] = useState(false);

  // This replicates your toggleTheme() function exactly
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <>
      <div className="blob"></div>

      <nav>
        <h1>Student Web Portfolio</h1>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#reflection">Reflection</a></li>
        </ul>
      </nav>

      <section id="about">
        <div className="about-grid">
          <img 
            src={profileImg}
            alt="Profile" 
          />
          <div>
            <span className="tech-tag">BSIT Student</span>
            <p>Hi I'm</p><h2 className="hero-name">Reyna Francisco</h2>
            <p> This project is a responsive personal website that showcases my profile,
            skills, and learning journey as a BSIT student.</p><br />
            <p className="hero-description">
              I am an IT student with a strong interest in web development and system design.
            </p>
            <div className="stats-flex">
              
              <div>
                <p className="label">Accomplishments and Interest</p>
                <p>One of my biggest accomplishments so far is developing a web-based system project, where I applied my knowledge in programming, databases, and problem-solving. My area of interest includes full-stack development, especially creating functional and user-friendly web applications using technologies like HTML, CSS, JavaScript, and databases.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2 className="section-title">Programming Languages</h2>
        <div className="skills-grid">
          <div className="skill-card">
            <h3>Languages</h3>
            <p>HTML5,Basic JavaScript, PHP, C++</p>
          </div>
          <div className="skill-card">
            <h3>Tools & Platforms</h3>
            <p>Visual Studio Code ,GitHub, Browser Developer Tools</p>
          </div>
          <div className="skill-card">
            <h3>Backend & Data</h3>
            <p>MySQL, XAMPP</p>
          </div>
          <div className="skill-card">
            <h3>Framework</h3>
            <p>React.js</p>
          </div>
        </div>
      </section>

      <section id="projects">
        
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <h3>Barangay Profiling</h3>
            <p> A systematic gathering of basic information about a barangay’s people, households, and conditions to understand its needs and support planning and decision-making.</p>
            <div className="project-meta">
              <strong>Tech stack:</strong>MySQL, HTML, PHP, JavaScript
            </div>
          </div>

          <div className="project-card">
            <h3>Web-based System For Managing and Trading Recyclable Waste</h3>
            <p>An online platform that helps users organize, track, and exchange recyclable materials to support proper waste management.</p>
            <div className="project-meta">
              <strong>Tech stack:</strong> HTML, CSS, JavaScript, PHP, and MySQL
            </div>
          </div>

          
        </div>
      </section>

      <section id="reflection">
        <h2 className="section-title">Reflections</h2>
        <div className="reflection-box">
          <ul className="reflection-list">
          <span className="label">What are the concepts you’ve learned in our discussion in Full-stack development and React.js Framework?</span><br /><li><p>I learned that full-stack development means working on both the front-end
             and the back-end, while the React.js framework is used to build fast and interactive user interfaces by creating reusable components that make web development
             easier and more organized.</p></li>
            <span className="label">What are the concepts that you still want to learn further?</span><li><p>I still want to learn more about advanced full-stack development, especially how to connect complex back-end systems with React.js in real-world projects.</p></li>
           
          </ul>
        </div>
      </section>

      <footer>
        <p>Midterm Project</p>
      </footer>
    </>
  );
}

export default App;