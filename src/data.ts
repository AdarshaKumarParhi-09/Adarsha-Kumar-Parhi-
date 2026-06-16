import { ContactInfo, EducationInfo, SkillCategory, ExperienceInfo, ProjectInfo } from "./types";

export const personalData = {
  name: "Adarsha Kumar Parhi",
  title: "Full Stack Web Developer",
  subTitle: "B.Tech Computer Science & Engineering (2026 Passout)",
  aboutText: "A passionate and driven Computer Science & Engineering undergraduate with a strong foundation in designing, developing, and deploying full-stack web applications. Extremely proficient in build architectures using Java Spring Boot on the backend and modern JavaScript frameworks like React and Angular on the frontend. Dedicated to parsing complex requirements into clean, scalable, and high-performance user experiences.",
};

export const contactInfo: ContactInfo = {
  phone: "+91 7894396321",
  email: "adarshaparhi123@gmail.com",
  github: "https://github.com/AdarshaKumarParhi-09",
  linkedin: "https://www.linkedin.com/in/adarsha-kumar-parhi-865308265/",
  resumeUrl: "https://drive.google.com/file/d/13pAOvvLRbeT6xcQYxLAR9uLVC_A_pjxY/view?usp=sharing",
};

export const educationInfo: EducationInfo = {
  degree: "Bachelor of Technology",
  major: "Computer Science & Engineering",
  year: "2026 Passout",
  cgpa: 7.63,
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Technologies",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "Angular", "React"],
  },
  {
    title: "Backend Technologies",
    skills: ["Java", "Spring", "Spring Boot", "RESTful API", "MVC Architecture", "Node.js", "Express.js"],
  },
  {
    title: "Databases & Storage",
    skills: ["MySQL"],
  },
  {
    title: "Tools & Ecosystem",
    skills: ["Git", "GitHub", "VS Code", "Postman", "IntelliJ IDEA"],
  },
];

export const experienceInfo: ExperienceInfo = {
  role: "Full Stack Web Development Intern",
  company: "Infotact Solution",
  location: "Bangalore, India",
  period: "Internship & Certification Program",
  certificateUrl: "https://drive.google.com/drive/folders/1bf9_H10E6CgKJP4L668dDVgtGXR9Yb7G",
  description: [
    "Collaborated on designing and developing responsive front-end interfaces using HTML, CSS, JavaScript, and React, achieving cross-device UI compatibility.",
    "Integrated backend RESTful APIs built with Java/Spring Boot and Node.js for robust data transactions and structured flow controllers.",
    "Debugged application elements using Postman and VS Code, reducing load times and improving MVC architecture compliance.",
    "Managed code state cycles using Git and GitHub, collaborating actively within a professional engineering workflow.",
  ],
};

export const projectsData: ProjectInfo[] = [
  {
    title: "Job Listing Portal",
    description: "My Professional Internship Project built to streamline recruiter listings and applicant profile matching with secure relational storage.",
    technologies: ["React", "Node.js", "Express.js", "MySQL", "RESTful API"],
    githubUrl: "https://github.com/AdarshaKumarParhi-09",
    features: [
      "Designed clean, responsive candidate interfaces with React for modular state workflows.",
      "Engineered backend REST endpoints in Node.js & Express.js for real-time job listings querying.",
      "Maintained structured schemas under MySQL to store profile metadata and resume details safely.",
    ],
  },
  {
    title: "Fund Raising Platform",
    description: "My Final Year Individual Project facilitating decentralized peer campaign creations, secure patron pledges, and robust endpoint validations.",
    technologies: ["Angular", "Spring Boot", "Spring Security", "MySQL", "Postman", "RESTful API"],
    githubUrl: "https://github.com/AdarshaKumarParhi-09",
    features: [
      "Engineered a polished modern client-side portal utilizing advanced Angular 19 structures.",
      "Secured endpoints with Spring Security to enforce role-based access rules for donors and organizers.",
      "Designed database relationships with MySQL, testing performance parameters via Postman.",
    ],
  },
];
