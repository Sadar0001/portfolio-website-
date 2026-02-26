import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Code2, Mail, Terminal, Server, GraduationCap, Trophy, User, ExternalLink } from 'lucide-react';

// ==========================================
// 🛠️ CONFIGURATION DATA (EDIT THIS SECTION)
// ==========================================
const PORTFOLIO_DATA = {
    personal: {
        // Add your image URL here (e.g., "/my-photo.jpg" or "https://...").
        // If left empty "", it will show the placeholder icon.
        photoUrl: "",
        resumeUrl: "#", // Add your Google Drive/PDF link here
        email: "sadarhussain0001@gmail.com"
    },
    socials: {
        linkedin: "https://linkedin.com/in/sadarhussain0001",
        github: "https://github.com/sadarhussain0001",
        leetcode: "#" // Add your LeetCode profile link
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
            // Add links here. If empty, the buttons won't appear.
            liveUrl: "https://lnkd.in/gd4RQhWE",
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
            // Add links here
            liveUrl: "https://lnkd.in/gb5Y2tNN",
            githubUrl: "https://lnkd.in/gGyKjF6J"
        }
    ]
};

// ==========================================
// ✨ ULTRA-SMOOTH ANIMATION VARIANTS
// ==========================================
const smoothEase = [0.16, 1, 0.3, 1]; // Custom buttery bezier curve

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
    return (
        <div className="min-h-screen bg-[#070707] text-neutral-300 font-sans selection:bg-[#ff6b00] selection:text-white pb-24 overflow-hidden">

            {/* --- Navigation Bar --- */}
            <nav className="max-w-6xl mx-auto px-6 py-8 flex justify-between items-center relative z-20">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: smoothEase }}
                            className="text-[#ff6b00] font-black text-2xl tracking-widest uppercase">
                    SADAR.
                </motion.div>
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
                            className="hidden md:flex gap-10 text-sm font-semibold tracking-wide text-neutral-500 uppercase">
                    <a href="#home" className="text-[#ff6b00] transition-colors">Home</a>
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                    <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
                </motion.div>
                <motion.a initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
                          href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                          className="bg-[#ff6b00] hover:bg-[#ff8533] text-black px-7 py-2.5 rounded-sm font-bold uppercase tracking-wide transition-all hover:shadow-[0_0_20px_rgba(255,107,0,0.4)] hover:-translate-y-0.5">
                    Hire Me
                </motion.a>
            </nav>

            <div className="max-w-6xl mx-auto px-6 space-y-40">

                {/* --- 1. Hero Section --- */}
                <motion.section id="home" initial="hidden" animate="visible" variants={stagger} className="grid md:grid-cols-2 gap-12 items-center mt-16 md:mt-24 relative">

                    {/* Background Subtle Glow */}
                    <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff6b00] rounded-full blur-[150px] opacity-5 pointer-events-none"></div>

                    {/* Left Column: Text & CTA */}
                    <div className="space-y-10 z-10 relative">
                        <motion.div variants={fadeUp} className="space-y-3">
                            <p className="text-neutral-500 font-medium tracking-widest uppercase text-sm">Hi, I am</p>
                            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Sadar Hussain</h1>
                            <h2 className="text-5xl md:text-7xl font-black text-[#ff6b00] leading-[1.1] tracking-tighter">
                                Full-Stack<br />Engineer
                            </h2>
                        </motion.div>

                        {/* Configurable Social Icons */}
                        <motion.div variants={fadeUp} className="flex gap-5">
                            {[
                                { icon: Linkedin, link: PORTFOLIO_DATA.socials.linkedin },
                                { icon: Github, link: PORTFOLIO_DATA.socials.github },
                                { icon: Code2, link: PORTFOLIO_DATA.socials.leetcode },
                                { icon: Mail, link: `mailto:${PORTFOLIO_DATA.personal.email}` }
                            ].map((social, idx) => (
                                social.link && (
                                    <a key={idx} href={social.link} target="_blank" rel="noreferrer"
                                       className="w-12 h-12 rounded-full border-2 border-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-[#ff6b00] hover:text-black hover:border-[#ff6b00] transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,107,0,0.3)] hover:-translate-y-1">
                                        <social.icon size={20} strokeWidth={2.5} />
                                    </a>
                                )
                            ))}
                        </motion.div>

                        <motion.div variants={fadeUp} className="flex flex-wrap gap-5 pt-2">
                            <a href={`mailto:${PORTFOLIO_DATA.personal.email}`} className="bg-[#ff6b00] text-black px-9 py-4 rounded-sm font-bold uppercase tracking-wider transition-all duration-300 hover:bg-[#ff8533] hover:shadow-[0_0_25px_rgba(255,107,0,0.4)] hover:-translate-y-1">
                                Hire Me
                            </a>
                            <a href={PORTFOLIO_DATA.personal.resumeUrl} target="_blank" rel="noreferrer" className="border-2 border-neutral-800 text-neutral-300 px-9 py-4 rounded-sm font-bold uppercase tracking-wider hover:border-[#ff6b00] hover:text-white transition-all duration-300 hover:shadow-[inset_0_0_20px_rgba(255,107,0,0.1)] hover:-translate-y-1">
                                Download CV
                            </a>
                        </motion.div>

                        {/* Stats Box */}
                        <motion.div variants={fadeUp} className="bg-[#0f0f0f] rounded-lg border border-neutral-800/50 p-8 flex flex-wrap gap-10 md:gap-16 w-fit mt-12 hover:border-[#ff6b00]/30 transition-colors duration-500">
                            <div>
                                <h3 className="text-[#ff6b00] text-3xl font-black mb-1">1000+</h3>
                                <p className="text-neutral-500 text-xs font-bold uppercase tracking-wider">DSA Problems</p>
                            </div>
                            <div className="w-px bg-neutral-800 hidden md:block"></div>
                            <div>
                                <h3 className="text-[#ff6b00] text-3xl font-black mb-1">2+</h3>
                                <p className="text-neutral-500 text-xs font-bold uppercase tracking-wider">Enterprise Systems</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Dynamic Portrait */}
                    <motion.div variants={fadeLeft} className="relative flex justify-center items-center h-full min-h-[450px]">
                        <div className="w-[350px] h-[350px] md:w-[480px] md:h-[480px] bg-[#0f0f0f] rounded-full flex items-center justify-center border-4 border-neutral-900 overflow-hidden relative shadow-[0_0_60px_rgba(255,107,0,0.05)] transition-all duration-700 hover:shadow-[0_0_80px_rgba(255,107,0,0.15)] hover:border-[#ff6b00]/20 group">

                            {/* Conditional Rendering based on PORTFOLIO_DATA */}
                            {PORTFOLIO_DATA.personal.photoUrl ? (
                                <img
                                    src={PORTFOLIO_DATA.personal.photoUrl}
                                    alt="Sadar Hussain"
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                                />
                            ) : (
                                <User size={140} strokeWidth={1} className="text-neutral-800 group-hover:text-neutral-700 transition-colors duration-500" />
                            )}

                            {/* Inner ring overlay */}
                            <div className="absolute inset-0 rounded-full border border-white/5"></div>
                        </div>
                    </motion.div>
                </motion.section>

                {/* --- 2. About Me Section --- */}
                <motion.section id="about" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
                    <div className="bg-[#0f0f0f] rounded-lg border border-neutral-800 p-10 md:p-16 hover:shadow-[0_10px_40px_rgba(255,107,0,0.03)] transition-all duration-500 hover:border-neutral-700 relative overflow-hidden group">
                        {/* Subtle orange line matching your image vibe */}
                        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-[#ff6b00] to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>

                        <h2 className="text-3xl md:text-4xl font-black text-white mb-8 tracking-tight">About Me.</h2>
                        <p className="text-neutral-400 leading-relaxed text-lg md:text-xl font-medium max-w-4xl">
                            I am a B.Tech CSE student at Lovely Professional University, specializing in building enterprise-grade, cloud-ready applications. My expertise lies in bridging the gap between highly optimized React frontends and robust, concurrent Java Spring Boot backends. <br/><br/>
                            Whether I'm engineering a scale-to-zero serverless deployment on GCP or implementing pessimistic locking for secure transactions, I thrive on solving complex system design challenges. Beyond coding, my discipline comes from training in <span className="text-white font-bold border-b border-[#ff6b00]">Muay Thai</span>, which keeps me focused, consistent, and ready to tackle steep learning curves.
                        </p>
                    </div>
                </motion.section>

                {/* --- 3. Technical Arsenal --- */}
                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="space-y-12">
                    <div className="flex items-center gap-4">
                        <Terminal size={32} className="text-[#ff6b00]" />
                        <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">Technical Arsenal.</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { title: "Languages", data: "Java, Python, JavaScript, SQL, C++, C" },
                            { title: "Frontend", data: "React.js, Next.js, Tailwind CSS, shadcn/ui" },
                            { title: "Backend & AI", data: "Spring Boot, Node.js, FastAPI, LangChain" },
                            { title: "Cloud & DevOps", data: "GCP (Cloud Run), AWS, Docker, Vercel" },
                            { title: "Databases", data: "MySQL (TiDB), MongoDB, Clerk Auth" },
                            { title: "Architecture", data: "Microservices, System Design, Concurrency" },
                        ].map((skill, idx) => (
                            <motion.div key={idx} variants={fadeUp}
                                        className="bg-[#0f0f0f] rounded-lg p-8 border border-neutral-800 transition-all duration-500 hover:-translate-y-2 hover:border-[#ff6b00] hover:shadow-[0_15px_30px_rgba(255,107,0,0.1)] group">
                                <h3 className="text-[#ff6b00] font-black mb-4 uppercase text-sm tracking-widest">{skill.title}</h3>
                                <p className="text-neutral-300 font-medium text-lg group-hover:text-white transition-colors">{skill.data}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* --- 4. Featured Projects (Dynamic Links) --- */}
                <motion.section id="portfolio" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="space-y-12">
                    <div className="flex items-center gap-4">
                        <Server size={32} className="text-[#ff6b00]" />
                        <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">Featured Projects.</h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        {PORTFOLIO_DATA.projects.map((project, idx) => (
                            <motion.div key={idx} variants={fadeUp}
                                        className="bg-[#0f0f0f] rounded-lg border border-neutral-800 p-10 transition-all duration-500 hover:-translate-y-2 hover:border-[#ff6b00] hover:shadow-[0_20px_40px_rgba(255,107,0,0.08)] flex flex-col h-full">

                                <div className="flex-grow">
                                    <h3 className="text-3xl font-black text-white mb-2">{project.title}</h3>
                                    <p className="text-neutral-400 text-base font-medium mb-8">{project.tagline}</p>

                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {project.tech.map(tech => (
                                            <span key={tech} className="px-3 py-1.5 bg-[#1a1a1a] border border-neutral-800 rounded-sm text-neutral-300 text-xs font-bold uppercase tracking-wider">{tech}</span>
                                        ))}
                                    </div>

                                    <ul className="space-y-4 text-neutral-400 text-sm font-medium mb-10">
                                        {project.features.map((feature, i) => (
                                            <li key={i} className="flex gap-3 leading-relaxed">
                                                <span className="text-[#ff6b00] font-bold mt-0.5">▹</span> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Conditional Buttons mapped from CONFIG */}
                                <div className="flex flex-wrap gap-4 mt-auto border-t border-neutral-800 pt-6">
                                    {project.liveUrl && (
                                        <a href={project.liveUrl} target="_blank" rel="noreferrer"
                                           className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-black bg-[#ff6b00] px-5 py-2.5 rounded-sm hover:bg-[#ff8533] transition-colors">
                                            <ExternalLink size={16} /> Live Demo
                                        </a>
                                    )}
                                    {project.githubUrl && (
                                        <a href={project.githubUrl} target="_blank" rel="noreferrer"
                                           className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-neutral-300 border border-neutral-700 px-5 py-2.5 rounded-sm hover:text-white hover:border-white transition-colors">
                                            <Github size={16} /> Source Code
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* --- 5. Education & Achievements --- */}
                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid md:grid-cols-2 gap-12 pt-10 border-t border-neutral-900">

                    <motion.div variants={fadeUp} className="space-y-8">
                        <div className="flex items-center gap-4">
                            <GraduationCap size={28} className="text-[#ff6b00]" />
                            <h2 className="text-2xl font-black text-white tracking-tight">Education.</h2>
                        </div>
                        <div className="bg-[#0f0f0f] rounded-lg border border-neutral-800 p-8 hover:border-neutral-700 transition-colors group">
                            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#ff6b00] transition-colors">B.Tech in Computer Science</h3>
                            <p className="text-neutral-500 font-medium text-sm mb-6 uppercase tracking-wider">Lovely Professional University</p>
                            <div className="inline-flex items-center gap-4 bg-[#1a1a1a] px-4 py-2 rounded-sm border border-neutral-800">
                                <span className="text-[#ff6b00] font-black">CGPA: 8.0+</span>
                                <span className="w-px h-4 bg-neutral-700"></span>
                                <span className="text-neutral-300 font-medium text-sm">Class of 2027</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div variants={fadeUp} className="space-y-8">
                        <div className="flex items-center gap-4">
                            <Trophy size={28} className="text-[#ff6b00]" />
                            <h2 className="text-2xl font-black text-white tracking-tight">Achievements.</h2>
                        </div>
                        <ul className="space-y-4">
                            {[
                                "Amazon India Internship Shortlist (Online Test)",
                                "Code Off Duty Web Hackathon Participant",
                                "Completed Agentic AI Apps Training (Programming Pathshala)"
                            ].map((achievement, idx) => (
                                <li key={idx} className="bg-[#0f0f0f] rounded-lg border border-neutral-800 p-5 flex gap-5 items-center hover:border-neutral-700 hover:-translate-x-1 transition-all">
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff6b00] shadow-[0_0_10px_rgba(255,107,0,0.6)] flex-shrink-0"></div>
                                    <p className="text-neutral-300 font-medium">{achievement}</p>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                </motion.section>

            </div>
        </div>
    );
}