export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "blog", label: "Blogs" },
  { id: "contact", label: "Contact" },
];

export const projects = [
  {
    title: "Blockchain",
    category: "Distributed systems",
    description: "A Python blockchain project exploring distributed ledger concepts, blocks, and transaction records.",
    technologies: ["Python"],
    link: "https://github.com/Lynton15/blockchain",
    image: "/previews/blockchain-preview.png",
  },
  {
    title: "Trust Firewall",
    category: "Cybersecurity",
    description: "A trust-based firewall project for evaluating network access and protecting against suspicious activity.",
    technologies: ["Python", "Security"],
    link: "https://github.com/manjushri13/TrustFirewall",
    image: "/previews/trust-firewall-preview.png",
  },
  {
    title: "Scavenger Hunt",
    category: "Interactive game",
    description: "An HTML mystery experience where players solve clues and crack the code to find the killer.",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/Lynton15/Scavenger-Hunt",
    image: "/previews/scavenger-hunt-preview.png",
  },
];

export const articles = [
  {
    date: "Learning journal",
    title: "From HTML and CSS to React: My Learning Journey",
    description: "How I moved from the foundations of the web to building interactive React interfaces.",
    category: "Frontend development",
    readTime: "8 min read",
    subtitle: "Exploring modern frontend development, one concept at a time.",
    link: "/blogs/react-learning-journey",
  },
  {
    date: "Internship journal",
    title: "Building My First C++ Application: Automating Browser Cache Cleanup",
    description: "What I learned while developing a Chrome cache cleanup application during my internship.",
    category: "C++ & systems",
    readTime: "9 min read",
    subtitle: "My internship experience and first practical C++ application assignment.",
    link: "/blogs/cpp-browser-cache-cleanup",
  },
  {
    date: "Server journal",
    title: "Giving an Old Laptop a New Purpose: My Arch Linux Server",
    description: "Building a remotely accessible personal server and learning Linux system administration.",
    category: "Linux & infrastructure",
    readTime: "12 min read",
    subtitle: "Turning an unused laptop into a remotely accessible personal server.",
    link: "/blogs/arch-linux-home-server",
  },
];

export const skills = [
  "React",
  "JavaScript",
  "HTML",
  "CSS",
  "Python",
  "Flask",
  "Linux",
  "Git",
  "VS Code",
  "Figma",
];
