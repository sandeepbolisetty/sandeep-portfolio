import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Cpu, Bot, ScanEye, Workflow, CircuitBoard, FlaskConical, Code2, Download, MapPin } from 'lucide-react';

const profile = {
  name: 'Sandeep Bolisetty',
  role: 'Robotics & Automation Engineering Student',
  email: 'YOUR_EMAIL@example.com',
  github: 'https://github.com/sandeepbolisetty',
  linkedin: 'https://www.linkedin.com/in/sandeep-bolisetty-b7aa4a30b/',
  resume: '/resume.pdf'
};

const projects = [
  { n: '01', type: 'COMPUTER VISION · EMBEDDED SYSTEMS', title: 'Gesture-Controlled Bionic Robotic Hand', desc: 'A vision-based hand-control concept using hand landmarks to map gestures to robotic-hand movement.', tags: ['Python', 'OpenCV', 'MediaPipe', 'Arduino', 'Servos'], icon: ScanEye, tone: 'cyan', url: profile.github },
  { n: '02', type: 'UNDERWATER ROBOTICS · SOFTWARE', title: 'ROV Telemetry Ground Station', desc: 'A ground-station project focused on receiving, monitoring and visualizing remotely operated vehicle telemetry.', tags: ['Python', 'Telemetry', 'Data Visualization', 'ROV'], icon: Workflow, tone: 'violet', url: 'https://github.com/sandeepbolisetty/ROV_Telemetry_Ground_Station' },
  { n: '03', type: 'INDUSTRIAL ROBOTICS · RESEARCH', title: 'Failure-Aware Hybrid Kinematic Calibration', desc: 'A research direction exploring kinematic model mismatch, calibration quality and error diagnosis for industrial manipulators.', tags: ['ABB IRB 1520', 'Python', 'NumPy', 'Optimization'], icon: FlaskConical, tone: 'amber', url: profile.github },
  { n: '04', type: 'LEGGED ROBOTICS · MECHANISMS', title: 'Multi-Legged Robot Platforms', desc: 'Exploring quadruped, hexapod and octapod robots, including mechanisms, actuation and motion-control concepts.', tags: ['Arduino', 'Servo Control', 'Kinematics', 'Mechanical Design'], icon: Bot, tone: 'cyan', url: profile.github },
  { n: '05', type: 'EMBEDDED SYSTEMS · MOBILE ROBOTICS', title: 'Arduino Line-Following Robot', desc: 'A mobile robot using infrared sensors and a dual-motor drive to detect and follow a line-based path.', tags: ['Arduino Uno', 'IR Sensors', 'Motors', 'Motor Driver'], icon: CircuitBoard, tone: 'violet', url: profile.github },
  { n: '06', type: 'SMART MANUFACTURING · AUTOMATION', title: 'V-ASSURE — Smart Assembly & Quality Assurance', desc: 'A vision-assisted assembly and inspection concept connecting quality checks with pneumatic and electrical sequencing.', tags: ['Automation', 'Machine Vision', 'Pneumatics', 'Control Systems'], icon: Cpu, tone: 'amber', url: profile.github }
];

const skills = [
  { title: 'Robotics & Simulation', icon: Bot, items: ['ROS 2 Humble', 'RViz', 'Gazebo', 'SLAM concepts', 'Robot Kinematics', 'Navigation'] },
  { title: 'Programming & Vision', icon: Code2, items: ['Python', 'C / C++', 'OpenCV', 'MediaPipe', 'NumPy', 'Computer Vision'] },
  { title: 'Embedded & Hardware', icon: CircuitBoard, items: ['Arduino', 'ESP32', 'Raspberry Pi', 'Sensors', 'Motor Drivers', 'Servo Control'] },
  { title: 'Engineering Tools', icon: Workflow, items: ['Git & GitHub', 'Linux', '3D Printing', 'Automation Studio', 'CAD fundamentals'] }
];

