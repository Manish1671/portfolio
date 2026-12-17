// Single source of truth for the site's content.
// Kept in sync with the master CV (public/Manish-Tiwari-CV.pdf).

const DEVICON = "https://raw.githubusercontent.com/devicons/devicon/master/icons";

export const profile = {
  name: "Manish Tiwari",
  firstName: "Manish",
  title: "Software Engineer",
  location: "Pune, Maharashtra",
  roles: ["Full-Stack Engineer", "Backend Developer", "AWS Certified Architect"],
  shortBio:
    "I build production full-stack systems with TypeScript, Node.js/NestJS, FastAPI and PostgreSQL, and ship them with Docker, CI/CD and AWS.",
  about:
    "I am a Computer Science and Engineering student at Lovely Professional University and a freelance software engineer. I design secure APIs, clean data models and responsive interfaces, and I take products all the way to production.",
  email: "manishtiwari1671@gmail.com",
  phone: "+91 7264055610",
  github: "https://github.com/Manish1671",
  githubLabel: "github.com/Manish1671",
  linkedin: "https://www.linkedin.com/in/manish-tiwari-772982286",
  linkedinLabel: "linkedin.com/in/manish-tiwari-772982286",
  resumeLink: "/Manish-Tiwari-CV.pdf",
};

// Proof points shown in the hero. Concrete numbers beat adjectives.
export const highlights = [
  { value: "300+", label: "LeetCode & HackerRank problems" },
  { value: "8.34", label: "CGPA at LPU" },
  { value: "AWS", label: "Certified Solutions Architect" },
  { value: "Live", label: "Client product in production" },
];

export const experience = [
  {
    role: "Freelance Software Engineer",
    company: "Shramasa",
    companyNote: "Skincare D2C Startup",
    period: "Jul 2026 – Present",
    current: true,
    link: "https://shramasa.in/",
    github: "https://github.com/Manish1671/shramasa",
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Razorpay", "Docker", "GitHub Actions"],
    points: [
      "Architected and shipped a production e-commerce platform end-to-end using Next.js, NestJS, TypeScript, PostgreSQL and Prisma, covering customer, admin and inventory workflows for a live skincare brand.",
      "Built secure REST APIs with JWT authentication and role-based authorization for products, the full order lifecycle, inventory tracking and a coupon engine.",
      "Integrated Razorpay payments with server-side signature verification, so orders are confirmed only after a verified payment.",
      "Delivered a responsive, SEO-optimized storefront with optimized image delivery, plus an admin dashboard for managing products, customers and orders.",
      "Containerized the stack with Docker, automated build and deploy with GitHub Actions CI/CD, and deployed to production with a custom domain and SSL, working directly with the founders on requirements.",
    ],
  },
];

