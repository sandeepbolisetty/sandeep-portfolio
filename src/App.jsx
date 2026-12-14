import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Cpu, Bot, ScanEye, Workflow, CircuitBoard, FlaskConical, Code2, Download, MapPin, GraduationCap, FileSpreadsheet, Plus } from 'lucide-react';

const profile = {
  name: 'Sandeep Bolisetty',
  role: 'Robotics & Automation Engineering Student',
  email: 'sandeepbolisetty73@gmail.com',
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
  { n: '06', type: 'SMART MANUFACTURING · AUTOMATION', title: 'V-ASSURE — Smart Assembly & Quality Assurance', desc: 'A vision-assisted assembly and inspection concept connecting quality checks with pneumatic and electrical sequencing.', tags: ['Automation', 'Machine Vision', 'Pneumatics', 'Control Systems'], icon: Cpu, tone: 'amber', url: '/projects/v-assure-master-assembly.html' }
];

const skills = [
  { title: 'Robotics & Simulation', icon: Bot, items: ['ROS 2 Humble', 'RViz', 'Gazebo', 'SLAM concepts', 'Robot Kinematics', 'Navigation'] },
  { title: 'Programming & Vision', icon: Code2, items: ['Python', 'C / C++', 'OpenCV', 'MediaPipe', 'NumPy', 'Computer Vision'] },
  { title: 'Embedded & Hardware', icon: CircuitBoard, items: ['Arduino', 'ESP32', 'Raspberry Pi', 'Sensors', 'Motor Drivers', 'Servo Control'] },
  { title: 'Engineering Tools', icon: Workflow, items: ['Git & GitHub', 'Linux', '3D Printing', 'Automation Studio', 'CAD fundamentals'] }
];

// Academic records are intentionally blank until official subject results are supplied.
// You can enter subject marks/grades here in the Academics tab; downloads use these values.
const makeEmptySemester = (number) => ({ number, exam: '', sgpa: '', cgpa: '', subjects: [] });

const officialSemesterRecords = [
{number:1,exam:'January 2025',sgpa:'7.40',cgpa:'7.40',subjects:[
['24CS101','Programming in C','4','6.57','B'],['24EN102','Technical English Communication','3','8.22','A'],['24PY102','Engineering Physics','4','7.04','A'],['24MT101','Linear Algebra and Ordinary Differential Equations','4','6.79','B'],['24CT103','Environmental Studies','3','7.99','A'],['24CY101','IT Tools and Cyber Security','2','9.13','S'],['24ME101','Engineering Graphics','3','7.20','A'],['24SA102','Self-Empowerment and Gender Sensitization *','1','',''],['24SS102','Indian Knowledge Systems *','1','','']]},
{number:2,exam:'June 2025',sgpa:'7.93',cgpa:'7.63',subjects:[
['24CS102','Problem Solving Using Python','3','8.66','S'],['24CT104','Engineering Chemistry','4','7.99','A'],['24EE101','Basics of Electrical and Electronics Engineering','3','7.50','A'],['24MS101','Management Science','3','7.75','A'],['24MT102','Calculus','4','8.06','A'],['24EN101','English Proficiency and Communication Skills','1','6.89','B'],['24SA101','Orientation Session *','1','',''],['24SA103','Physical Fitness, Sports & Games *','1','',''],['24SS101','Constitution of India *','1','','']]},
{number:3,exam:'November 2025',sgpa:'7.76',cgpa:'7.68',subjects:[
['22EE206','Electric Motors for Robotics','4','7.52','A'],['22ST202','Probability & Statistics','4','7.80','A'],['24ME202','Classical Mechanics','3','6.68','B'],['24RA203','Electronics for Automation','4','7.05','A'],['22RA201','Fundamentals of Robotics','4','8.70','S'],['22TP201','Data Structures','4','8.36','A'],['24ME299','Design Thinking and Engineering Orientation','1','8.44','A'],['24SA201','Universal Human Values *','1','','']]},
{number:4,exam:'May 2026',sgpa:'7.82',cgpa:'7.71',subjects:[
['24RA202','Control Systems','4','7.43','A'],['24MT202','Fourier Series and Laplace Transformations','4','6.46','B'],['22RA203','Robot Mechanisms','4','7.77','A'],['24RA204','ROS Programming','4','9.21','S'],['22SA215','APSSDC Electronics Home *','1','',''],['24RA951','Haptic Interfaces and Tactile Sensing *','4','9.53','O'],['24RA201','Field Projects','1','9.46','S']]},
{number:5,exam:'',sgpa:'',cgpa:'',subjects:[]},{number:6,exam:'',sgpa:'',cgpa:'',subjects:[]},{number:7,exam:'',sgpa:'',cgpa:'',subjects:[]}
].map(semester=>({...semester,subjects:semester.subjects.map(([code,subject,credits,gradePoints,grade])=>({code,subject,credits,gradePoints,grade,marksObtained:'',maxMarks:''}))}));

