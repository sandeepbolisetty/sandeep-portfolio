import React, { useState } from 'react';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Cpu,
  Bot, ScanEye, Workflow, CircuitBoard, FlaskConical, Code2, Download, MapPin
} from 'lucide-react';

const PROFILE = {
  name: 'Sandeep Bolisetty',
  role: 'Robotics & Automation Engineering Student',
  location: 'India',
  email: 'YOUR_EMAIL@example.com', // Replace before publishing.
  github: 'https://github.com/sandeepbolisetty',
  linkedin: 'https://www.linkedin.com/in/sandeep-bolisetty-b7aa4a30b/',
  resume: '/resume.pdf'
};

const projects = [
  {
    number: '01', category: 'COMPUTER VISION · EMBEDDED SYSTEMS',
    title: 'Gesture-Controlled Bionic Robotic Hand',
    description: 'A vision-based hand-control concept using OpenCV and hand landmarks to map gestures to robotic-hand movement.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Arduino', 'Servo Motors'],
    icon: ScanEye, accent: 'cyan', link: 'https://github.com/sandeepbolisetty'
  },
  {
    number: '02', category: 'UNDERWATER ROBOTICS · SOFTWARE',
    title: 'ROV Telemetry Ground Station',
    description: 'A ground-station project focused on receiving, monitoring and visualizing remotely operated vehicle telemetry.',
    stack: ['Python', 'Telemetry', 'Data Visualization', 'ROV'],
    icon: Workflow, accent: 'violet', link: 'https://github.com/sandeepbolisetty/ROV_Telemetry_Ground_Station'
  },
  {
    number: '03', category: 'INDUSTRIAL ROBOTICS · RESEARCH',
    title: 'Failure-Aware Hybrid Kinematic Calibration',
    description: 'A research direction exploring kinematic model mismatch, calibration quality and error diagnosis for industrial manipulators.',
    stack: ['ABB IRB 1520', 'Python', 'NumPy', 'Machine Learning', 'Optimization'],
    icon: FlaskConical, accent: 'amber', link: 'https://github.com/sandeepbolisetty'
  },
  {
    number: '04', category: 'LEGGED ROBOTICS · MECHANISMS',
    title: 'Multi-Legged Robot Platforms',
    description: 'Hands-on exploration of quadruped, hexapod and octapod robots, including mechanisms, actuation and motion-control concepts.',
    stack: ['Arduino', 'Servo Control', 'Kinematics', 'Mechanical Design'],
    icon: Bot, accent: 'cyan', link: 'https://github.com/sandeepbolisetty'
  },
  {
    number: '05', category: 'EMBEDDED SYSTEMS · MOBILE ROBOTICS',
    title: 'Arduino Line-Following Robot',
    description: 'A mobile robot using infrared sensors and a dual-motor drive to detect and follow a line-based path.',
    stack: ['Arduino Uno', 'IR Sensors', 'TT Gear Motors', 'Motor Driver'],
    icon: CircuitBoard, accent: 'violet', link: 'https://github.com/sandeepbolisetty'
  },
  {
    number: '06', category: 'SMART MANUFACTURING · AUTOMATION',
    title: 'V-ASSURE — Smart Assembly & Quality Assurance',
    description: 'A vision-assisted assembly and inspection concept connecting automation, quality checks and pneumatic/electrical sequencing.',
    stack: ['Automation', 'Machine Vision', 'Pneumatics', 'Control Systems'],
    icon: Cpu, accent: 'amber', link: 'https://github.com/sandeepbolisetty'
  }
];

