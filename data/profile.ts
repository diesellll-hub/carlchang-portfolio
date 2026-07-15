import {
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  Mail,
  Music2,
  Presentation,
  Users
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Music", href: "#music" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" }
];

export const profile = {
  name: "Jiahao (Carl) Chang",
  shortName: "JC",
  school: "University of Illinois at Urbana-Champaign, Gies College of Business",
  major: "Finance",
  gpa: "3.97/4.00",
  location: "Champaign, IL",
  email: "carlc3@illinois.edu",
  linkedin: "https://www.linkedin.com/in/carl-chang-772b34330",
  resumePath: "/resume/jiahao-chang-resume.pdf",
  headline: "Finance student shaping a lane between markets, strategy, and music.",
  intro:
    "I study Finance at UIUC Gies College of Business and I am building toward consulting work that connects analytical thinking with cultural awareness. Outside the classroom, I create music and lead 808 Illini Music Club as Founder and President.",
  availability:
    "Open to conversations around consulting, finance, market research, music strategy, and creative communities."
};

export const stats = [
  { value: "UIUC", label: "Gies College of Business" },
  { value: "Finance", label: "Academic focus" },
  { value: "808", label: "Founder and President" }
];

export const aboutKeywords = ["Finance", "Strategy", "Leadership", "Music", "Creativity"];

export const education = [
  {
    school: "University of Illinois at Urbana-Champaign, Gies College of Business",
    degree: "Bachelor of Finance",
    dates: "Graduation: May 2028",
    details: ["GPA: 3.97/4.00", "Finance, business statistics, strategy, and business simulation"]
  }
];

export const experiences = [
  {
    organization: "CITIC Securities",
    role: "Market Development Intern",
    dates: "Jul 2025 - Aug 2025",
    location: "Beijing, China",
    icon: BriefcaseBusiness,
    bullets: [
      "Evaluated public and private fund products against client risk profiles, investment goals, and wealth management needs.",
      "Supported client outreach in community settings, helping explain financial solutions and improve awareness of investment options.",
      "Built practical exposure to client needs analysis, fund product positioning, and financial communication."
    ]
  },
  {
    organization: "808 Illini Music Club",
    role: "Founder and President",
    dates: "May 2025 - Present",
    location: "Champaign, IL",
    icon: Users,
    bullets: [
      "Founded a 50+ member hip-hop organization with Songwriting, Media Promotion, and External Relations departments.",
      "Host weekly workshop events that give student artists a place to write, share, perform, and collaborate.",
      "Produced and released 15+ original songs across major streaming platforms with the club community."
    ]
  }
];

export const projects = [
  {
    title: "Morgan Stanley Sustainability Project",
    type: "Finance and ESG",
    role: "Group Member",
    description:
      "Partnered with Morgan Stanley through a BUS 101 consulting project to evaluate sustainability strategies and connect ESG thinking with business performance.",
    outcome: "Delivered recommendations focused on profitability, equity, and ESG performance.",
    skills: ["ESG Analysis", "Market Research", "Presentation"],
    href: "#",
    icon: Building2
  },
  {
    title: "Capsim Business Simulation, Team Erie",
    type: "Strategy and Finance",
    role: "Strategy and Finance Team Member",
    description:
      "Executed a differentiation-driven strategy using pricing, production planning, demand forecasting, and competitor analysis.",
    outcome: "Helped improve ROA from negative to 12.5% and ROS to about 10%.",
    skills: ["Strategy", "Financial Analysis", "Forecasting", "Excel"],
    href: "#",
    icon: Presentation
  }
];

export const music = {
  title: "808 Illini Music Club",
  role: "Founder and President",
  description:
    "808 Illini is a student hip-hop community built around songwriting, media promotion, external relations, recording, and live performance. The club has grown to 50+ members and released 15+ original songs across major streaming platforms.",
  links: [
    { label: "NetEase Cloud Music", href: "https://music.163.com/#/artist?id=52893848" },
    { label: "Social media placeholder", href: "#" }
  ],
  highlights: [
    { value: "Founder", label: "Community builder" },
    { value: "President", label: "Club leadership" },
    { value: "Music", label: "Creative direction" }
  ]
};

export const contactLinks = [
  { label: "Email", href: `mailto:${profile.email}`, value: profile.email, icon: Mail },
  { label: "LinkedIn", href: profile.linkedin, value: "carl-chang-772b34330", icon: GraduationCap },
  {
    label: "Music",
    href: "https://music.163.com/#/artist?id=52893848",
    value: "NetEase Cloud Music",
    icon: Music2
  }
];

export const imageAssets = {
  hero: {
    src: "/images/hero-coast-portrait.jpg",
    alt: "Jiahao Chang standing by a coastal overlook"
  },
  about: {
    src: "/images/about-portrait-modern.jpg",
    alt: "Studio portrait of Jiahao Chang in a black blazer and glasses"
  },
  music: {
    src: "/images/music-performance-portrait.jpg",
    alt: "Jiahao Chang performing with a microphone on stage"
  }
};

export const galleryImages = [
  {
    src: "/images/cover-img-7318.jpg",
    alt: "Street Business music cover artwork"
  },
  {
    src: "/images/cover-wechat2309.jpg",
    alt: "Purple Diesel themed music cover artwork"
  },
  {
    src: "/images/cover-c4c1.jpg",
    alt: "CNYN music cover artwork"
  },
  {
    src: "/images/cover-c2ac.jpg",
    alt: "YCKRAKM orange and purple music cover artwork"
  }
];

export const placeholders = [
  "Social media link is a placeholder because the resume and materials did not provide a public URL.",
  "Project 'View Project' buttons are placeholders because no public project reports or files were provided.",
  "HEIC files were present but not usable in the current image tooling, so the first version uses the readable JPG performance, headshot, and cover assets.",
  "Private phone number, Beijing residence, birth date, and other sensitive details were intentionally excluded."
];