function calculateSgpa(subjects) {
  const rows = subjects.filter(s => s.subject.trim() && s.credits !== '' && s.gradePoints !== '');
  if (!rows.length) return null;
  const totalCredits = rows.reduce((sum, s) => sum + Number(s.credits || 0), 0);
  if (!totalCredits) return null;
  return rows.reduce((sum, s) => sum + Number(s.credits || 0) * Number(s.gradePoints || 0), 0) / totalCredits;
}

function Heading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [robotViewerOpen, setRobotViewerOpen] = useState(false);
  useEffect(() => {
    if (!robotViewerOpen) return;
    const onKeyDown = (event) => { if (event.key === 'Escape') setRobotViewerOpen(false); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKeyDown); };
  }, [robotViewerOpen]);
  const [selectedSemester, setSelectedSemester] = useState(1);
  const [academicSemesters, setAcademicSemesters] = useState(() => officialSemesterRecords);
  const currentSemester = academicSemesters[selectedSemester - 1];
  const currentSgpa = currentSemester.sgpa || (calculateSgpa(currentSemester.subjects)?.toFixed(2) ?? '');
  const updateSubject = (semesterNumber, subjectIndex, field, value) => {
    setAcademicSemesters(previous => previous.map(semester => semester.number !== semesterNumber ? semester : {
      ...semester,
      subjects: semester.subjects.map((subject, index) => index !== subjectIndex ? subject : { ...subject, [field]: value })
    }));
  };
  const addSubject = (semesterNumber) => {
    setAcademicSemesters(previous => previous.map(semester => semester.number !== semesterNumber ? semester : {
      ...semester, subjects: [...semester.subjects, { code: '', subject: '', maxMarks: '', marksObtained: '', grade: '', credits: '', gradePoints: '' }]
    }));
  };
  const downloadTranscript = (semester) => {
    const sgpa = semester.sgpa || (calculateSgpa(semester.subjects)?.toFixed(2) ?? '');
    const rows = semester.subjects.filter(s => s.subject.trim() || s.code || s.grade || s.credits || s.gradePoints);
    const csvRows = [
      ['Academic Transcript - Vignan\'s Foundation for Science, Technology and Research'],
      ['Student', 'Bolisetty Naga Malleswara Sandeep'],
      ['Registration Number', '241FA21014'],
      ['Branch', 'B.Tech - Robotics and Automation Engineering'],
      [`Semester ${semester.number}`],
      ['Course Code', 'Subject', 'Credits', 'Grade Points', 'Letter Grade'],
      ...(rows.length ? rows.map(s => [s.code || '', s.subject, s.credits, s.gradePoints, s.grade]) : [['', '', '', '', '']]),
      [],
      ['Examination', semester.exam || 'Pending'],
      ['SGPA', sgpa || 'Pending'],
      ['CGPA', semester.cgpa || 'Pending'],
      ['* Courses marked with an asterisk are excluded from SGPA/CGPA calculations.']
    ];
    const csv = csvRows.map(row => row.map(value => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob(['\\ufeff', csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `semester-${semester.number}-transcript.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };
  const nav = [['About', '#about'], ['Academics', '?page=academics'], ['Skills', '#skills'], ['Projects', '#projects'], ['Research', '#research'], ['Contact', '#contact']];
  const close = () => setMenuOpen(false);
  if (new URLSearchParams(window.location.search).get('page') === 'academics') {
    return <div className="site-shell academics-page" id="home">
      <header className="topbar">
        <a className="brand" href="./"><span className="brand-mark">SB<span>.</span></span><span className="brand-caption">PORTFOLIO / 2026</span></a>
        <a className="button button-quiet academics-back" href="./"><ArrowDown size={15} /> Back to portfolio</a>
      </header>
      <main>
      <section className="academics section-wrap section-block" id="academics-page">
        <Heading eyebrow="02 / ACADEMICS" title="Academic transcript." text="B.Tech · Robotics and Automation Engineering · Official results recorded through Semester 4." />
        <div className="academics-list">
          {academicSemesters.map(semester => {
            const semesterSgpa = semester.sgpa || (calculateSgpa(semester.subjects)?.toFixed(2) ?? '');
            return <article className="semester-record" key={semester.number}>
              <div className="transcript-heading">
                <div>
                  <span className="research-label">SEMESTER {semester.number} · {semester.exam || "RESULTS PENDING"}</span>
                  <h3>Semester {semester.number}</h3>
                  <p>Bolisetty Naga Malleswara Sandeep · Robotics and Automation Engineering</p>
                </div>
                <button type="button" className="button button-primary transcript-download" onClick={() => downloadTranscript(semester)}><Download size={16} /> Download Semester {semester.number} Transcript</button>
              </div>
              <div className="transcript-table-wrap">
                <table className="transcript-table">
                  <thead><tr><th>Course code</th><th>Subject name</th><th>Credits</th><th>Grade points</th><th>Letter grade</th></tr></thead>
                  <tbody>
                    {semester.subjects.length ? semester.subjects.map((subject, index) => <tr key={index}>
                      <td>{subject.code || '—'}</td>
                      <td>{subject.subject || '—'}</td>
                      <td>{subject.credits || '—'}</td>
                      <td>{subject.gradePoints || '—'}</td>
                      <td>{subject.grade || '—'}</td>
                    </tr>) : <tr><td colSpan="5" className="semester-pending">Semester details pending</td></tr>}
                  </tbody>
                </table>
              </div>
              <div className="semester-results">
                <div className="sgpa-summary"><span>Semester SGPA</span><strong>{semesterSgpa || '—'}</strong><small>{semester.sgpa ? 'As recorded in marks memo' : 'Pending official result'}</small></div>
                <div className="sgpa-summary"><span>Cumulative CGPA</span><strong>{semester.cgpa || '—'}</strong><small>{semester.cgpa ? 'As recorded in marks memo' : 'Pending official result'}</small></div>
              </div>
            </article>;
          })}
          <p className="academic-note"><FileSpreadsheet size={14} /> * Courses marked with an asterisk are excluded from SGPA/CGPA calculations as stated in the supplied details. Downloads are personal soft copies, not institution-issued transcripts.</p>
        </div>
      </section>

      </main>

    <footer className="footer section-wrap"><a className="brand" href="./"><span className="brand-mark">SB<span>.</span></span></a><p>Academic records · Semester-wise transcript workspace</p><span className="copyright">© {new Date().getFullYear()} Sandeep Bolisetty</span></footer>
    </div>;
  }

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
        <div className="hero-visual"><div className="visual-grid" /><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="profile-frame"><img className="profile-photo" src="/profile.jpg" alt="Sandeep Bolisetty, Robotics and Automation Engineering student" /><div className="frame-corner corner-tl" /><div className="frame-corner corner-br" /></div><div className="float-card float-top"><span className="mini-icon"><Cpu size={16} /></span><span><b>Robotics</b><small>Design · Build · Test</small></span></div><div className="float-card float-bottom"><span className="pulse-bars"><i /><i /><i /><i /></span><span><b>Always learning</b><small>From simulation to reality</small></span></div><div className="visual-index">FIG. 001 <span>— ENGINEER PROFILE</span></div></div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>
      <section className="about section-wrap section-block" id="about"><Heading eyebrow="01 / ABOUT" title="Curiosity meets engineering." text="I enjoy working at the intersection of software, electronics and mechanical systems." /><div className="about-grid"><div className="about-main"><p className="about-lead">I’m an aspiring robotics engineer focused on creating practical, intelligent systems that connect the digital and physical worlds.</p><p>My work and learning span computer vision, robotic mechanisms, mobile and legged robots, embedded systems and industrial automation. I enjoy understanding how sensing, perception, actuation and control come together in a working system.</p><p>This portfolio is a snapshot of projects, experiments and research directions I’m developing as I grow as an engineer.</p></div><div className="about-facts">{[['01','Think','Understand the problem and model the system.'],['02','Build','Prototype with code, electronics and mechanics.'],['03','Improve','Test, measure and iterate toward better results.']].map(([n,t,d]) => <div className="fact" key={n}><span>{n}</span><div><b>{t}</b><small>{d}</small></div></div>)}</div></div></section>
      <section className="skills section-wrap section-block" id="skills"><Heading eyebrow="03 / TOOLKIT" title="Skills & technologies." text="Tools and concepts I use while designing, programming and exploring robotic systems." /><div className="skill-grid">{skills.map(group => { const Icon = group.icon; return <article className="skill-card" key={group.title}><div className="skill-card-head"><span className="skill-icon"><Icon size={19} /></span><h3>{group.title}</h3></div><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>; })}</div><p className="small-note">Skill list reflects tools and topics explored; proficiency varies by technology.</p></section>
      <section className="projects section-wrap section-block" id="projects"><Heading eyebrow="04 / SELECTED WORK" title="Projects in motion." text="A selection of robotics builds, engineering concepts and software projects." /><div className="project-grid">{projects.map(project => { const Icon = project.icon; return <article className={'project-card accent-' + project.tone} key={project.n}><div className="project-top"><span className="project-number">{project.n} / 06</span><span className="project-icon"><Icon size={21} /></span></div><span className="project-category">{project.type}</span><h3>{project.title}</h3><p>{project.desc}</p><div className="project-stack">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{project.title === "Multi-Legged Robot Platforms" ? <button type="button" className="project-link project-view-button" onClick={() => setRobotViewerOpen(true)}>Explore interactive 3D model <ArrowUpRight size={15} /></button> : <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={15} /></a>}</article>; })}</div></section>
      <section className="research section-wrap section-block" id="research"><Heading eyebrow="05 / RESEARCH INTERESTS" title="Questions worth investigating." text="Research directions that connect robotics theory with reliable real-world performance." /><div className="research-panel"><div className="research-symbol"><FlaskConical size={28} /></div><div className="research-content"><span className="research-label">CURRENT RESEARCH DIRECTION</span><h3>Failure-Aware Hybrid Kinematic Calibration for Industrial Manipulators</h3><p>Exploring how model mismatch, measurement uncertainty and calibration quality can affect robot accuracy, with an interest in combining analytical kinematics and data-driven error diagnosis.</p><p className="research-caution">Research direction in progress — not presented as a published paper or validated result.</p><div className="research-tags">{['Robot calibration','Kinematics','Error diagnosis','Optimization','Industrial robotics'].map(tag => <span key={tag}>{tag}</span>)}</div></div></div><div className="interest-row"><span className="eyebrow">ALSO INTERESTED IN</span><b>Robot perception</b><b>SLAM & navigation</b><b>Human–robot interaction</b><b>Smart manufacturing</b></div></section>
      <section className="contact section-wrap section-block" id="contact"><div className="contact-panel"><div className="contact-copy"><span className="eyebrow">05 / CONTACT</span><h2>Let's build<br /><em>something useful.</em></h2><p>Have a robotics project, research idea or opportunity in mind? Feel free to reach out.</p><a className="button button-primary" href={'mailto:' + profile.email}><Mail size={16} /> Get in touch <ArrowUpRight size={16} /></a></div><div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><span><Github /></span><div><small>FIND MY CODE</small><b>GitHub</b></div><ArrowUpRight /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><span><Linkedin /></span><div><small>CONNECT PROFESSIONALLY</small><b>LinkedIn</b></div><ArrowUpRight /></a><a href={'mailto:' + profile.email}><span><Mail /></span><div><small>SEND AN EMAIL</small><b>{profile.email}</b></div><ArrowUpRight /></a></div></div></section>
    </main>
      {robotViewerOpen && <div className="robot-viewer-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setRobotViewerOpen(false); }}><section className="robot-viewer-dialog" role="dialog" aria-modal="true" aria-labelledby="robot-viewer-title"><header className="robot-viewer-header"><div><span className="eyebrow">INTERACTIVE CAD MODEL</span><h2 id="robot-viewer-title">Multi-Legged Robot Platforms</h2><p>Drag to rotate · scroll or pinch to zoom</p></div><button className="robot-viewer-close" type="button" aria-label="Close 3D viewer" onClick={() => setRobotViewerOpen(false)}><X size={22} /></button></header><model-viewer class="robot-model-viewer" src="/models/multi-legged-robot.glb" alt="Interactive multi-legged robot CAD assembly" camera-controls touch-action="pan-y" auto-rotate rotation-per-second="12deg" shadow-intensity="1" exposure="1" environment-image="neutral" interaction-prompt="auto"><div slot="poster" className="robot-model-poster">Loading robot CAD model…</div></model-viewer><footer className="robot-viewer-footer"><span>SolidWorks assembly · GLB format</span><button type="button" className="button button-quiet" onClick={(event) => { const viewer = event.currentTarget.closest('.robot-viewer-dialog').querySelector('model-viewer'); viewer.resetTurntableRotation(); viewer.cameraOrbit = 'auto auto auto'; viewer.fieldOfView = 'auto'; }}>Reset view</button></footer></section></div>}
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">SB<span>.</span></span></a><p>Designed around curiosity, built for the real world.</p><span className="copyright">© {new Date().getFullYear()} Sandeep Bolisetty</span><a className="back-top" href="#home">Back to top ↑</a></footer>
  </div>;
}
