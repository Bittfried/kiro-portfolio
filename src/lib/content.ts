export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Stack", href: "#languages" },
  { label: "Training", href: "#training" },
  { label: "About", href: "#about" },
];

export type Project = {
  index: string;
  type: string;
  title: string;
  description: string;
  tags: string[];
  logo?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    type: "Full-stack app",
    title: "Seated",
    description:
      "Building a dining accessibility app with a team, focused on smoother user experience and practical access to restaurant seating.",
    tags: ["Full-stack", "UX", "Team product"],
    logo: "/assets/seated-logo.png",
  },
  {
    index: "02",
    type: "Backend system",
    title: "LibTrack",
    description:
      "Developed backend functionality for a library management system with book records, borrowing transactions, user data, and API-minded structure.",
    tags: ["Backend", "Database", "API logic"],
    image:
      "https://images.pexels.com/photos/13770425/pexels-photo-13770425.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export type Achievement = {
  logo: string;
  alt: string;
  year: string;
  title: string;
  description: string;
};

export const achievements: Achievement[] = [
  {
    logo: "/assets/dict-logo.svg",
    alt: "DICT logo",
    year: "2025",
    title: "Second Runner Up - Philippine Start-Up Challenge",
    description:
      "Built a startup concept for real community needs and presented it to a panel of experts and judges.",
  },
  {
    logo: "/assets/kaspersky-logo.svg",
    alt: "Kaspersky logo",
    year: "2025",
    title: "Kaspersky CTF Challenge Participant",
    description:
      "Solved security challenges with a team across cryptography, reverse engineering, and web vulnerabilities.",
  },
  {
    logo: "/assets/aws-logo.svg",
    alt: "AWS logo",
    year: "Current",
    title: "AWS Business Manager",
    description:
      "Leads business-focused responsibilities while balancing academic and project work.",
  },
  {
    logo: "/assets/google-developers-logo.svg",
    alt: "Google Developers logo",
    year: "Previous",
    title: "DSC-LITES Assistant Business Manager",
    description:
      "Supported organization operations, collaboration, and student-led technical initiatives.",
  },
];

export type SkillGroup = {
  title: string;
  image: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    image:
      "https://images.pexels.com/photos/7988114/pexels-photo-7988114.jpeg?auto=compress&cs=tinysrgb&w=1200",
    skills: ["Python", "Java", "C++", "C#", "Rust", "JavaScript"],
  },
  {
    title: "Web Development",
    image:
      "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=1200",
    skills: ["HTML", "CSS", "Responsive UI", "GitHub Pages"],
  },
  {
    title: "Concepts",
    image:
      "https://images.pexels.com/photos/4384994/pexels-photo-4384994.jpeg?auto=compress&cs=tinysrgb&w=1200",
    skills: ["Data Structures", "Algorithms", "Software Engineering", "Cybersecurity"],
  },
  {
    title: "Tools",
    image:
      "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200",
    skills: ["Figma", "Adobe Photoshop", "Git", "GitHub"],
  },
];

export type Training = {
  logos: { src: string; alt: string }[];
  multi?: boolean;
  year: string;
  title: string;
  description: string;
};

export const trainings: Training[] = [
  {
    logos: [{ src: "/assets/aws-logo.svg", alt: "AWS logo" }],
    year: "2025",
    title: "Amazon Web Service Workshop",
    description: "Learned fundamentals of cloud computing and deployment.",
  },
  {
    logos: [{ src: "/assets/tcon-logo-cropped.png", alt: "TCON8 logo" }],
    year: "2025",
    title: "TCON8 National Cybersecurity Conference",
    description: "Explored emerging technologies and innovation trends.",
  },
  {
    logos: [
      { src: "/assets/git-logo.svg", alt: "Git logo" },
      { src: "/assets/github-mark.svg", alt: "GitHub logo" },
      { src: "/assets/kiro-circle.png", alt: "Kiro logo" },
    ],
    multi: true,
    year: "2026",
    title: "Getting Started with Git, GitHub, and Kiro",
    description:
      "Practiced repositories, commits, branching, and collaboration workflows.",
  },
];

export type TimelineItem = {
  image: string;
  period: string;
  title: string;
  description: string;
};

export const timeline: TimelineItem[] = [
  {
    image:
      "https://images.pexels.com/photos/19766948/pexels-photo-19766948.jpeg?auto=compress&cs=tinysrgb&w=1200",
    period: "2026 - Current",
    title: "Full Stack Developer, Seated",
    description: "Building a dining accessibility app with a product-focused team.",
  },
  {
    image:
      "https://images.pexels.com/photos/13770425/pexels-photo-13770425.jpeg?auto=compress&cs=tinysrgb&w=1200",
    period: "2026",
    title: "Backend Developer, LibTrack",
    description: "Created backend features for records, transactions, and user data.",
  },
  {
    image:
      "https://images.pexels.com/photos/12585545/pexels-photo-12585545.jpeg?auto=compress&cs=tinysrgb&w=1200",
    period: "Expected June 2027",
    title: "BS Computer Science",
    description:
      "Relevant coursework includes data analysis, software engineering, algorithms, web programming, data structures, and app development.",
  },
];

export const contactEmail = "adducul.cs@gmail.com";
export const githubUrl = "https://github.com/Bittfried";
export const linkedinUrl = "https://www.linkedin.com/in/christian-adducul";
