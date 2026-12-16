/* CV records from the "Details for Website" Google Form. Open as cv.html?id=<key>. */
window.CV_DATA = {

  aijaz: {
    photo: "assets/images/cv-aijaz.jpg",
    name: "Dr. Mohd Aijaz Siddiqui",
    role: "Project Leader, MeitY SwaYaan Project",
    current_position: "",
    joined: "2025",
    email: "aijaz@iisc.ac.in",
    orcid: "",
    scholar: "",
    linkedin: "https://www.linkedin.com/in/eraijaz/",
    summary: "My research spans UAV autonomy and computational modelling of human in the system loop. At IIT (ISM) Dhanbad, I lead the MeitY SwaYaan drone programme, directing a team of 8 engineers, researchers and interns on vision-based control, GPS-denied and Fixed-wing VTOL platforms. My PhD at IISc Bangalore formulated a sensing-based (GMV) stability model and a unified effort measure that predict natural postures of digital humans through constrained non-linear optimization, combining kinematics, statics and human-subject validation.",
    interests: "Digital Human Modeling, Robotics, Ergonomics, UAV, Vision-Based UAV Control, GPS Denied Systems, Digital Twins, Task Simulation",
    thesis: "",
    education: "Ph.D., Computational Ergonomics, Indian Institute of Science Bangalore | 2026\nMTech, Mechanical Engineering, Aligarh Muslim University | 2015\nBTech, Mechanical Engineering, Aligarh Muslim University | 2010",
    experience: "Project Leader, SwaYaan Project, Indian Institute of Technology (ISM) Dhanbad | Feb 2026-current\nSenior Research Fellow, SwaYaan Project, Indian Institute of Technology (ISM) Dhanbad | Sep 2025 - Feb 2026\nAssistant Manager, Steel Authority of India Ltd, Bokaro Steel City | Aug 2012-Aug 2017\nSenior Planning Engineer, Larsen & Toubro Ltd, Pune | July 2010 - Aug 2011\nSummer Training, Hindustan Aeronautics Limited, Lucknow | May 2009 - July 2009",
    skills: "Digital Human Modelling, Stability Modeling, Physics Modeling, Multibody Kinematics, Analytic Jacobians, Nonlinear Optimisation (SQP, QP), Static Torque Analysis, Motion Capture (OptiTrack, AMTI Force Plates), Anthropometric Modelling, Statistical Modelling, Meta-Analysis, Vision-Based UAV Control (OpenCV), UAV Systems Integration and Flight Testing, C++, Qt, OpenGL, MATLAB, R, Siemens JACK, LaTeX",
  },
  harichand: {
    photo: "assets/images/cv-harichand.jpg",
    name: "Nekkalapu Harichand",
    role: "Project Associate-I",
    joined: "2026",
    email: "harichandnekkalapu@gmail.com",
    scholar: "https://scholar.google.com/citations?hl=en&user=EUzbgXAAAAAJ",
    linkedin: "https://www.linkedin.com/in/harichandnekkalapu",
    summary: "An Electronics and Communication Engineering graduate with hands-on experience in RF design, FPGA systems, and drone electronics. I am currently working on drone platform development, including antenna and payload integration in drones",
    interests: "RF and microwave circuits, FPGA-based systems, drone electronics, embedded systems",
    education: "B.Tech., Electronics and Communication Engineering, Amrita Vishwa Vidyapeetham | 2026",
    experience: "Project Intern, CABS, DRDO | 2025 to 2026\nProject Associate-I, IIT (ISM) Dhanbad | 2026 to present",
    skills: "Verilog, ADS, HFSS, Cadence Virtuso, MATLAB",
  },
  jogesh: {
    photo: "assets/images/cv-jogesh.jpg",
    name: "Jogesh Nammi",
    role: "Project Assistant",
    joined: "2026",
    email: "jogeshnammi068@gmail.com",
    linkedin: "https://www.linkedin.com/in/jogesh-nammi-676760293",
    summary: "ECE graduate currently working at IIT (ISM) Dhanbad on drone systems, focusing on assembly, electronics integration, testing, and embedded systems. Interested in RF engineering, antenna systems, UAV technologies, and wireless communication, with a strong motivation to develop practical technical and research skills.",
    interests: "RF and Microwave Engineering, Antenna Systems, UAV and Drone Communication Systems, Wireless Communication, Embedded Systems, PCB design, Signal Processing",
    education: "B.Tech., Electronics and Communication Engineering, Sanketika Vidya Parishad Engineering College | 2026",
    experience: "Project Assistant, IIT (ISM) Dhanbad | November 2026 – Present\nUAV Engineer Intern | March 2026 – October 2026\nVLSI Physical Design Intern, Abhyasa Semicon Technologies\nTelecom Intern, Visakhapatnam Steel Plant (RINL) | Feb 2025 to march 2025\nEmbedded Systems Intern, Emertxe",
    skills: "Drone Assembly and Integration, UAV Electronics, PCB Design, Electronic Circuit Design using NI Multisim, Microcontroller Programming using MPLAB IDE, Arduino, Embedded Systems, Pixhawk, Mission Planner, VLSI Physical Design, Static Timing Analysis (STA), MATLAB",
  },
  nibash: {
    photo: "assets/images/cv-nibash.jpg",
    name: "Dr. Nibash Kumar Sahu",
    role: "Post-Doctoral Fellow",
    email: "nibash11@gmail.com",
    orcid: "0000-0003-2403-7564",
    scholar: "https://scholar.google.com/citations?user=edAB8jQAAAAJ&hl=en",
    linkedin: "https://www.linkedin.com/in/dr-nibash-sahu-85898032/",
    summary: "Improvement of Next-generation Communication using Metasurface-based Antennas",
    interests: "Metasurface Based Monopole Antenna, Microstrip Antenna, CPW-fed Monopole Antenna",
    thesis: "Design and Development of Metasurface Inspired Dual Band Dual Circularly Polarized Monopole Antennas for WBAN Applications | 2024",
    education: "PhD, Electronics and Communication Engineering, IIIT Bhubaneswar | 2024\nM.Tech, Electronics and Communication Engineering, VSSUT Burla | 2019",
    experience: "Institute Post Doctoral Fellow (IPDF), IIT (ISM) Dhanbad | 2024 to Continuing",
    skills: "CST Studio Suite, HFSS, MATLAB, ADS",
  },
  nikesh: {
    photo: "assets/images/cv-nikesh.jpg",
    name: "Dr. Nikesh Kumar Sahu",
    role: "Alumni",
    current_position: "Lead - RF Design (Kavveri Defence & Wireless Technologies Ltd)",
    email: "nikesh.sahu100@gmail.com",
    interests: "Panel & Omni Antennas, Massive MIMO, Antenna Array, Filters, RF Switches, RADARs",
    thesis: "Dielectric Resonator Antennas with Improved Isolation Characteristics for MIMO Applications | 2022",
    education: "Ph.D., RF & microwave, IIT (ISM) Dhanbad | 2022",
    skills: "HFSS, CST Studio Suite, ADS, AWR Microwave Office, Empire XPU, MATLAB",
  },
};

// The PI's CV is built from the site data (data/*.json, bundled in data.js), so it stays in step with the site.
(function () {
  const S = window.SITE_DATA;
  if (!S) return;
  const P = S.profile;
  const L = (arr) => arr.join("\n");
  const yearOf = (s) => (String(s).match(/(19|20)\d\d/g) || []).slice(0, 1).join("");
  window.CV_DATA.ravi = {
    photo: S.images.profile,
    name: "Prof. Ravi Kumar Gangwar",
    role: "Professor",
    email: P.emails[0],
    scholar: P.links.google_scholar,
    linkedin: P.links.linkedin,
    summary: P.bio_condensed[0],
    interests: P.research_interests.join(", "),
    education: L(P.education.map((e) => `${e.degree}, ${e.field}, ${e.institution} | ${yearOf(e.from)} to ${yearOf(e.to)}`)),
    experience: L(P.experience.slice().reverse().map((e) => `${e.position}, ${e.institution} | ${e.from} to ${e.to}`)),
    extra: [
      ["Professional memberships", L(P.memberships.map((m) => `${m.grade}, ${m.body}${m.membership_no ? " | " + m.membership_no : ""}`))],
      ["Editorial roles", L(P.editorial_roles)],
    ],
  };
})();