export const skillGroups = [
  { key: "languages", label: "Languages", skills: ["TypeScript", "JavaScript", "Python", "Java", "C++", "SQL"] },
  { key: "backend", label: "Backend", skills: ["Node.js", "NestJS", "Express.js", "FastAPI", "REST APIs", "JWT / Role-Based Access Control"] },
  { key: "frontend", label: "Frontend", skills: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"] },
  { key: "databases", label: "Databases", skills: ["PostgreSQL", "MySQL", "MongoDB", "Prisma ORM", "Alembic"] },
  { key: "cloud", label: "Cloud & DevOps", skills: ["AWS (Solutions Architect – Associate)", "Docker", "GitHub Actions CI/CD", "Git", "Linux"] },
  { key: "core", label: "Core CS", skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
];

export const achievements = [
  {
    title: "300+ Problems on LeetCode & HackerRank",
    description: "Consistent algorithmic practice across arrays, strings, trees, graphs, dynamic programming and more.",
    highlight: "300+ Problems",
  },
  {
    title: "Adobe Hackathon — Build & Connect, Stage 2",
    description: "Qualified for Stage 2 of Adobe's \"Build and Connect\" hackathon.",
    highlight: "Stage 2",
  },
];

// `invert` lightens icons that are drawn in black so they show on the dark theme
export const techStacks = [
  { icon: `${DEVICON}/typescript/typescript-original.svg`, language: "TypeScript" },
  { icon: "javascript.svg", language: "JavaScript" },
  { icon: `${DEVICON}/python/python-original.svg`, language: "Python" },
  { icon: "reactjs.svg", language: "React" },
  { icon: `${DEVICON}/nextjs/nextjs-original.svg`, language: "Next.js", invert: true },
  { icon: "nodejs.svg", language: "Node.js" },
  { icon: `${DEVICON}/nestjs/nestjs-original.svg`, language: "NestJS" },
  { icon: `${DEVICON}/fastapi/fastapi-original.svg`, language: "FastAPI" },
  { icon: `${DEVICON}/postgresql/postgresql-original.svg`, language: "PostgreSQL" },
  { icon: `${DEVICON}/mongodb/mongodb-original.svg`, language: "MongoDB" },
  { icon: `${DEVICON}/prisma/prisma-original.svg`, language: "Prisma", invert: true },
  { icon: "tailwind.svg", language: "Tailwind CSS" },
  { icon: `${DEVICON}/docker/docker-original.svg`, language: "Docker" },
  { icon: `${DEVICON}/amazonwebservices/amazonwebservices-original.svg`, language: "AWS", invert: true },
  { icon: `${DEVICON}/githubactions/githubactions-original.svg`, language: "GitHub Actions" },
  { icon: `${DEVICON}/git/git-original.svg`, language: "Git" },
  { icon: `${DEVICON}/linux/linux-original.svg`, language: "Linux" },
  { icon: `${DEVICON}/java/java-original.svg`, language: "Java" },
];

export const projects = [
  {
    id: "shramasa",
    Highlights: ["Client Project", "Live in Production", "Payments + CI/CD"],
    category: "E-Commerce",
    impact: "Live at shramasa.in",
    Img: "/shramasa-preview.png",
    Title: "Shramasa — D2C E-Commerce Platform",
    Description:
      "Production e-commerce platform for Shramasa, a live skincare D2C brand, built end-to-end as a freelance engineer: storefront, admin dashboard, inventory, coupons and verified Razorpay payments.",
    Link: "https://shramasa.in/",
    Github: "https://github.com/Manish1671/shramasa",
    TechStack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
    Features: [
      "Secure REST APIs with JWT authentication and role-based authorization for products, orders, inventory and coupons.",
      "Razorpay payments with server-side signature verification — orders confirm only after a verified payment.",
      "Responsive, SEO-optimized storefront with optimized image delivery, plus an admin dashboard for products, customers and orders.",
      "Dockerized stack with GitHub Actions CI/CD, deployed to production with a custom domain and SSL.",
      "Built directly with the founders, from requirements to launch.",
    ],
  },
  {
    id: "skilllens",
    Highlights: ["Placement Readiness", "Deterministic Scoring", "Dockerized"],
    category: "EdTech",
    impact: "Jun – Jul 2026",
    Img: "/skilllens-preview.png",
    Title: "SkillLens — Placement Readiness Platform",
    Description:
      "Full-stack platform that scores a student's skill mastery from their coding-problem attempts and recommends the next best topic to practise.",
    Link: "https://skilllens-manish1671-web.onrender.com/",
    Github: "https://github.com/Manish1671/SkillLens",
    TechStack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
    Features: [
      "PostgreSQL data model for attempts, evidence, mastery snapshots and recommendations, versioned with Alembic migrations.",
      "Every score comes from deterministic, testable scoring engines — no black-box ML.",
      "Cookie-based JWT authentication with user-scoped APIs.",
      "Production Docker image that runs migrations and seeds catalog data on startup.",
    ],
  },
];

export const certificates = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    date: "Apr 2026",
    link: "",
  },
  {
    title: "OCI 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    date: "Apr 2026",
    link: "",
  },
  {
    title: "Oracle Data Platform 2025 Certified Foundations Associate",
    issuer: "Oracle",
    date: "Apr 2026",
    link: "",
  },
];

export const education = [
  {
    institution: "Lovely Professional University",
    degree: "B.Tech, Computer Science and Engineering",
    period: "Aug 2023 – Expected 2027",
    location: "Phagwara, Punjab",
    score: "CGPA: 8.34",
  },
  {
    institution: "Dr. D.Y. Patil Arts, Commerce & Science College",
    degree: "Higher Secondary (Class XII)",
    period: "2019 – 2021",
    location: "Pune, Maharashtra",
    score: "Percentage: 87.83%",
  },
];