function Heading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Research', '#research'], ['Contact', '#contact']];
  const close = () => setMenuOpen(false);
  return <div className="site-shell" id="home">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={close}><span className="brand-mark">SB<span>.</span></span><span className="brand-caption">PORTFOLIO / 2026</span></a>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={close}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={close}>Let's connect <ArrowUpRight size={15} /></a></nav>
    </header>
    <main>
      <section className="hero section-wrap">
        <div className="hero-copy"><div className="availability"><span className="status-dot" /> ROBOTICS · AUTOMATION · INNOVATION</div><p className="hero-intro">Hello, I'm</p><h1>Sandeep<br /><span>Bolisetty.</span></h1><h2>Building ideas into <em>intelligent machines.</em></h2><p className="hero-description">I’m a Robotics & Automation Engineering student interested in intelligent robotic systems, computer vision, embedded control and industrial automation.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a><a className="button button-quiet" href={profile.resume}>View résumé <Download size={16} /></a></div>
          <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><span><MapPin size={16} /> India</span></div>
        </div>
        <div className="hero-visual"><div className="visual-grid" /><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="profile-frame"><div className="profile-placeholder"><div className="placeholder-ring"><Bot size={78} strokeWidth={1.1} /></div><span>PROFILE IMAGE</span><small>Add your photo as public/profile.jpg</small></div><div className="frame-corner corner-tl" /><div className="frame-corner corner-br" /></div><div className="float-card float-top"><span className="mini-icon"><Cpu size={16} /></span><span><b>Robotics</b><small>Design · Build · Test</small></span></div><div className="float-card float-bottom"><span className="pulse-bars"><i /><i /><i /><i /></span><span><b>Always learning</b><small>From simulation to reality</small></span></div><div className="visual-index">FIG. 001 <span>— ENGINEER PROFILE</span></div></div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>
      <section className="about section-wrap section-block" id="about"><Heading eyebrow="01 / ABOUT" title="Curiosity meets engineering." text="I enjoy working at the intersection of software, electronics and mechanical systems." /><div className="about-grid"><div className="about-main"><p className="about-lead">I’m an aspiring robotics engineer focused on creating practical, intelligent systems that connect the digital and physical worlds.</p><p>My work and learning span computer vision, robotic mechanisms, mobile and legged robots, embedded systems and industrial automation. I enjoy understanding how sensing, perception, actuation and control come together in a working system.</p><p>This portfolio is a snapshot of projects, experiments and research directions I’m developing as I grow as an engineer.</p></div><div className="about-facts">{[['01','Think','Understand the problem and model the system.'],['02','Build','Prototype with code, electronics and mechanics.'],['03','Improve','Test, measure and iterate toward better results.']].map(([n,t,d]) => <div className="fact" key={n}><span>{n}</span><div><b>{t}</b><small>{d}</small></div></div>)}</div></div></section>
      <section className="skills section-wrap section-block" id="skills"><Heading eyebrow="02 / TOOLKIT" title="Skills & technologies." text="Tools and concepts I use while designing, programming and exploring robotic systems." /><div className="skill-grid">{skills.map(group => { const Icon = group.icon; return <article className="skill-card" key={group.title}><div className="skill-card-head"><span className="skill-icon"><Icon size={19} /></span><h3>{group.title}</h3></div><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>; })}</div><p className="small-note">Skill list reflects tools and topics explored; proficiency varies by technology.</p></section>
      <section className="projects section-wrap section-block" id="projects"><Heading eyebrow="03 / SELECTED WORK" title="Projects in motion." text="A selection of robotics builds, engineering concepts and software projects." /><div className="project-grid">{projects.map(project => { const Icon = project.icon; return <article className={'project-card accent-' + project.tone} key={project.n}><div className="project-top"><span className="project-number">{project.n} / 06</span><span className="project-icon"><Icon size={21} /></span></div><span className="project-category">{project.type}</span><h3>{project.title}</h3><p>{project.desc}</p><div className="project-stack">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="project-link" href={project.url} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={15} /></a></article>; })}</div></section>
      <section className="research section-wrap section-block" id="research"><Heading eyebrow="04 / RESEARCH INTERESTS" title="Questions worth investigating." text="Research directions that connect robotics theory with reliable real-world performance." /><div className="research-panel"><div className="research-symbol"><FlaskConical size={28} /></div><div className="research-content"><span className="research-label">CURRENT RESEARCH DIRECTION</span><h3>Failure-Aware Hybrid Kinematic Calibration for Industrial Manipulators</h3><p>Exploring how model mismatch, measurement uncertainty and calibration quality can affect robot accuracy, with an interest in combining analytical kinematics and data-driven error diagnosis.</p><p className="research-caution">Research direction in progress — not presented as a published paper or validated result.</p><div className="research-tags">{['Robot calibration','Kinematics','Error diagnosis','Optimization','Industrial robotics'].map(tag => <span key={tag}>{tag}</span>)}</div></div></div><div className="interest-row"><span className="eyebrow">ALSO INTERESTED IN</span><b>Robot perception</b><b>SLAM & navigation</b><b>Human–robot interaction</b><b>Smart manufacturing</b></div></section>
      <section className="contact section-wrap section-block" id="contact"><div className="contact-panel"><div className="contact-copy"><span className="eyebrow">05 / CONTACT</span><h2>Let's build<br /><em>something useful.</em></h2><p>Have a robotics project, research idea or opportunity in mind? Feel free to reach out.</p><a className="button button-primary" href={'mailto:' + profile.email}><Mail size={16} /> Get in touch <ArrowUpRight size={16} /></a></div><div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><span><Github /></span><div><small>FIND MY CODE</small><b>GitHub</b></div><ArrowUpRight /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><span><Linkedin /></span><div><small>CONNECT PROFESSIONALLY</small><b>LinkedIn</b></div><ArrowUpRight /></a><a href={'mailto:' + profile.email}><span><Mail /></span><div><small>SEND AN EMAIL</small><b>{profile.email}</b></div><ArrowUpRight /></a></div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">SB<span>.</span></span></a><p>Designed around curiosity, built for the real world.</p><span className="copyright">© {new Date().getFullYear()} Sandeep Bolisetty</span><a className="back-top" href="#home">Back to top ↑</a></footer>
  </div>;
}
