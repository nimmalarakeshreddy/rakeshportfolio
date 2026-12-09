import React, { useEffect, useRef, useState } from 'react';
import {
  Github, Linkedin, Mail, ExternalLink, Menu, X, Code, Terminal,
  Database, Cloud, Briefcase, GraduationCap, ArrowRight, MapPin,
  LayoutDashboard, UtensilsCrossed, Globe
} from 'lucide-react';
import Form from './form';
import Reveal from './components/Reveal';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const EMAIL = 'rakeshnreddy5@gmail.com';
const GITHUB_URL = 'https://github.com/nimmalarakeshreddy';
const LINKEDIN_URL = 'https://www.linkedin.com/in/rakeshn7/';

function SectionHeading({ eyebrow, title }) {
  return (
    <Reveal>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] bg-gradient-to-r from-blue-400 to-green-500 bg-clip-text text-transparent">
        {eyebrow}
      </p>
      <h2 className="text-3xl lg:text-4xl font-bold mt-2 mb-12">{title}</h2>
    </Reveal>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  // Hero avatar: the PNG and MP3 ship as base64 text files in public/ (the
  // deploy route is text-only), so decode them into object URLs at runtime.
  const [avatarSrc, setAvatarSrc] = useState(null);
  const [waveKey, setWaveKey] = useState(0);
  const avatarAudioRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const decodeB64 = (b64, type) => {
      const bin = atob(b64.replace(/\s/g, ''));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes], { type }));
    };
    fetch(`${import.meta.env.BASE_URL}avatar.png.b64`)
      .then((r) => r.text())
      .then((b64) => {
        if (!cancelled) setAvatarSrc(decodeB64(b64, 'image/png'));
      })
      .catch(() => {});
    fetch(`${import.meta.env.BASE_URL}avatar-hello.mp3.b64`)
      .then((r) => r.text())
      .then((b64) => {
        if (!cancelled) avatarAudioRef.current = new Audio(decodeB64(b64, 'audio/mpeg'));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const playAvatarIntro = () => {
    setWaveKey((k) => k + 1);
    const audio = avatarAudioRef.current;
    if (audio) {
      audio.currentTime = 0;
      const p = audio.play();
      if (p && p.catch) p.catch(() => {});
    }
  };

  // Scroll-spy: highlight the nav link for the section in view.
  useEffect(() => {
    const sections = NAV_LINKS
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navLinkClass = (id) =>
    `relative px-1 py-2 text-sm font-medium transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-blue-400 after:to-green-500 after:transition-all after:duration-300 ${
      activeSection === id
        ? 'text-white after:w-full'
        : 'text-zinc-400 hover:text-white after:w-0 hover:after:w-full'
    }`;

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Sticky Top Navigation */}
      <header className="fixed top-0 inset-x-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#about" className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              alt="Rakesh Reddy Nimmala"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-white/20 shadow-lg shadow-blue-500/20"
            />
            <span className="leading-tight hidden sm:block">
              <span className="block font-semibold">Rakesh Reddy Nimmala</span>
              <span className="block text-xs text-zinc-400">Front End Developer</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} className={navLinkClass(link.id)}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="text-zinc-400 hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="text-zinc-400 hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${EMAIL}`} aria-label="Email"
              className="text-zinc-400 hover:text-white transition-colors hidden sm:block">
              <Mail size={20} />
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-white bg-zinc-800/80 p-2 rounded-lg"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden border-t border-white/5 bg-zinc-950/95 backdrop-blur-md">
            <div className="px-6 py-4 flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3 text-base font-medium border-b border-white/5 last:border-0 ${
                    activeSection === link.id ? 'text-white' : 'text-zinc-400'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="about" className="relative overflow-hidden scroll-mt-16">
          {/* Animated gradient background accents */}
          <div className="absolute inset-0 bg-grid" aria-hidden="true" />
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-600/25 blur-3xl animate-drift" aria-hidden="true" />
          <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-green-500/15 blur-3xl animate-drift-slow" aria-hidden="true" />
          <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl" aria-hidden="true" />

          <div className="relative max-w-6xl mx-auto px-6 lg:px-8 pt-36 pb-24 lg:pt-44 lg:pb-32">
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-10">
              <Reveal delay={150} className="order-1 lg:order-2">
                <div className="flex flex-col items-center">
                  <div className="avatar-float">
                    <div key={waveKey} className="avatar-wave">
                      <div
                        role="button"
                        tabIndex={0}
                        aria-label="Play Rakesh's spoken introduction"
                        title="Hear my intro"
                        className="w-[240px] sm:w-[280px] lg:w-[330px] aspect-[2/3] cursor-pointer"
                        onClick={playAvatarIntro}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            playAvatarIntro();
                          }
                        }}
                      >
                        {avatarSrc && (
                          <img
                            src={avatarSrc}
                            alt="3D avatar of Rakesh Reddy Nimmala, a friendly developer in a navy shirt waving hello"
                            className="w-full h-auto"
                            draggable="false"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="avatar-shadow" aria-hidden="true" />
                  <p className="mt-2.5 text-sm font-medium text-zinc-500">Tap the avatar to hear my intro</p>
                </div>
              </Reveal>

              <div className="order-2 lg:order-1">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-dot" />
                Open to Front End · React · Angular roles
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight mt-8">
                Rakesh Reddy Nimmala
              </h1>
              <p className="text-4xl lg:text-6xl font-bold mt-3 bg-gradient-to-r from-blue-400 via-cyan-300 to-green-500 bg-clip-text text-transparent">
                Front End Developer
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="flex flex-wrap items-center gap-2.5 mt-7">
                {['React 18', 'Angular', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'NgRx'].map((tech) => (
                  <span key={tech} className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-zinc-200">
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={300}>
              <p className="text-lg lg:text-xl text-zinc-400 max-w-2xl mt-7 leading-relaxed">
                Front End Developer with 5+ years of experience building enterprise web
                applications. Currently crafting React and Angular interfaces at Tata
                Consultancy Services for ExxonMobil. I turn designs into fast, accessible,
                and scalable user experiences in Agile teams.
              </p>
            </Reveal>

            <Reveal delay={400}>
              <div className="flex flex-wrap items-center gap-4 mt-10">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full text-white font-semibold shadow-lg shadow-blue-500/25 hover:opacity-90 hover:shadow-blue-500/40 transition-all"
                >
                  View Projects
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/15 bg-white/5 font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Get in Touch
                </a>
                <div className="flex items-center gap-3">
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"
                    className="w-11 h-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/10 transition-colors">
                    <Github size={20} />
                  </a>
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"
                    className="w-11 h-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/10 transition-colors">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20 lg:py-24 bg-zinc-900/40 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionHeading eyebrow="Career" title="Professional Experience" />
            <div className="relative border-l border-zinc-800 ml-3 space-y-10">
              {[
                {
                  title: "Front End Developer",
                  company: "Tata Consultancy Services",
                  client: "Client: ExxonMobil",
                  period: "Jul 2024 – Present",
                  location: "Midland, TX, USA · Hybrid",
                  description: [
                    "Contributing to the frontend development of an enterprise-grade platform using React 18, Angular, and TypeScript, building and maintaining scalable UI modules aligned with the team's design system.",
                    "Developing Angular-based modules using component architecture, reactive forms, RxJS observables, and NgRx for state management across complex multi-step workflows.",
                    "Building responsive and accessible interfaces using Tailwind CSS and Material UI, translating Figma wireframes into clean, browser-compatible screens following WCAG 2.1 guidelines.",
                    "Implemented reusable React and Angular components with strong TypeScript typing, reducing duplication across modules and improving team-wide code consistency.",
                    "Integrated frontend modules with RESTful APIs, handling async data flows using React Query and RxJS, and managing global state with Redux Toolkit and NgRx.",
                    "Applied performance optimization techniques including lazy loading, code splitting, and memoization to improve page load times and interaction responsiveness.",
                    "Wrote unit and component tests using Jest, React Testing Library, Jasmine, and Karma, contributing to improved test coverage across critical UI flows.",
                    "Actively participated in Agile sprint ceremonies including daily standups, sprint planning, and retrospectives within a cross-functional team."
                  ]
                },
                {
                  title: "Junior Frontend Developer",
                  company: "Multiplier Solutions",
                  period: "Jun 2021 – Jul 2022",
                  location: "Hyderabad, India",
                  description: [
                    "Built and maintained React.js-based web applications, developing reusable functional components using React Hooks (useState, useEffect, useContext) and managing state with Redux and Context API.",
                    "Developed responsive, cross-browser-compatible UI layouts using HTML5, CSS3, Flexbox, Grid, and Bootstrap, translating Figma designs into polished interfaces.",
                    "Integrated RESTful APIs using Axios to fetch and display dynamic data, implementing loading states, error handling, and data caching within React components.",
                    "Implemented client-side routing using React Router, setting up protected routes and dynamic navigation across multi-page React applications.",
                    "Built and optimized WordPress-based pages for client projects, customizing themes, managing plugins, and improving frontend performance through asset minification.",
                    "Gained working knowledge of Angular by building small feature modules, working with Angular components, templates, and basic RxJS observables.",
                    "Identified and resolved UI bugs reported during QA cycles, improving visual consistency and functional reliability across key pages.",
                    "Participated in sprint planning, daily standups, and retrospectives, building solid familiarity with Agile development practices."
                  ]
                },
                {
                  title: "Junior Web Developer",
                  company: "Multiplier Solutions",
                  period: "Jan 2020 – May 2021",
                  location: "Hyderabad, India",
                  description: [
                    "Converted PSD and Figma design mockups into clean, semantic, and pixel-perfect HTML5/CSS3 web pages, ensuring full cross-browser compatibility across Chrome, Firefox, Safari, and Edge.",
                    "Developed and customized WordPress websites for small and medium-sized businesses, including theme setup, plugin integration, and page builder configuration using Elementor.",
                    "Built and maintained WooCommerce-based e-commerce pages, configuring product listings, payment gateways, and checkout flows as per client requirements.",
                    "Created custom WordPress child themes by modifying PHP templates, custom CSS overrides, and template hierarchy adjustments to match client branding guidelines.",
                    "Wrote basic PHP scripts to extend WordPress functionality including custom post types, shortcodes, and form handling logic.",
                    "Implemented responsive layouts using Bootstrap and CSS Flexbox, ensuring websites rendered correctly across desktops, tablets, and mobile devices.",
                    "Applied basic SEO practices including meta tags, structured headings, alt text, and sitemap configuration to improve search visibility.",
                    "Maintained and updated existing client websites with content changes, plugin upgrades, and bug fixes, ensuring uptime and visual consistency."
                  ]
                }
              ].map((job, index) => (
                <Reveal key={index} delay={index * 80}>
                  <article className="relative pl-10 lg:pl-12">
                    <span className="absolute -left-[13px] top-6 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center ring-4 ring-zinc-950">
                      <Briefcase size={12} className="text-white" />
                    </span>
                    <div className="bg-zinc-900 border border-white/5 rounded-2xl p-6 lg:p-8 hover:border-blue-500/30 transition-colors">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-semibold">{job.title}</h3>
                          <p className="bg-gradient-to-r from-blue-400 to-green-500 bg-clip-text text-transparent font-medium mt-0.5">
                            {job.company}
                          </p>
                          {job.client && <p className="text-sm text-zinc-400">{job.client}</p>}
                        </div>
                        <div className="text-left sm:text-right">
                          <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-medium">
                            {job.period}
                          </span>
                          <p className="flex items-center gap-1 text-sm text-zinc-500 mt-2 sm:justify-end">
                            <MapPin size={13} />
                            {job.location}
                          </p>
                        </div>
                      </div>
                      <ul className="mt-5 space-y-2.5">
                        {job.description.map((point, pointIndex) => (
                          <li key={pointIndex} className="flex gap-2.5 text-zinc-400 leading-relaxed">
                            <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-gradient-to-br from-blue-400 to-green-500 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 lg:py-24 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionHeading eyebrow="Portfolio" title="Projects" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <LayoutDashboard size={22} />,
                  title: "Job Hunt Dashboard",
                  description: "A job-application tracker with per-user accounts and live job feeds. Track every application, the resume sent with it, and follow-ups in one place.",
                  tags: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Firebase"],
                  links: [
                    { label: "Live Demo", href: "https://nimmalarakeshreddy.github.io/job-hunt-dashboard/", icon: <ExternalLink size={14} /> },
                    { label: "GitHub", href: "https://github.com/nimmalarakeshreddy/job-hunt-dashboard", icon: <Github size={14} /> }
                  ]
                },
                {
                  icon: <UtensilsCrossed size={22} />,
                  title: "Dining Table Reservation System",
                  description: "A web-based system that enables customers to view available tables, make reservations, and receive notifications, while helping restaurant staff manage bookings and optimize seating.",
                  tags: ["Java", "JavaScript"],
                  links: [
                    { label: "GitHub", href: "https://github.com/nimmalarakeshreddy/DiningTableReservation", icon: <Github size={14} /> }
                  ]
                },
                {
                  icon: <Globe size={22} />,
                  title: "Vision Prime Services",
                  description: "A freelancing project. Custom WordPress website designed to meet the client's specific needs, featuring a responsive layout, user-friendly navigation, and essential functionalities, ensuring a seamless online experience.",
                  tags: ["WordPress", "HTML/CSS", "PHP"],
                  links: [
                    { label: "Visit Site", href: "https://visionprimeservices.com/", icon: <ExternalLink size={14} /> }
                  ]
                }
              ].map((project, index) => (
                <Reveal key={index} delay={index * 100} className="h-full">
                  <article className="group h-full flex flex-col bg-zinc-900 border border-white/5 rounded-2xl p-6 hover:border-blue-500/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-green-500/20 border border-white/10 flex items-center justify-center text-blue-300 mb-5">
                      {project.icon}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-5">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-zinc-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-wrap gap-4 pt-4 border-t border-white/5">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-green-400 hover:text-green-300 transition-colors"
                        >
                          {link.icon}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 lg:py-24 bg-zinc-900/40 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionHeading eyebrow="Expertise" title="Skills & Expertise" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: <Code size={26} />,
                  title: "Frontend",
                  skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Angular", "Next.js", "Redux Toolkit", "NgRx", "RxJS", "React Query", "Tailwind CSS", "Material UI", "Bootstrap", "WordPress", "Elementor", "WooCommerce", "WCAG 2.1 Accessibility"]
                },
                {
                  icon: <Terminal size={26} />,
                  title: "Backend & APIs",
                  skills: ["Node.js (Express.js)", "RESTful APIs", "GraphQL", "PHP (basic)", "API Integration", "Axios"]
                },
                {
                  icon: <Database size={26} />,
                  title: "Database",
                  skills: ["MySQL", "MongoDB", "PostgreSQL"]
                },
                {
                  icon: <Cloud size={26} />,
                  title: "DevOps & Tools",
                  skills: ["AWS (EC2, S3, RDS)", "Docker", "CI/CD (GitHub Actions)", "Git", "GitHub", "Jest", "React Testing Library", "Jasmine", "Karma", "Cypress", "Figma", "Jira", "Storybook", "Agile (Scrum, Kanban)"]
                }
              ].map((category, index) => (
                <Reveal key={index} delay={index * 80} className="h-full">
                  <div className="h-full bg-zinc-900 border border-white/5 rounded-2xl p-6 lg:p-7 hover:border-blue-500/30 transition-colors">
                    <div className="flex items-center gap-3 mb-5">
                      <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-green-500/20 border border-white/10 flex items-center justify-center text-blue-300">
                        {category.icon}
                      </span>
                      <h3 className="text-lg font-semibold">{category.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span key={skill} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-zinc-300 hover:border-blue-400/40 hover:text-white transition-colors">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-20 lg:py-24 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionHeading eyebrow="Background" title="Education" />
            <div className="relative border-l border-zinc-800 ml-3">
              {[
                {
                  degree: "Master of Science in Computer Science",
                  university: "Western Illinois University",
                  period: "Aug 2022 – May 2024",
                  location: "Macomb, IL, USA",
                  GPA: "3.5"
                }
              ].map((education, index) => (
                <Reveal key={index}>
                  <article className="relative pl-10 lg:pl-12">
                    <span className="absolute -left-[13px] top-6 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center ring-4 ring-zinc-950">
                      <GraduationCap size={12} className="text-white" />
                    </span>
                    <div className="bg-zinc-900 border border-white/5 rounded-2xl p-6 lg:p-8 hover:border-blue-500/30 transition-colors">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-semibold">{education.degree}</h3>
                          <p className="bg-gradient-to-r from-blue-400 to-green-500 bg-clip-text text-transparent font-medium mt-0.5">
                            {education.university}
                          </p>
                        </div>
                        <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-medium">
                          {education.period}
                        </span>
                      </div>
                      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400 mt-3">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={13} />
                          {education.location}
                        </span>
                        <span className="text-zinc-600">•</span>
                        <span>GPA: {education.GPA}</span>
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 lg:py-24 bg-zinc-900/40 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] bg-gradient-to-r from-blue-400 to-green-500 bg-clip-text text-transparent">
                  Contact
                </p>
                <h2 className="text-3xl lg:text-4xl font-bold mt-2 mb-4">Let's Work Together</h2>
                <p className="text-zinc-400 mb-14">
                  I'm currently available for freelance work and full-time opportunities.
                  If you're interested in working together, let's connect!
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start max-w-5xl mx-auto">
              <Reveal>
                <div className="space-y-4">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center gap-4 bg-zinc-900 border border-white/5 rounded-2xl p-5 hover:border-blue-500/30 transition-colors group"
                  >
                    <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-green-500/20 border border-white/10 flex items-center justify-center text-blue-300 shrink-0">
                      <Mail size={20} />
                    </span>
                    <span>
                      <span className="block text-sm text-zinc-400">Email me at</span>
                      <span className="block font-medium group-hover:text-blue-300 transition-colors">{EMAIL}</span>
                    </span>
                  </a>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-zinc-900 border border-white/5 rounded-2xl p-5 hover:border-blue-500/30 transition-colors group"
                  >
                    <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-green-500/20 border border-white/10 flex items-center justify-center text-blue-300 shrink-0">
                      <Linkedin size={20} />
                    </span>
                    <span>
                      <span className="block text-sm text-zinc-400">Connect on LinkedIn</span>
                      <span className="block font-medium group-hover:text-blue-300 transition-colors">linkedin.com/in/rakeshn7</span>
                    </span>
                  </a>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-zinc-900 border border-white/5 rounded-2xl p-5 hover:border-blue-500/30 transition-colors group"
                  >
                    <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-green-500/20 border border-white/10 flex items-center justify-center text-blue-300 shrink-0">
                      <Github size={20} />
                    </span>
                    <span>
                      <span className="block text-sm text-zinc-400">Follow on GitHub</span>
                      <span className="block font-medium group-hover:text-blue-300 transition-colors">github.com/nimmalarakeshreddy</span>
                    </span>
                  </a>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="bg-zinc-900 border border-white/5 rounded-2xl p-6 lg:p-7">
                  <Form />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/5">
          <div className="max-w-6xl mx-auto px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="font-semibold">Rakesh Reddy Nimmala</p>
              <p className="text-sm text-zinc-500 mt-0.5">Front End Developer · React 18 · Angular · TypeScript</p>
            </div>
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <a key={link.id} href={`#${link.id}`} className="text-sm text-zinc-400 hover:text-white transition-colors">
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors">
                <Github size={17} />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors">
                <Linkedin size={17} />
              </a>
              <a href={`mailto:${EMAIL}`} aria-label="Email"
                className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors">
                <Mail size={17} />
              </a>
            </div>
          </div>
          <div className="border-t border-white/5 py-5 text-center text-sm text-zinc-500">
            © 2026 Rakesh Reddy Nimmala. All rights reserved.
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
