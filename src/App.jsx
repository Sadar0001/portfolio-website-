import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Code2, Mail, Terminal, Server, GraduationCap, Trophy, User, ExternalLink, ArrowUp, CheckCircle2 } from 'lucide-react';

import ProfileImg from './assets/profile.png'; // Ensure this path is correct for your setup

const PORTFOLIO_DATA = {
    personal: {
        photoUrl: ProfileImg,
        resumeUrl: "#",
        email: "sadarhussain0001@gmail.com"
    },
    socials: {
        linkedin: "https://linkedin.com/in/sadarhussain0001",
        github: "https://github.com/sadarhussain0001",
        leetcode: "#"
    },
    projects: [
        {
            title: "NexusBank",
            tagline: "Multi-Tier Enterprise Banking Platform",
            tech: ["Java Spring Boot", "React", "GCP", "Docker", "MySQL"],
            features: [
                "Architected a highly concurrent transfer engine using JPA Pessimistic Locking.",
                "Built 5 distinct role-based dashboards with React.",
                "Deployed to Google Cloud Run with a scale-to-zero serverless architecture."
            ],
            liveUrl: "https://banking-frontend-new.vercel.app",
            githubUrl: "https://lnkd.in/gyS7_KDu"
        },
        {
            title: "The Expert Dietitian",
            tagline: "Cloud-Native Microservices Architecture",
            tech: ["FastAPI", "React", "GCP", "LangChain", "TiDB Cloud"],
            features: [
                "Developed scalable microservices specifically for a practicing Dietitian.",
                "Uses GPT-4o AI microservice to parse meal photos into structured data.",
                "Strictly authenticated via Clerk and securely deployed on container environment."
            ],
            liveUrl: "https://www.theexpertdietitian.online",
            githubUrl: "https://lnkd.in/gGyKjF6J"
        }
    ],
    technicalArsenal: [
        {
            title: "Frontend Development",
            skills: ["React.js & Next.js", "Tailwind CSS & shadcn/ui", "Redux State Management", "Responsive UI/UX Architecture"]
        },
        {
            title: "Backend Engineering",
            skills: ["Java Spring Boot", "Node.js & Express", "Python FastAPI", "RESTful APIs & Microservices"]
        },
        {
            title: "Cloud & DevOps",
            skills: ["Docker & Kubernetes", "AWS (EC2, S3, RDS)", "GCP (Cloud Run)", "CI/CD & GitHub Actions"]
        },
        {
            title: "Databases & Caching",
            skills: ["MySQL & PostgreSQL", "MongoDB (NoSQL)", "Redis & TiDB Cloud", "Database Normalization"]
        },
        {
            title: "Core Computer Science",
            skills: ["Data Structures & Algorithms", "System Design & Architecture", "Object-Oriented Programming", "Concurrency & Multithreading"]
        },
        {
            title: "Tools & Integrations",
            skills: ["Git & GitHub Version Control", "LangChain (AI Agents)", "Clerk Authentication", "Postman & Linux OS"]
        }
    ]
};

// ==========================================
// ✨ ANIMATION VARIANTS
// ==========================================
const smoothEase = [0.16, 1, 0.3, 1];

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: smoothEase } }
};

const fadeLeft = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: smoothEase, delay: 0.2 } }
};

