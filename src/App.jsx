import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  Download,
  Menu,
  X,
} from "lucide-react";
import { portfolioData } from "./data/portfolioData";
import "./App.css";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = portfolioData.navigation.map((item) => item.id);
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <h2>{portfolioData.personal.name}</h2>
          </div>

          <div className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
            {portfolioData.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${
                  activeSection === item.id ? "active" : ""
                }`}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div
            className="nav-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              {portfolioData.hero.greeting}{" "}
              <span className="highlight">{portfolioData.hero.name}</span>
            </h1>
            <h2 className="hero-subtitle">{portfolioData.hero.title}</h2>
            <p className="hero-description">{portfolioData.hero.description}</p>
            <div className="hero-buttons">
              {portfolioData.hero.buttons.map((button, index) => (
                <button
                  key={index}
                  className={`btn ${
                    index === 0 ? "btn-primary" : "btn-secondary"
                  }`}
                  onClick={() => scrollToSection(button.action)}
                >
                  {button.text}
                </button>
              ))}
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-placeholder">
              <div className="profile-image-container">
                <div className="profile-image-frame">
                  <div className="profile-image-placeholder">
                    <div className="profile-initials">
                      {portfolioData.personal.name
                        .split(" ")
                        .map((name) => name[0])
                        .join("")}
                    </div>
                  </div>
                  <div className="image-border-decoration"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              {portfolioData.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="about-stats">
              {portfolioData.about.stats.map((stat, index) => (
                <div key={index} className="stat">
                  <h3>{stat.number}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="skills-grid">
            {portfolioData.skills.categories.map((category, index) => (
              <div key={index} className="skill-category">
                <h3>{category.name}</h3>
                <div className="skill-items">
                  {category.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="skill-item">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience">
        <div className="container">
          <h2 className="section-title">Work Experience</h2>
          <div className="timeline">
            {portfolioData.experience.map((job, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-content">
                  <h3>{job.title}</h3>
                  <h4>{job.company}</h4>
                  <p className="timeline-date">{job.period}</p>
                  <ul>
                    {job.achievements.map((achievement, achievementIndex) => (
                      <li key={achievementIndex}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {portfolioData.projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-image">
                  <div className="project-placeholder">{project.title}</div>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex}>{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a
                      href={project.github}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={16} />
                      Code
                    </a>
                    <a
                      href={project.liveDemo}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>{portfolioData.contact.title}</h3>
              <p>{portfolioData.contact.description}</p>
              <div className="contact-details">
                <div className="contact-item">
                  <Mail size={20} />
                  <span>{portfolioData.personal.email}</span>
                </div>
                <div className="contact-item">
                  <Phone size={20} />
                  <span>{portfolioData.personal.phone}</span>
                </div>
                <div className="contact-item">
                  <MapPin size={20} />
                  <span>{portfolioData.personal.location}</span>
                </div>
              </div>
              <div className="social-links">
                <a
                  href={portfolioData.personal.github}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={24} />
                </a>
                <a
                  href={portfolioData.personal.linkedin}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
            <div className="contact-form">
              <form>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder={portfolioData.contact.formPlaceholders.name}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    placeholder={portfolioData.contact.formPlaceholders.email}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder={portfolioData.contact.formPlaceholders.subject}
                    required
                  />
                </div>
                <div className="form-group">
                  <textarea
                    placeholder={portfolioData.contact.formPlaceholders.message}
                    rows="5"
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 {portfolioData.personal.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
