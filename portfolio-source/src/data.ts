// All portfolio content lives here (taken from the resume). Edit text, add/remove items freely.
const GITHUB = "https://github.com/rajputnishtha029-prog";
const LINKEDIN = "https://www.linkedin.com/in/nishtha-rajput-mca-student";

export const profile = {
  name: "Nishtha Rajput",
  role: "MCA Candidate | Aspiring Full Stack Developer",
  tagline: "I build responsive, user-friendly web applications with Java, Spring Boot and React.js.",
  location: "Moradabad, Uttar Pradesh, India",
  email: "rajputnishtha029@gmail.com",
  phone: "+91 8445728510",
  linkedin: LINKEDIN,
  github: GITHUB,
  photo: "/img/nishtha.jpg",
  resume: "/Nishtha_Rajput_Resume.pdf",
  about: [
    "Hi, I'm Nishtha — an MCA student specializing in Software Development and an aspiring Full Stack Developer.",
    "I have practical experience building responsive web applications and working with Java, Spring Boot, React.js, JavaScript and databases. I enjoy creating reliable, user-friendly software, and I'm keen to contribute to real-world development projects.",
    "Outside of code, I'm an NCC B & C certificate holder, a rifle shooting winner and an active badminton player.",
  ],
};

export const skills = [
  { title: "Technical", items: ["Java", "Python", "HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "Spring Boot", "REST APIs", "MongoDB", "MySQL", "SQL"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Eclipse"] },
  { title: "Soft Skills", items: ["Problem Solving", "Logical Thinking", "Team Leadership", "Communication", "Adaptability", "Quick Learning"] },
];

// `link` defaults to your GitHub profile — replace with a repo or live URL per project.
export const projects = [
  { title: "Aptiqu – Mobile Aptitude Learning App", desc: "A mobile app for aptitude learning and practice, with topic-wise learning paths, map/list-based topic navigation, practice quizzes, daily challenges, progress tracking, achievements, ranked duels and a friends section.", tech: ["Mobile App"], link: GITHUB },
  { title: "HRMS – Human Resource Management System", desc: "A web-based application to support employee and HR management workflows.", tech: ["Java", "Spring Boot", "Thymeleaf"], link: GITHUB },
  { title: "E-Commerce Website", desc: "A shopping website project with product-focused pages and a responsive user interface.", tech: ["Web", "Responsive UI"], link: GITHUB },
  { title: "To-Do List Application", desc: "An interactive task-management application to add, organize and track daily tasks.", tech: ["Web"], link: GITHUB },
  { title: "Responsive Web Applications", desc: "Responsive layouts designed for a range of screen sizes using modern frontend technologies.", tech: ["HTML5", "CSS3", "JavaScript"], link: GITHUB },
];

export const experience = [
  { title: "Java with Spring Boot Framework Training", org: "Softpro India Computer Technologies Pvt. Ltd.", date: "June 2026" },
  { title: "Full Stack Developer Certification", org: "Navitech R&D Pvt. Ltd.", date: "" },
  { title: "Full Stack Developer Training", org: "One Roadmap", date: "" },
];

export const education = [
  { title: "Master of Computer Applications (MCA)", org: "Teerthanker Mahaveer University, Moradabad", detail: "Specialization: Software Development · 3rd Semester", date: "Expected 2027" },
  { title: "B.Sc. (Hons.) Computer Science", org: "Dr. Bhimrao Ambedkar University", detail: "", date: "" },
  { title: "ITI – Electrician", org: "Raghav Madhav Private ITI", detail: "", date: "" },
];

export const certifications = [
  { title: "ADCA — Advanced Diploma in Computer Applications", date: "" },
  { title: "MS Office & Networking", date: "Dec 2022" },
  { title: "Basic of Computer & Information Technology", date: "Jun 2023" },
  { title: "Medicinal Plants of Local Areas & Their Application", date: "Dec 2023" },
];

export const achievements = [
  "NCC B & C Certificates: Alpha (A) Grade",
  "Rifle Shooting Winner: District and Division Level",
  "NSS Best Group Leader Award",
  "Active Badminton Player",
];