const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function Portfolio() {
    const [isThemeInverted, setIsThemeInverted] = useState(false);

    // Dynamic Theme Dictionary
    const theme = {
        bg: isThemeInverted ? "bg-[#ff6b00]" : "bg-[#070707]",
        textBase: isThemeInverted ? "text-[#111]" : "text-neutral-300",
        textHeading: isThemeInverted ? "text-black" : "text-white",
        textAccent: isThemeInverted ? "text-black" : "text-[#ff6b00]",
        cardBg: isThemeInverted ? "bg-[#0a0a0a] border-black shadow-[0_30px_60px_rgba(0,0,0,0.6)]" : "bg-[#0f0f0f] border-neutral-800",
        cardText: isThemeInverted ? "text-neutral-400" : "text-neutral-400",
        buttonPrimary: isThemeInverted ? "bg-black text-[#ff6b00] hover:bg-neutral-900 shadow-2xl" : "bg-[#ff6b00] text-black",
        buttonSecondary: isThemeInverted ? "border-black text-black hover:bg-black hover:text-[#ff6b00]" : "border-neutral-800 text-neutral-300 hover:border-[#ff6b00] hover:text-white"
    };

    return (
        <div className={`min-h-screen font-sans pb-0 overflow-hidden transition-colors duration-1000 ease-in-out relative ${theme.bg} ${theme.textBase} ${isThemeInverted ? 'selection:bg-black selection:text-[#ff6b00]' : 'selection:bg-[#ff6b00] selection:text-white'}`}>

            {/* --- 🌌 LIVING BACKGROUND ORBS --- */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <motion.div
                    animate={{
                        x: [0, 100, -50, 0],
                        y: [0, 50, -100, 0],
                        scale: [1, 1.2, 0.9, 1],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className={`absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[150px] opacity-10 transition-colors duration-1000 ${isThemeInverted ? 'bg-black' : 'bg-[#ff6b00]'}`}
                />
                <motion.div
                    animate={{
                        x: [0, -100, 50, 0],
                        y: [0, -50, 100, 0],
                        scale: [1, 1.3, 0.8, 1],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 2 }}
                    className={`absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] opacity-10 transition-colors duration-1000 ${isThemeInverted ? 'bg-black' : 'bg-[#ff6b00]'}`}
                />
            </div>

            {/* --- Navigation Bar --- */}
            <nav className="max-w-6xl mx-auto px-6 py-8 flex justify-between items-center relative z-20">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: smoothEase }}
                            className={`font-black text-2xl tracking-widest uppercase transition-colors duration-700 ${theme.textAccent}`}>
                    SADAR.
                </motion.div>
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
                            className={`hidden md:flex gap-10 text-sm font-bold tracking-wide uppercase transition-colors duration-700 ${isThemeInverted ? 'text-black' : 'text-neutral-500'}`}>
                    <a href="#home" className={`transition-colors ${isThemeInverted ? 'hover:text-white' : 'text-[#ff6b00]'}`}>Home</a>
                    <a href="#about" className={`transition-colors ${isThemeInverted ? 'hover:text-white' : 'hover:text-white'}`}>About</a>
                    <a href="#portfolio" className={`transition-colors ${isThemeInverted ? 'hover:text-white' : 'hover:text-white'}`}>Portfolio</a>
                </motion.div>
                <motion.a initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                          className={`px-7 py-2.5 rounded-sm font-bold uppercase tracking-wide transition-colors duration-500 ${theme.buttonPrimary} ${!isThemeInverted && 'hover:bg-[#ff8533]'}`}>
                    Hire Me
                </motion.a>
            </nav>

            {/* MAIN CONTAINER */}
            <div className="max-w-6xl mx-auto px-6 space-y-40 relative z-10">

                {/* --- 1. Hero Section --- */}
                <motion.section id="home" initial="hidden" animate="visible" variants={stagger} className="grid md:grid-cols-2 gap-12 items-center mt-16 md:mt-24">

                    <div className="space-y-10">
                        <motion.div variants={fadeUp} className="space-y-3">
                            <p className="font-bold tracking-widest uppercase text-sm opacity-80">Hi, I am</p>
                            <h1 className={`text-4xl md:text-5xl font-bold tracking-tight transition-colors duration-700 ${theme.textHeading}`}>Sadar Hussain</h1>
                            <h2 className={`text-5xl md:text-7xl font-black leading-[1.1] tracking-tighter transition-colors duration-700 ${theme.textAccent}`}>
                                Full-Stack<br />Engineer
                            </h2>
                        </motion.div>

                        {/* Interactive Social Icons */}
                        <motion.div variants={fadeUp} className="flex gap-5">
                            {[
                                { icon: Linkedin, link: PORTFOLIO_DATA.socials.linkedin },
                                { icon: Github, link: PORTFOLIO_DATA.socials.github },
                                { icon: Code2, link: PORTFOLIO_DATA.socials.leetcode },
                                { icon: Mail, link: `mailto:${PORTFOLIO_DATA.personal.email}` }
                            ].map((social, idx) => (
                                social.link && (
                                    <motion.a
                                        key={idx}
                                        href={social.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        whileTap={{ scale: 0.9 }}
                                        className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-colors duration-500 ${isThemeInverted ? 'border-black text-black hover:bg-black hover:text-[#ff6b00]' : 'border-neutral-800 text-neutral-400 hover:bg-[#ff6b00] hover:text-black hover:border-[#ff6b00]'}`}>
                                        <social.icon size={20} strokeWidth={2.5} />
                                    </motion.a>
                                )
                            ))}
                        </motion.div>

                        <motion.div variants={fadeUp} className="flex flex-wrap gap-5 pt-2">
                            <motion.a
                                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                                className={`px-9 py-4 rounded-sm font-bold uppercase tracking-wider transition-colors duration-500 shadow-lg ${theme.buttonPrimary} ${!isThemeInverted && 'hover:bg-[#ff8533]'}`}>
                                Hire Me
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                                href={PORTFOLIO_DATA.personal.resumeUrl} target="_blank" rel="noreferrer"
                                className={`border-2 px-9 py-4 rounded-sm font-bold uppercase tracking-wider transition-colors duration-500 ${theme.buttonSecondary}`}>
                                Download CV
                            </motion.a>
                        </motion.div>

                        <motion.div variants={fadeUp} className={`rounded-lg p-8 flex flex-wrap gap-10 md:gap-16 w-fit mt-12 transition-all duration-700 relative overflow-hidden group ${theme.cardBg}`}>
                            {/* Subtle hover sweep effect inside the stats card */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                            <div className="relative z-10">
                                <h3 className={`text-3xl font-black mb-1 transition-colors duration-700 ${isThemeInverted ? 'text-white' : 'text-[#ff6b00]'}`}>1000+</h3>
                                <p className={`text-xs font-bold uppercase tracking-wider ${theme.cardText}`}>DSA Problems</p>
                            </div>
                            <div className={`relative z-10 w-px hidden md:block transition-colors duration-700 ${isThemeInverted ? 'bg-neutral-800' : 'bg-neutral-800'}`}></div>
                            <div className="relative z-10">
                                <h3 className={`text-3xl font-black mb-1 transition-colors duration-700 ${isThemeInverted ? 'text-white' : 'text-[#ff6b00]'}`}>5+</h3>
                                <p className={`text-xs font-bold uppercase tracking-wider ${theme.cardText}`}>Enterprise Systems</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Highly Interactive Portrait */}
                    <motion.div variants={fadeLeft} className="relative flex justify-center items-center h-full min-h-[450px]">
                        <motion.div
                            onMouseEnter={() => setIsThemeInverted(true)}
                            onMouseLeave={() => setIsThemeInverted(false)}
                            animate={{
                                boxShadow: isThemeInverted
                                    ? ["0px 0px 50px rgba(0,0,0,0.5)", "0px 0px 150px rgba(0,0,0,0.9)", "0px 0px 50px rgba(0,0,0,0.5)"]
                                    : ["0px 0px 30px rgba(255,107,0,0.2)", "0px 0px 90px rgba(255,107,0,0.6)", "0px 0px 30px rgba(255,107,0,0.2)"]
                            }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                            className={`w-[350px] h-[350px] md:w-[480px] md:h-[480px] rounded-full flex items-center justify-center border-4 overflow-hidden relative cursor-pointer transition-all duration-1000 z-30 ${isThemeInverted ? 'border-black bg-[#050505] scale-105' : 'border-[#ff6b00]/30 bg-[#0f0f0f] scale-100'}`}
                        >
                            {PORTFOLIO_DATA.personal.photoUrl ? (
                                <img
                                    src={PORTFOLIO_DATA.personal.photoUrl}
                                    alt="Sadar Hussain"
                                    className={`w-full h-full object-cover transition-all duration-1000 ${isThemeInverted ? 'grayscale-0 scale-100' : 'grayscale scale-105'}`}
                                />
                            ) : (
                                <User size={140} strokeWidth={1} className={`transition-colors duration-1000 ${isThemeInverted ? 'text-[#ff6b00]' : 'text-neutral-800'}`} />
                            )}
                            <div className="absolute inset-0 rounded-full border border-white/5 pointer-events-none"></div>
                        </motion.div>
                    </motion.div>
                </motion.section>

                {/* --- 2. About Me Section --- */}
                <motion.section id="about" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        className={`rounded-lg p-10 md:p-16 relative overflow-hidden transition-colors duration-700 group ${theme.cardBg}`}>
                        <div className={`absolute left-0 top-0 w-1 h-full opacity-50 transition-colors duration-700 ${isThemeInverted ? 'bg-gradient-to-b from-black to-transparent' : 'bg-gradient-to-b from-[#ff6b00] to-transparent'}`}></div>

                        <h2 className={`text-3xl md:text-4xl font-black mb-8 tracking-tight transition-colors duration-700 ${isThemeInverted ? 'text-white' : 'text-white'}`}>About Me.</h2>
                        <p className={`leading-relaxed text-lg md:text-xl font-medium max-w-4xl transition-colors duration-700 relative z-10 ${theme.cardText}`}>
                            I am a Computer Science and Engineering student at Lovely Professional University, specializing in building highly scalable, enterprise-grade applications. My expertise lies in bridging the gap between highly optimized React frontends and robust, concurrent Java Spring Boot backends. <br/><br/>
                            As a passionate technology enthusiast, I spend my time exploring distributed systems, reading engineering blogs, and continuously refining my understanding of cloud-native architectures. Whether I'm engineering a scale-to-zero serverless deployment or implementing pessimistic locking for secure transactions, I thrive on solving complex system design challenges and delivering high-performance solutions.
                        </p>
                    </motion.div>
                </motion.section>

                {/* --- 3. Technical Arsenal --- */}
                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="space-y-12">
                    <div className="flex items-center gap-4">
                        <Terminal size={32} className={`transition-colors duration-700 ${isThemeInverted ? 'text-black' : 'text-[#ff6b00]'}`} />
                        <h2 className={`text-3xl md:text-4xl font-black tracking-tight transition-colors duration-700 ${theme.textHeading}`}>Technical Arsenal.</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {PORTFOLIO_DATA.technicalArsenal.map((category, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeUp}
                                whileHover={{ y: -8, scale: 1.02 }}
                                className={`rounded-lg p-8 transition-colors duration-500 relative overflow-hidden group ${theme.cardBg}`}>
                                {/* Hover Glow Effect */}
                                <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none ${isThemeInverted ? 'bg-white' : 'bg-[#ff6b00]'}`}></div>

                                <h3 className={`font-black mb-6 uppercase text-sm tracking-widest relative z-10 transition-colors duration-700 ${isThemeInverted ? 'text-white' : 'text-[#ff6b00]'}`}>{category.title}</h3>
                                <ul className="space-y-3 relative z-10">
                                    {category.skills.map((skill, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <CheckCircle2 size={16} className={`mt-1 flex-shrink-0 transition-colors duration-700 ${isThemeInverted ? 'text-neutral-500' : 'text-neutral-600'}`} />
                                            <span className={`font-medium transition-colors duration-700 ${isThemeInverted ? 'text-neutral-300' : 'text-neutral-300'}`}>{skill}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* --- 4. Featured Projects --- */}
                <motion.section id="portfolio" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="space-y-12">
                    <div className="flex items-center gap-4">
                        <Server size={32} className={`transition-colors duration-700 ${isThemeInverted ? 'text-black' : 'text-[#ff6b00]'}`} />
                        <h2 className={`text-3xl md:text-4xl font-black tracking-tight transition-colors duration-700 ${theme.textHeading}`}>Featured Projects.</h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        {PORTFOLIO_DATA.projects.map((project, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeUp}
                                whileHover={{ y: -8 }}
                                className={`rounded-lg p-10 flex flex-col h-full transition-colors duration-500 relative overflow-hidden group ${theme.cardBg}`}>

                                {/* Dynamic Border on Hover */}
                                <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-700 ease-out ${isThemeInverted ? 'bg-white' : 'bg-[#ff6b00]'}`}></div>

                                <div className="flex-grow relative z-10">
                                    <h3 className={`text-3xl font-black mb-2 transition-colors duration-700 ${isThemeInverted ? 'text-white' : 'text-white'}`}>{project.title}</h3>
                                    <p className={`text-base font-medium mb-8 transition-colors duration-700 ${theme.cardText}`}>{project.tagline}</p>

                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {project.tech.map(tech => (
                                            <span key={tech} className={`px-3 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider border transition-colors duration-700 ${isThemeInverted ? 'bg-[#1a1a1a] border-neutral-800 text-white' : 'bg-[#1a1a1a] border-neutral-800 text-neutral-300'}`}>{tech}</span>
                                        ))}
                                    </div>

                                    <ul className={`space-y-4 text-sm font-medium mb-10 transition-colors duration-700 ${theme.cardText}`}>
                                        {project.features.map((feature, i) => (
                                            <li key={i} className="flex gap-3 leading-relaxed">
                                                <span className={`font-bold mt-0.5 transition-colors duration-700 ${isThemeInverted ? 'text-[#ff6b00]' : 'text-[#ff6b00]'}`}>▹</span> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className={`flex flex-wrap gap-4 mt-auto pt-6 border-t relative z-10 transition-colors duration-700 ${isThemeInverted ? 'border-neutral-900' : 'border-neutral-800'}`}>
                                    {project.liveUrl && (
                                        <motion.a
                                           whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                                           href={project.liveUrl} target="_blank" rel="noreferrer"
                                           className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm transition-colors duration-500 ${isThemeInverted ? 'bg-[#ff6b00] text-black hover:bg-white' : 'bg-[#ff6b00] text-black hover:bg-[#ff8533]'}`}>
                                            <ExternalLink size={16} /> Live Demo
                                        </motion.a>
                                    )}
                                    {project.githubUrl && (
                                        <motion.a
                                           whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                                           href={project.githubUrl} target="_blank" rel="noreferrer"
                                           className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm border transition-colors duration-500 ${isThemeInverted ? 'border-neutral-700 text-neutral-400 hover:text-white hover:border-white' : 'border-neutral-700 text-neutral-300 hover:text-white hover:border-white'}`}>
                                            <Github size={16} /> Source Code
                                        </motion.a>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* --- 5. Education & Achievements --- */}
                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className={`grid lg:grid-cols-[1fr_1.5fr] gap-12 pt-10 border-t transition-colors duration-700 ${isThemeInverted ? 'border-black/20' : 'border-neutral-900'}`}>

                    <motion.div variants={fadeUp} className="space-y-8">
                        <div className="flex items-center gap-4">
                            <GraduationCap size={28} className={`transition-colors duration-700 ${isThemeInverted ? 'text-black' : 'text-[#ff6b00]'}`} />
                            <h2 className={`text-2xl font-black tracking-tight transition-colors duration-700 ${theme.textHeading}`}>Education.</h2>
                        </div>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className={`rounded-lg p-8 transition-colors duration-700 ${theme.cardBg}`}>
                            <h3 className={`text-xl font-bold mb-1 transition-colors duration-700 ${isThemeInverted ? 'text-white' : 'text-white'}`}>B.Tech in Computer Science</h3>
                            <p className={`font-medium text-sm mb-6 uppercase tracking-wider transition-colors duration-700 ${theme.cardText}`}>Lovely Professional University</p>
                            <div className="flex flex-col gap-3">
                                <div className={`inline-flex items-center gap-4 px-4 py-2 rounded-sm border transition-colors duration-700 ${isThemeInverted ? 'bg-[#1a1a1a] border-neutral-800' : 'bg-[#1a1a1a] border-neutral-800'}`}>
                                    <span className={`font-black transition-colors duration-700 ${isThemeInverted ? 'text-[#ff6b00]' : 'text-[#ff6b00]'}`}>CGPA: 8.0+</span>
                                    <span className={`w-px h-4 transition-colors duration-700 ${isThemeInverted ? 'bg-neutral-700' : 'bg-neutral-700'}`}></span>
                                    <span className={`font-medium text-sm transition-colors duration-700 ${isThemeInverted ? 'text-white' : 'text-neutral-300'}`}>Class of 2027</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    <motion.div variants={fadeUp} className="space-y-8">
                        <div className="flex items-center gap-4">
                            <Trophy size={28} className={`transition-colors duration-700 ${isThemeInverted ? 'text-black' : 'text-[#ff6b00]'}`} />
                            <h2 className={`text-2xl font-black tracking-tight transition-colors duration-700 ${theme.textHeading}`}>Achievements & Impact.</h2>
                        </div>
                        <ul className="space-y-4">
                            {[
                                { title: "1000+ DSA Problems Solved", desc: "Demonstrated strong grasp of complex logic and consistency across coding platforms like LeetCode and GFG. (Nov '25)" },
                                { title: "Elite CP Batch Selection", desc: "Secured a position representing the top coders of the college for Competitive Programming at LPU." },
                                { title: "2nd Position, Code Off Duty Web-a-thon", desc: "Engineered a high-performance web solution under tight deadlines against top competitors." },
                                { title: "Amazon India Internship Shortlist", desc: "Successfully cleared the initial online assessment phases for an SDE role." },
                                { title: "Specialized Training & Certifications", desc: "Completed comprehensive certifications in Agentic AI Apps and advanced system design (Programming Pathshala)." }
                            ].map((achievement, idx) => (
                                <motion.li
                                    key={idx}
                                    whileHover={{ x: 8 }}
                                    className={`rounded-lg p-6 flex gap-6 items-start transition-colors duration-500 cursor-default ${theme.cardBg}`}>
                                    <div className={`mt-1.5 w-2.5 h-2.5 rounded-full shadow-[0_0_10px_rgba(255,107,0,0.6)] flex-shrink-0 transition-colors duration-700 ${isThemeInverted ? 'bg-[#ff6b00]' : 'bg-[#ff6b00]'}`}></div>
                                    <div>
                                        <h4 className={`font-bold text-lg mb-1 transition-colors duration-700 ${isThemeInverted ? 'text-white' : 'text-neutral-200'}`}>{achievement.title}</h4>
                                        <p className={`font-medium text-sm leading-relaxed transition-colors duration-700 ${theme.cardText}`}>{achievement.desc}</p>
                                    </div>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </motion.section>

            </div>

            {/* --- 6. Footer --- */}
            <footer className={`relative mt-32 border-t pt-24 pb-10 overflow-hidden z-10 transition-colors duration-1000 ${isThemeInverted ? 'border-black/20 bg-black/10' : 'border-neutral-900 bg-[#070707]'}`}>
                <div className="max-w-6xl mx-auto px-6 relative z-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={stagger}
                        className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20"
                    >
                        <motion.div variants={fadeUp} className="max-w-2xl space-y-6">
                            <h2 className={`text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] transition-colors duration-700 ${theme.textHeading}`}>
                                Let's build something <br />
                                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${isThemeInverted ? 'from-black to-neutral-800' : 'from-[#ff6b00] to-[#ffaa00]'}`}>
                                    extraordinary.
                                </span>
                            </h2>
                            <p className={`text-lg font-medium max-w-md leading-relaxed transition-colors duration-700 ${isThemeInverted ? 'text-black' : 'text-neutral-400'}`}>
                                Currently open for new opportunities. Whether you have a complex system design challenge or just want to connect, I'm ready for it.
                            </p>
                        </motion.div>

                        <motion.a
                            variants={fadeUp}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                            className={`group relative inline-flex items-center justify-center px-10 py-5 font-bold rounded-sm overflow-hidden transition-all duration-300 ${theme.buttonPrimary}`}
                        >
                            <span className={`absolute w-0 h-0 transition-all duration-500 ease-out rounded-full group-hover:w-72 group-hover:h-56 opacity-20 ${isThemeInverted ? 'bg-white' : 'bg-white'}`}></span>
                            <span className="relative uppercase tracking-widest text-lg">Say Hello</span>
                        </motion.a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: smoothEase }}
                        viewport={{ once: true }}
                        className={`flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t transition-colors duration-700 ${isThemeInverted ? 'border-black/20' : 'border-neutral-900/50'}`}
                    >
                        <div className={`font-black text-2xl tracking-widest uppercase transition-colors duration-700 ${theme.textAccent}`}>
                            SADAR.
                        </div>

                        <p className={`text-sm font-medium tracking-wide transition-colors duration-700 ${isThemeInverted ? 'text-black/70' : 'text-neutral-600'}`}>
                            © {new Date().getFullYear()} Sadar Hussain. All rights reserved.
                        </p>

                        <motion.button
                            whileHover={{ y: -5 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors duration-300 group ${isThemeInverted ? 'border-black text-black hover:bg-black hover:text-[#ff6b00]' : 'border-neutral-800 text-neutral-400 hover:border-[#ff6b00] hover:text-[#ff6b00] hover:bg-[#ff6b00]/10'}`}
                            aria-label="Back to top"
                        >
                            <ArrowUp size={20} strokeWidth={2.5} className="group-hover:animate-bounce" />
                        </motion.button>
                    </motion.div>
                </div>
            </footer>
        </div>
    );
}