const skillGroups = [
  { title: 'Robotics & Simulation', icon: Bot, skills: ['ROS 2 Humble', 'RViz', 'Gazebo', 'SLAM concepts', 'Robot Kinematics', 'Navigation'] },
  { title: 'Programming & Vision', icon: Code2, skills: ['Python', 'C / C++', 'OpenCV', 'MediaPipe', 'NumPy', 'Computer Vision'] },
  { title: 'Embedded & Hardware', icon: CircuitBoard, skills: ['Arduino', 'ESP32', 'Raspberry Pi', 'Sensors', 'Motor Drivers', 'Servo Control'] },
  { title: 'Engineering Tools', icon: Workflow, skills: ['Git & GitHub', 'Linux', '3D Printing', 'Automation Studio', 'CAD fundamentals'] }
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Research', '#research'], ['Contact', '#contact']];
  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">SB<span>.</span></span><span className="brand-caption">PORTFOLIO / 2026</span></a>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {navItems.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15} /></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" /> ROBOTICS · AUTOMATION · INNOVATION</div>
          <p className="hero-intro">Hello, I'm</p>
          <h1>Sandeep<br /><span>Bolisetty.</span></h1>
          <h2>Building ideas into <em>intelligent machines.</em></h2>
          <p className="hero-description">I’m a Robotics & Automation Engineering student interested in intelligent robotic systems, computer vision, embedded control and industrial automation.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-quiet" href={PROFILE.resume}>View résumé <Download size={16} /></a>
          </div>
          <div className="hero-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <span><MapPin size={16} /> {PROFILE.location}</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-grid" />
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="profile-frame">
            <div className="profile-placeholder">
              <div className="placeholder-ring"><Bot size={78} strokeWidth={1.1} /></div>
              <span>PROFILE IMAGE</span><small>Replace with your photo</small>
            </div>
            <div className="frame-corner corner-tl" /><div className="frame-corner corner-br" />
          </div>
          <div className="float-card float-top"><span className="mini-icon"><Cpu size={16} /></span><span><b>Robotics</b><small>Design · Build · Test</small></span></div>
          <div className="float-card float-bottom"><span className="pulse-bars"><i /><i /><i /><i /></span><span><b>Always learning</b><small>From simulation to reality</small></span></div>
          <div className="visual-index">FIG. 001 <span>— ENGINEER PROFILE</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <section className="about section-wrap section-block" id="about">
        <SectionHeading eyebrow="01 / ABOUT" title="Curiosity meets engineering." text="I enjoy working at the intersection of software, electronics and mechanical systems." />
        <div className="about-grid">
          <div className="about-main">
            <p className="about-lead">I’m an aspiring robotics engineer focused on creating practical, intelligent systems that connect the digital and physical worlds.</p>
            <p>My work and learning span computer vision, robotic mechanisms, mobile and legged robots, embedded systems and industrial automation. I enjoy understanding how sensing, perception, actuation and control come together in a working system.</p>
            <p>This portfolio is a snapshot of projects, experiments and research directions I’m developing as I grow as an engineer.</p>
          </div>
          <div className="about-facts">
            <div className="fact"><span>01</span><div><b>Think</b><small>Understand the problem and model the system.</small></div></div>
            <div className="fact"><span>02</span><div><b>Build</b><small>Prototype with code, electronics and mechanics.</small></div></div>
            <div className="fact"><span>03</span><div><b>Improve</b><small>Test, measure and iterate toward better results.</small></div></div>
          </div>
        </div>
      </section>

      <section className="skills section-wrap section-block" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Skills & technologies." text="Tools and concepts I use while designing, programming and exploring robotic systems." />
        <div className="skill-grid">
          {skillGroups.map(group => { const Icon = group.icon; return <article className="skill-card" key={group.title}>
            <div className="skill-card-head"><span className="skill-icon"><Icon size={19} /></span><h3>{group.title}</h3></div>
            <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </article>; })}
        </div>
        <p className="small-note">Skill list reflects tools and topics explored; proficiency varies by technology.</p>
      </section>

      <section className="projects section-wrap section-block" id="projects">
        <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects in motion." text="A selection of robotics builds, engineering concepts and software projects." />
        <div className="project-grid">
          {projects.map(project => { const Icon = project.icon; return <article className={`project-card accent-${project.accent}`} key={project.number}>
            <div className="project-top"><span className="project-number">{project.number} / 06</span><span className="project-icon"><Icon size={22} /></span></div>
            <span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p>
            <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
            <a className="project-link" href={project.link} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={16} /></a>
          </article>; })}
        </div>
      </section>

      <section className="research section-wrap section-block" id="research">
        <SectionHeading eyebrow="04 / RESEARCH" title="Questions worth investigating." text="Research interests focused on improving the accuracy, reliability and capability of robotic systems." />
        <div className="research-panel">
          <div className="research-symbol"><FlaskConical size={34} /></div>
          <div className="research-content">
            <span className="research-label">RESEARCH DIRECTION</span>
            <h3>Failure-Aware Hybrid Kinematic Calibration of Industrial Robots Using Machine Learning and Multi-Objective Optimization</h3>
            <p>Exploring how pose selection and kinematic model mismatch influence calibration performance, and how machine-learning methods and multi-objective optimization could support error identification and robust calibration.</p>
            <div className="research-tags"><span>Industrial Manipulators</span><span>ABB IRB 1520 Simulation</span><span>Error Diagnosis</span><span>Optimization</span></div>
            <p className="research-caution">Research in progress — this is a working research direction, not a claim of a published paper or validated result.</p>
          </div>
        </div>
        <div className="interest-row"><span>ALSO INTERESTED IN</span><b>Computer Vision</b><b>Robot Perception</b><b>SLAM & Navigation</b><b>Human–Robot Interaction</b></div>
      </section>

      <section className="contact section-wrap section-block" id="contact">
        <div className="contact-panel">
          <div className="contact-copy">
            <span className="eyebrow">05 / GET IN TOUCH</span><h2>Have a project<br />in <em>mind?</em></h2>
            <p>I'm open to connecting with fellow engineers, researchers and teams working on robotics, automation and intelligent systems.</p>
            <a className="button button-primary" href={`mailto:${PROFILE.email}`}>Say hello <ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-links">
            <a href={`mailto:${PROFILE.email}`}><span><Mail size={19} /></span><div><small>EMAIL</small><b>{PROFILE.email}</b></div><ArrowUpRight size={17} /></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><span><Linkedin size={19} /></span><div><small>LINKEDIN</small><b>Connect professionally</b></div><ArrowUpRight size={17} /></a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer"><span><Github size={19} /></span><div><small>GITHUB</small><b>Explore my repositories</b></div><ArrowUpRight size={17} /></a>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap">
      <a className="brand" href="#home"><span className="brand-mark">SB<span>.</span></span></a>
      <p>Designed & built by Sandeep Bolisetty.</p>
      <a href="#home" className="back-top">BACK TO TOP ↑</a>
      <span className="copyright">© {new Date().getFullYear()} · ALL SYSTEMS NOMINAL</span>
    </footer>
  </div>;
}