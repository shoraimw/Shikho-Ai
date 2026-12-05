import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PlanetariumScene, { PLANETS } from "./PlanetariumScene.jsx";
import {
  Activity, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Award,
  Atom, BookOpen, Bookmark, Brain, Check, CheckCircle2, ChevronDown, ChevronRight,
  CircleHelp, Clock3, Compass, Flame, FlaskConical, Gauge, Globe, GraduationCap, Heart,
  Home, Lightbulb, LockKeyhole, Medal, Menu, MessageCircle, Microscope, Orbit, Pause,
  Play, Plus, Rocket, RotateCcw, Search, Send, Settings2, ShieldCheck, Sparkles,
  Star, Target, Timer, Trophy, Volume2, X, Zap
} from "lucide-react";

const destinations = [
  { id: "science", title: "Science Lab", subtitle: "Experiment beyond the textbook", icon: FlaskConical, color: "cyan", eyebrow: "INTERACTIVE SIMULATION", xp: 120, status: "In progress" },
  { id: "math", title: "Math Arena", subtitle: "Turn problems into power-ups", icon: Brain, color: "violet", eyebrow: "PUZZLE DIMENSION", xp: 90, status: "Ready" },
  { id: "mentor", title: "Alo AI Mentor", subtitle: "Ask freely. Learn deeply.", icon: Sparkles, color: "pink", eyebrow: "YOUR STUDY COMPANION", xp: 0, status: "Always open" },
  { id: "challenge", title: "Quiz Galaxy", subtitle: "Timed challenges, power-ups and mastery", icon: Target, color: "orange", eyebrow: "QUIZ ARENA", xp: 120, status: "New challenge" },
  { id: "flashcards", title: "Memory Garden", subtitle: "Remember more, revise smarter", icon: Bookmark, color: "green", eyebrow: "SMART REVISION", xp: 40, status: "3 decks" },
  { id: "biology", title: "Biology Cell Lab", subtitle: "Explore the building blocks of life", icon: Microscope, color: "green", eyebrow: "BIOLOGY EXPLORER", xp: 70, status: "Interactive model" },
  { id: "chemistry", title: "Chemistry Lab", subtitle: "Explore atoms, bonds and reactions", icon: Atom, color: "orange", eyebrow: "CHEMISTRY EXPLORER", xp: 80, status: "4 topics to explore" },
  { id: "english", title: "English Studio", subtitle: "Build confidence with words and language", icon: BookOpen, color: "cyan", eyebrow: "ENGLISH LEARNING SPACE", xp: 80, status: "4 skills to practise" },
  { id: "planetarium", title: "3D Planetarium", subtitle: "Explore worlds in an interactive solar system", icon: Orbit, color: "violet", eyebrow: "3D SPACE EXPLORER", xp: 100, status: "8 worlds to discover" }
];

const lessons = [
  { id: 1, subject: "Physics", title: "Newton's Laws of Motion", chapter: "Force, mass & acceleration", progress: 0, duration: "12 min", icon: "⚛", color: "cyan", zone: "science", level: "CLASS 9–10" },
  { id: 2, subject: "Mathematics", title: "Algebra: Find the Unknown", chapter: "Linear equations made simple", progress: 0, duration: "10 min", icon: "π", color: "violet", zone: "math", level: "CLASS 9–10" },
  { id: 3, subject: "Biology", title: "Inside the Living Cell", chapter: "Cell structure & organelles", progress: 0, duration: "15 min", icon: "🧬", color: "green", zone: "biology", level: "CLASS 9–10" },
  { id: 4, subject: "Chemistry", title: "Atoms, Bonds & Reactions", chapter: "Explore the building blocks of matter", progress: 0, duration: "39 min", icon: "⚗", color: "orange", zone: "chemistry", level: "CLASS 9–10" },
  { id: 5, subject: "English", title: "Words, Grammar & Meaning", chapter: "Build confidence through practice", progress: 0, duration: "38 min", icon: "Aa", color: "cyan", zone: "english", level: "CLASS 9–10" }
];

const quizQuestions = [
  { question: "Solve the equation: 3x + 5 = 17", choices: ["x = 3", "x = 4", "x = 5", "x = 6"], answer: 1, explanation: "Subtract 5 from both sides: 3x = 12. Divide by 3: x = 4." },
  { question: "What is 15% of 200?", choices: ["15", "20", "30", "45"], answer: 2, explanation: "15% = 0.15, and 0.15 × 200 = 30." },
  { question: "A triangle has a base of 10 cm and a height of 6 cm. What is its area?", choices: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"], answer: 1, explanation: "Area = ½ × base × height = ½ × 10 × 6 = 30 cm²." }
];

const flashcards = [
  { front: "Acceleration", category: "PHYSICS · MOTION", back: "The rate at which velocity changes with time. Formula: a = (v − u) / t. SI unit: m/s²." },
  { front: "Mitochondrion", category: "BIOLOGY · CELL", back: "An organelle where cellular respiration releases much of the usable energy a cell needs." },
  { front: "Coefficient", category: "MATHEMATICS · ALGEBRA", back: "The number multiplied by a variable. In 7x, the coefficient is 7." },
  { front: "Atom", category: "CHEMISTRY · MATTER", back: "The smallest unit of an element that retains that element's chemical properties. It contains a nucleus and electrons." },
  { front: "Ionic bond", category: "CHEMISTRY · BONDING", back: "A bond formed by electrostatic attraction between oppositely charged ions after electrons are transferred." },
  { front: "pH scale", category: "CHEMISTRY · ACIDS & BASES", back: "A scale used to describe how acidic or alkaline an aqueous solution is. Below 7 is acidic, 7 is neutral, and above 7 is alkaline." },
  { front: "Nucleus", category: "BIOLOGY · CELL", back: "A membrane-bound organelle that stores most of a eukaryotic cell's DNA and helps coordinate cell activities." },
  { front: "Percentage", category: "MATHEMATICS · NUMBER", back: "A ratio expressed out of 100. For example, 25% means 25 out of every 100, or one quarter." },
  { front: "Subject–verb agreement", category: "ENGLISH · GRAMMAR", back: "The verb form should match its subject in person and number. Example: 'She goes' rather than 'She go'." },
  { front: "Main idea", category: "ENGLISH · READING", back: "The central point or message a passage communicates. Supporting details explain or develop it." },
  { front: "Phishing", category: "DIGITAL SKILLS · SAFETY", back: "A deceptive message or website that tries to trick someone into revealing sensitive information or taking an unsafe action." },
  { front: "DNS", category: "DIGITAL SKILLS · NETWORKING", back: "The Domain Name System helps translate human-readable domain names into IP addresses used to locate internet services." }
];

const navItems = [
  { id: "dashboard", label: "Universe", icon: Home },
  { id: "learning", label: "Learning path", icon: BookOpen },
  { id: "quests", label: "Quiz Galaxy", icon: Trophy },
  { id: "flashcards", label: "Memory garden", icon: Bookmark },
  { id: "planetarium", label: "3D Planetarium", icon: Orbit },
  { id: "mentor", label: "Ask Alo", icon: Sparkles }
];

const initialProgress = {
  xp: 1240,
  streak: 7,
  completedQuests: 8,
  lessonsCompleted: 3,
  focusMinutes: 270,
  focusSessions: 0,
  mastered: 12,
  experiments: 1,
  visitedPlanets: ["earth"],
  exploredOrganelles: [],
  knownFlashcards: [],
  completedTopics: { chemistry: [], english: [] },
  claimedRewards: {},
  lastVisit: new Date().toDateString()
};

function readProgress() {
  try {
    const saved = window.localStorage.getItem("shikho-ai-progress-v2");
    const parsed = saved ? JSON.parse(saved) : {};
    const stored = parsed && typeof parsed === "object" ? parsed : {};
    const readLegacyList = (key) => {
      try {
        const value = JSON.parse(window.localStorage.getItem(key) || "[]");
        return Array.isArray(value) ? value : [];
      } catch {
        return [];
      }
    };
    const current = {
      ...initialProgress,
      ...stored,
      focusSessions: Number.isFinite(stored.focusSessions) ? stored.focusSessions : 0,
      visitedPlanets: Array.isArray(stored.visitedPlanets) ? stored.visitedPlanets : [...initialProgress.visitedPlanets],
      exploredOrganelles: Array.isArray(stored.exploredOrganelles) ? stored.exploredOrganelles : [],
      knownFlashcards: Array.isArray(stored.knownFlashcards) ? stored.knownFlashcards : [],
      completedTopics: {
        chemistry: Array.isArray(stored.completedTopics?.chemistry) ? stored.completedTopics.chemistry : readLegacyList("shikho-ai-chemistry-completed-v1"),
        english: Array.isArray(stored.completedTopics?.english) ? stored.completedTopics.english : readLegacyList("shikho-ai-english-completed-v1")
      },
      claimedRewards: stored.claimedRewards && typeof stored.claimedRewards === "object" && !Array.isArray(stored.claimedRewards) ? stored.claimedRewards : {}
    };
    const today = new Date().toDateString();
    if (current.lastVisit !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      current.streak = current.lastVisit === yesterday.toDateString() ? current.streak + 1 : 1;
      current.lastVisit = today;
    }
    return current;
  } catch {
    return { ...initialProgress };
  }
}

function Brand({ small = false }) {
  return (
    <div className={"brand-lockup" + (small ? " brand-small" : "")}>
      <div className="brand-symbol"><Sparkles size={19} strokeWidth={2.3} /></div>
      <div className="brand-copy"><strong>shikho<span>ai</span></strong><small>LEARNING UNIVERSE</small></div>
    </div>
  );
}

function ProgressRing({ value = 68, size = 58 }) {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg className="progress-ring" width={size} height={size} viewBox="0 0 56 56" role="img" aria-label={value + " percent progress"}>
      <circle cx="28" cy="28" r={radius} className="ring-track" />
      <motion.circle cx="28" cy="28" r={radius} className="ring-value" strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: circumference * (1 - value / 100) }} transition={{ duration: 1.2, ease: "easeOut" }} />
      <text x="28" y="31" textAnchor="middle" className="ring-text">{value}%</text>
    </svg>
  );
}

function Sidebar({ view, setView, mobileOpen, setMobileOpen, progress, learnerName, learnerLevel }) {
  return (
    <>
      <AnimatePresence>
        {mobileOpen && <motion.button className="mobile-scrim" aria-label="Close menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />}
      </AnimatePresence>
      <aside className={"sidebar" + (mobileOpen ? " sidebar-open" : "")}>
        <div className="sidebar-top"><Brand /><button className="sidebar-close icon-button" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={18} /></button></div>
        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="side-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return <button key={item.id} className={"side-link" + (view === item.id || (item.id === "quests" && view === "challenge") ? " active" : "")} onClick={() => { setView(item.id); setMobileOpen(false); }}><Icon size={17} /><span>{item.label}</span>{item.id === "quests" && <i className="side-new-dot" />}</button>;
          })}
        </nav>
        <div className="sidebar-label explore-label">EXPLORE WORLDS</div>
        <div className="world-shortcuts">
          {destinations.slice(0, 4).map((zone) => {
            const Icon = zone.icon;
            return <button key={zone.id} className="world-shortcut" onClick={() => { setView(zone.id); setMobileOpen(false); }}><span className={"shortcut-icon " + zone.color}><Icon size={14} /></span><span>{zone.title}</span><ChevronRight size={13} /></button>;
          })}
        </div>
        <div className="sidebar-spacer" />
        <div className="sidebar-quest">
          <div className="quest-orbit"><Sparkles size={23} /></div>
          <span className="sidebar-quest-kicker">LEVEL UP YOUR MIND</span>
          <strong>One small step<br />every day.</strong>
          <p>You're building a powerful learning habit.</p>
          <button onClick={() => { setView("focus"); setMobileOpen(false); }}>Start focus mode <ArrowUpRight size={14} /></button>
        </div>
        <div className="sidebar-profile">
          <div className="profile-avatar">E</div>
          <div className="profile-details"><strong>{learnerName}</strong><small>{learnerLevel} · Curious Mind</small></div>
          <button className="icon-button profile-settings" aria-label="Settings" onClick={() => { setView("progress"); setMobileOpen(false); }}><Settings2 size={16} /></button>
        </div>
      </aside>
    </>
  );
}

function Topbar({ view, setView, onBack, canGoBack, progress, searchQuery, setSearchQuery, mobileOpen, setMobileOpen, learnerName }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const titles = { dashboard: "Your universe", learning: "Learning path", quests: "Daily quests", flashcards: "Memory garden", mentor: "Alo's study room", science: "Science lab", math: "Math arena", chemistry: "Chemistry lab", english: "English studio", biology: "Biology cell lab", planetarium: "3D Planetarium", challenge: "Challenge zone", progress: "Progress observatory", focus: "Focus mode" };
  return (
    <header className="topbar">
      <button className="mobile-menu icon-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation"><Menu size={20} /></button>
      <button className="topbar-back icon-button" onClick={onBack} disabled={!canGoBack} aria-label="Go back to previous page" title="Go back"><ArrowLeft size={18} /></button>
      <div className="topbar-title"><span className="topbar-breadcrumb">SHIKHOAI <ChevronRight size={12} /> LEARNING SPACE</span><strong>{titles[view] || "Your universe"}</strong></div>
      <div className="topbar-search"><Search size={16} /><input value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); if (e.target.value) setView("learning"); }} placeholder="Search lessons, topics..." /><kbd>⌘ K</kbd></div>
      <div className="topbar-actions">
        <div className="top-xp"><span className="xp-bolt"><Zap size={14} fill="currentColor" /></span><strong>{progress.xp.toLocaleString()}</strong><small>XP</small></div>
        <div className="notification-wrap">
          <button className={"icon-button notification-button" + (notificationsOpen ? " selected" : "")} onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notifications"><span className="notification-dot" /><Activity size={17} /></button>
          <AnimatePresence>{notificationsOpen && <motion.div className="notification-popover" initial={{ opacity: 0, y: 8, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }}><strong>Your next discovery awaits ✨</strong><p>Explore a learning world, finish a lesson, or take a challenge to earn XP and build your skills.</p><button onClick={() => { setView("learning"); setNotificationsOpen(false); }}>Explore learning path <ArrowRight size={13} /></button></motion.div>}</AnimatePresence>
        </div>
        <button className="top-profile" onClick={() => setView("progress")}><span className="profile-avatar">E</span><span>{learnerName}</span><ChevronDown size={13} /></button>
      </div>
    </header>
  );
}

function PageIntro({ eyebrow, title, description, action }) {
  return <div className="page-intro"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}

function StatCard({ icon: Icon, label, value, detail, color, delay = 0 }) {
  return <motion.div className="stat-card glass-card" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: .45 }}><div className={"stat-icon " + color}><Icon size={18} /></div><div><small>{label}</small><strong>{value}</strong><span>{detail}</span></div></motion.div>;
}

function WorldMap({ setView }) {
  const stars = Array.from({ length: 34 }, (_, index) => ({
    left: (index * 37 + 11) % 97,
    top: (index * 53 + 7) % 91,
    size: index % 7 === 0 ? 3 : 1.5,
    delay: (index % 9) * -0.7
  }));
  return (
    <div className="galaxy-entry-scene">
      <div className="galaxy-entry-topline"><span>SECTOR 04.08 <i /> MILKY WAY</span><span><b /> A SOLAR SYSTEM AWAITS</span></div>
      <div className="galaxy-entry-stars" aria-hidden="true">
        {stars.map((star, index) => <i key={index} style={{ left: star.left + "%", top: star.top + "%", width: star.size + "px", height: star.size + "px", animationDelay: star.delay + "s" }} />)}
      </div>
      <div className="galaxy-entry-nebula nebula-blue" />
      <div className="galaxy-entry-nebula nebula-violet" />
      <div className="galaxy-artwork" aria-hidden="true">
        <svg viewBox="0 0 700 420" role="presentation">
          <defs>
            <radialGradient id="galaxyCore"><stop offset="0" stopColor="#fff8d7"/><stop offset=".16" stopColor="#ffe69b"/><stop offset=".42" stopColor="#f2b9e9" stopOpacity=".8"/><stop offset="1" stopColor="#8e8aff" stopOpacity="0"/></radialGradient>
            <linearGradient id="galaxyArm" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f8d98a"/><stop offset=".38" stopColor="#59d6f0"/><stop offset=".72" stopColor="#796de8"/><stop offset="1" stopColor="#b17de8" stopOpacity="0"/></linearGradient>
            <filter id="galaxySoft"><feGaussianBlur stdDeviation="7"/></filter>
          </defs>
          <g className="galaxy-glow-arm" fill="none" stroke="url(#galaxyArm)" strokeLinecap="round">
            <path d="M350 210 C430 170 506 205 495 264 C480 338 360 367 266 320 C153 264 165 125 285 72 C418 13 580 95 605 224" strokeWidth="34" opacity=".2" filter="url(#galaxySoft)"/>
            <path d="M350 210 C430 170 506 205 495 264 C480 338 360 367 266 320 C153 264 165 125 285 72 C418 13 580 95 605 224" strokeWidth="15" opacity=".66" strokeDasharray="3 13"/>
            <path d="M350 210 C270 250 194 215 205 156 C220 82 340 53 434 100 C547 156 535 295 415 348 C282 408 120 325 95 196" strokeWidth="29" opacity=".18" filter="url(#galaxySoft)"/>
            <path d="M350 210 C270 250 194 215 205 156 C220 82 340 53 434 100 C547 156 535 295 415 348 C282 408 120 325 95 196" strokeWidth="13" opacity=".6" strokeDasharray="2 12"/>
            <path d="M350 210 C385 120 470 111 515 157 C568 213 518 302 438 309 C330 319 267 234 300 151 C339 52 476 27 572 92" strokeWidth="8" opacity=".7" strokeDasharray="2 10"/>
          </g>
          <circle cx="350" cy="210" r="91" fill="url(#galaxyCore)" opacity=".35"/>
          <circle cx="350" cy="210" r="35" fill="url(#galaxyCore)" opacity=".42" filter="url(#galaxySoft)"/>
          <circle cx="350" cy="210" r="5" fill="#fff7d8"/>
          <g fill="#f9e9b8">
            <circle cx="255" cy="112" r="2.5"/><circle cx="470" cy="112" r="2"/><circle cx="540" cy="250" r="2.5"/><circle cx="240" cy="296" r="2"/><circle cx="395" cy="342" r="1.8"/><circle cx="160" cy="205" r="1.5"/><circle cx="475" cy="305" r="1.6"/>
          </g>
        </svg>
      </div>
      <div className="galaxy-entry-orbit orbit-a" /><div className="galaxy-entry-orbit orbit-b" /><div className="galaxy-entry-orbit orbit-c" />
      <button type="button" className="galaxy-solar-system" onClick={() => setView("planetarium")} aria-label="Open the interactive 3D solar system planetarium">
        <span className="solar-system-halo" />
        <span className="solar-system-sun" />
        <span className="solar-orbit orbit-one"><i className="solar-planet mercury" /></span>
        <span className="solar-orbit orbit-two"><i className="solar-planet venus" /></span>
        <span className="solar-orbit orbit-three"><i className="solar-planet earth" /></span>
        <span className="solar-orbit orbit-four"><i className="solar-planet mars" /></span>
        <span className="solar-system-label"><Orbit size={13} /> ENTER THE SOLAR SYSTEM <ArrowUpRight size={14} /></span>
      </button>
      <div className="galaxy-entry-caption"><span>THE MILKY WAY</span><strong>One galaxy. Countless discoveries.</strong><small>Click the solar system to explore all eight planets in 3D.</small></div>
      <div className="galaxy-entry-foot"><span><i /> DYNAMIC GALAXY VIEW</span><span>LOW-POWER MOTION</span><span>3D PLANETARIUM OPENS ON DEMAND</span></div>
    </div>
  );
}
function MissionCard({ setView, progress }) {
  const missionDate = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short" }).format(new Date()).toUpperCase();
  const completedTopics = progress.completedTopics || {};
  const missions = [
    { view: "science", category: "PHYSICS · MOTION LAB", title: "Force of nature", description: "Change force and mass in a live experiment. Discover how they affect acceleration.", done: Boolean(progress.claimedRewards?.["experiment:newton-second-law"]), progressLabel: progress.claimedRewards?.["experiment:newton-second-law"] ? "Experiment saved" : "Experiment not completed yet", reward: "20 XP", duration: "8 min", level: "Beginner" },
    { view: "biology", category: "BIOLOGY · CELL EXPLORER", title: "Tour a living cell", description: "Explore the organelles and discover how each tiny structure keeps a cell working.", done: (progress.exploredOrganelles || []).length >= organelles.length, progressLabel: (progress.exploredOrganelles || []).length + " / " + organelles.length + " organelles explored", reward: "UP TO 45 XP", duration: "5 discoveries", level: "Explorer" },
    { view: "chemistry", category: "CHEMISTRY · MATTER", title: "Build your chemistry basics", description: "Explore atoms, chemical bonds, acids and bases, and patterns in the periodic table.", done: (completedTopics.chemistry || []).length >= 4, progressLabel: (completedTopics.chemistry || []).length + " / 4 lessons completed", reward: "UP TO 40 XP", duration: "4 lessons", level: "Foundation" },
    { view: "english", category: "ENGLISH · COMMUNICATION", title: "Find your words", description: "Strengthen vocabulary, grammar, reading comprehension and clear writing.", done: (completedTopics.english || []).length >= 4, progressLabel: (completedTopics.english || []).length + " / 4 lessons completed", reward: "UP TO 40 XP", duration: "4 lessons", level: "Foundation" },
    { view: "planetarium", category: "ASTRONOMY · SOLAR SYSTEM", title: "Explore new worlds", description: "Travel through the eight planets and discover the science behind our solar system.", done: (progress.visitedPlanets || []).length >= PLANETS.length, progressLabel: (progress.visitedPlanets || []).length + " / " + PLANETS.length + " planets discovered", reward: "UP TO 105 XP", duration: "8 worlds", level: "Explorer" },
    { view: "challenge", category: "QUIZ GALAXY · KNOWLEDGE ARENA", title: "Test your knowledge", description: "Take a timed challenge, use smart hints and see which topics deserve another look.", done: progress.completedQuests > 8, progressLabel: Math.max(0, progress.completedQuests - 8) + " challenges completed", reward: "DAILY XP", duration: "5 questions", level: "Challenger" }
  ];
  const mission = missions.find((item) => !item.done) || {
    view: "learning", category: "UNIVERSE EXPLORER", title: "Every discovery counts", description: "You've completed the featured missions. Choose another learning world and keep exploring.", done: false, progressLabel: "All featured missions completed", reward: "NEW WORLDS AWAIT", duration: "Your pace", level: "Explorer"
  };
  return (
    <motion.div className="mission-feature glass-card" whileHover={{ y: -3 }} transition={{ duration: .2 }}>
      <div className="mission-top"><span className="mission-label"><i /> NEXT RECOMMENDED MISSION</span><span className="mission-date">TODAY · {missionDate}</span></div>
      <div className="mission-art"><div className="mission-art-orbit orbit-a" /><div className="mission-art-orbit orbit-b" /><div className="mission-crystal"><Sparkles size={39} /></div><span className="mission-star star-1">✦</span><span className="mission-star star-2">✧</span><span className="mission-star star-3">·</span></div>
      <span className="mission-category">{mission.category}</span><h3>{mission.title}</h3><p>{mission.description}</p>
      <div className="mission-progress-copy">{mission.progressLabel}</div>
      <div className="mission-rewards"><span><Zap size={13} /> {mission.reward}</span><span><Clock3 size={13} /> {mission.duration}</span><span><Star size={13} /> {mission.level}</span></div>
      <button className="button-primary mission-cta" onClick={() => setView(mission.view)}>Start mission <ArrowRight size={16} /></button>
    </motion.div>
  );
}

function ContinueCard({ lesson, setView }) {
  return (
    <motion.button className="continue-card glass-card" onClick={() => setView(lesson.zone)} whileHover={{ y: -4 }} transition={{ duration: .2 }}>
      <div className={"continue-art " + lesson.color}><span>{lesson.icon}</span><div className="continue-art-orbit" /></div>
      <div className="continue-main"><div className="continue-meta"><span>{lesson.subject.toUpperCase()}</span><i /> <small>{lesson.level}</small></div><strong>{lesson.title}</strong><small>{lesson.chapter}</small><div className="lesson-progress"><span style={{ width: lesson.progress + "%" }} /></div></div>
      <div className="continue-right"><ProgressRing value={lesson.progress} size={50} /><small>{lesson.duration}</small></div><ArrowUpRight className="continue-arrow" size={18} />
    </motion.button>
  );
}

function getLessonProgress(lesson, progress) {
  if (lesson.zone === "science") return progress.claimedRewards?.["experiment:newton-second-law"] ? 100 : 0;
  if (lesson.zone === "math") return Math.min(100, Math.round(((progress.mastered || 0) / 20) * 100));
  if (lesson.zone === "biology") return Math.round(((progress.exploredOrganelles || []).length / organelles.length) * 100);
  if (lesson.zone === "chemistry") return Math.round(((progress.completedTopics?.chemistry || []).length / (subjectModules.chemistry?.topics.length || 4)) * 100);
  if (lesson.zone === "english") return Math.round(((progress.completedTopics?.english || []).length / (subjectModules.english?.topics.length || 4)) * 100);
  return 0;
}

function Dashboard({ setView, progress, searchQuery, learnerName }) {
  const filtered = lessons.filter((lesson) => (lesson.title + " " + lesson.subject + " " + lesson.chapter).toLowerCase().includes(searchQuery.toLowerCase())).map((lesson) => ({ ...lesson, progress: getLessonProgress(lesson, progress) }));
  return (
    <motion.div className="page-content" initial={{ opacity: 0, y: 18, scale: .985, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12, scale: .99, filter: "blur(6px)" }} transition={{ duration: .48, ease: [.22, 1, .36, 1] }}>
      <section className="welcome-hero">
        <div className="welcome-copy-block"><div className="eyebrow"><span className="live-dot" /> WELCOME TO YOUR LEARNING UNIVERSE</div><h1>Welcome back,<br /><span>{learnerName}.</span></h1><p>A universe of questions. Infinite curiosity. Your next discovery starts here.</p><div className="welcome-actions"><button className="button-primary" onClick={() => setView("learning")}>Continue learning <ArrowRight size={16} /></button><button className="button-ghost" onClick={() => setView("focus")}><Timer size={15} /> Focus session</button></div></div>
        <div className="hero-planet-wrap"><div className="hero-planet-ring ring-a" /><div className="hero-planet-ring ring-b" /><div className="hero-planet"><div className="hero-planet-land land-a" /><div className="hero-planet-land land-b" /><div className="hero-planet-cloud cloud-one" /><div className="hero-planet-cloud cloud-two" /><div className="hero-planet-atmosphere" /><div className="hero-planet-light" /></div><motion.div className="hero-satellite satellite-one" animate={{ rotate: [0, 360] }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}><i /></motion.div><motion.div className="hero-moon" animate={{ y: [0, -7, 0], rotate: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} /><motion.div className="hero-floating-card" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}><span><Flame size={15} fill="currentColor" /></span><div><strong>{progress.streak} days</strong><small>STREAK ON FIRE</small></div></motion.div><motion.div className="hero-floating-xp" animate={{ y: [0, 7, 0] }} transition={{ duration: 5, repeat: Infinity }}><Sparkles size={15} /><strong>KEEP EXPLORING</strong></motion.div></div>
        
      </section>
      <section className="dashboard-quick-stats" aria-label="Your learning progress">
        <StatCard icon={Zap} label="EXPERIENCE" value={progress.xp.toLocaleString() + " XP"} detail="Keep earning as you learn" color="purple" />
        <StatCard icon={Flame} label="LEARNING STREAK" value={progress.streak + " days"} detail="Your daily learning habit" color="gold" />
        <StatCard icon={BookOpen} label="LESSONS COMPLETED" value={String(progress.lessonsCompleted)} detail="Lessons in your journey" color="blue" />
      </section>
      <section className="dashboard-main-grid">
        <div className="universe-column"><div className="section-title-row"><div><span className="eyebrow">CHOOSE YOUR ADVENTURE</span><h2>The learning universe</h2></div><button className="section-link" onClick={() => setView("learning")}>All worlds <ArrowUpRight size={14} /></button></div><WorldMap setView={setView} /></div>
        <div className="dashboard-side"><MissionCard setView={setView} progress={progress} /><div className="weekly-focus glass-card"><div className="section-title-row compact"><div><span className="eyebrow">YOUR ACTIVITY</span><h3>Learning snapshot</h3></div><span className="mini-badge">ALL TIME</span></div><div className="dashboard-activity-list"><div><span>Focused study</span><strong>{Math.floor(progress.focusMinutes / 60)}h {progress.focusMinutes % 60}m</strong></div><div><span>Quizzes completed</span><strong>{Math.max(0, progress.completedQuests - 8)}</strong></div><div><span>Planets discovered</span><strong>{(progress.visitedPlanets || []).length} / {PLANETS.length}</strong></div><div><span>Flashcards mastered</span><strong>{(progress.knownFlashcards || []).length} / {flashcards.length}</strong></div></div><div className="weekly-foot"><span><b>{progress.lessonsCompleted}</b> lessons completed</span><span className="positive">{progress.focusSessions || 0} focus sessions</span></div></div></div>
      </section>
      <section className="continue-section"><div className="section-title-row"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Continue your journey</h2></div><button className="section-link" onClick={() => setView("learning")}>View all lessons <ArrowRight size={14} /></button></div><div className="continue-list">{filtered.length ? filtered.slice(0, 3).map((lesson) => <ContinueCard key={lesson.id} lesson={lesson} setView={setView} />) : <div className="empty-search glass-card"><Search size={18} /><span>No lessons found for "{searchQuery}"</span></div>}</div></section>
    </motion.div>
  );
}

function LearningPath({ setView, searchQuery, learnerLevel, progress }) {
  const filtered = lessons.filter((lesson) => (lesson.title + " " + lesson.subject + " " + lesson.chapter).toLowerCase().includes(searchQuery.toLowerCase())).map((lesson) => ({ ...lesson, progress: getLessonProgress(lesson, progress) }));
  const overallProgress = Math.round(lessons.reduce((total, lesson) => total + getLessonProgress(lesson, progress), 0) / lessons.length);
  const milestonesDone = Math.min(6, Math.floor((progress.lessonsCompleted || 0) / 2));
  return <motion.div className="page-content" initial={{ opacity: 0, y: 18, scale: .985, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12, scale: .99, filter: "blur(6px)" }} transition={{ duration: .48, ease: [.22, 1, .36, 1] }}>
    <PageIntro eyebrow="YOUR PERSONAL ROADMAP" title="A path built around curiosity." description="Small lessons, hands-on practice, and clear milestones. Progress at your own pace." action={<span className="path-level"><GraduationCap size={16} /> {learnerLevel.toUpperCase()} · FOUNDATION</span>} />
    <div className="path-overview glass-card"><div className="path-overview-icon"><BookOpen size={21} /></div><div><span className="eyebrow">YOUR LEARNING PATH</span><strong>Foundations across five learning worlds</strong><small>5 subjects · 17 interactive modules · learn at your own pace</small></div><div className="path-overview-progress"><ProgressRing value={overallProgress} size={58} /><small>Overall progress</small></div></div>
    <div className="subject-grid">{filtered.map((lesson, index) => <motion.button className={"subject-card glass-card " + lesson.color} key={lesson.id} onClick={() => setView(lesson.zone)} whileHover={{ y: -5 }} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .08 }}><div className="subject-card-top"><span className="subject-icon">{lesson.icon}</span><span className="subject-level">{lesson.level}</span></div><span className="eyebrow">{lesson.subject.toUpperCase()}</span><h3>{lesson.title}</h3><p>{lesson.chapter}. Learn with guided examples and interactive practice.</p><div className="subject-card-progress"><div><span>YOUR PROGRESS</span><b>{lesson.progress}%</b></div><i><em style={{ width: lesson.progress + "%" }} /></i></div><div className="subject-card-foot"><span><Clock3 size={13} /> {lesson.duration}</span><span>{lesson.progress ? "Continue lesson" : "Start lesson"} <ArrowUpRight size={14} /></span></div></motion.button>)}</div>
    <div className="path-milestones glass-card"><div className="section-title-row"><div><span className="eyebrow">YOUR NEXT MILESTONES</span><h2>Every step unlocks a new skill.</h2></div><span className="mini-badge">{milestonesDone} OF 6 COMPLETE</span></div><div className="milestone-track">{["Explore", "Understand", "Practice", "Apply", "Master", "Teach"].map((step, i) => <div className={"milestone " + (i < milestonesDone ? "done" : i === milestonesDone ? "current" : "")} key={step}><span>{i < milestonesDone ? <Check size={13} /> : i + 1}</span><small>{step}</small></div>)}</div></div>
  </motion.div>;
}

function ZoneHeader({ zone, setView }) {
  const Icon = zone.icon;
  return <div className="zone-page-header"><button className="back-link" onClick={() => setView("dashboard")}><ArrowLeft size={15} /> Back to universe</button><div className="zone-heading"><div className={"zone-heading-icon " + zone.color}><Icon size={25} /></div><div><span className="eyebrow">{zone.eyebrow}</span><h1>{zone.title}</h1><p>{zone.subtitle}</p></div><span className="zone-reward"><Zap size={14} /> {zone.xp || "∞"} XP</span></div></div>;
}

function ScienceLab({ claimReward, progress }) {
  const [force, setForce] = useState(20);
  const [mass, setMass] = useState(4);
  const [saved, setSaved] = useState(false);
  const acceleration = force / mass;
  const motionDistance = Math.min(115, force * 3.1);
  const experimentRewardClaimed = Boolean(progress.claimedRewards?.["experiment:newton-second-law"]);
  function saveExperiment() {
    if (saved) return;
    claimReward("experiment:newton-second-law", 20, "experiment");
    setSaved(true);
  }
  return <div className="zone-content">
    <div className="science-layout"><div className="simulation-card glass-card"><div className="simulation-heading"><div><span className="eyebrow">VIRTUAL EXPERIMENT 01</span><h2>Newton's second law</h2></div><span className="live-simulation"><i /> LIVE SIMULATION</span></div><p className="simulation-intro">Change the applied force or the object's mass. Watch how its acceleration responds in real time.</p>
      <div className="physics-stage"><div className="stage-stars-mini" /><div className="stage-label">FRICTIONLESS SURFACE <i /> EXPERIMENT MODE</div><div className="physics-grid-floor" /><div className="vector-arrow" style={{ width: Math.max(20, force * 4.2) + "px" }}><span>F = {force} N</span><i /></div><motion.div className="physics-cube" animate={{ x: motionDistance }} transition={{ type: "spring", stiffness: 65, damping: 14 }}><div className="cube-top" /><div className="cube-front"><strong>{mass}</strong><small>kg</small></div><div className="cube-side" /></motion.div><div className="stage-floor-line" /><div className="stage-object-label">OBJECT A · VARIABLE MASS</div><div className="stage-measure"><span>ACCELERATION</span><strong>{acceleration.toFixed(2)} <small>m/s²</small></strong></div></div>
      <div className="formula-card"><span>NEWTON'S SECOND LAW</span><strong>F = m × a</strong><small>Force = mass × acceleration</small></div>
      <div className="experiment-controls"><div className="range-control"><div><label htmlFor="force-range">Applied force</label><strong>{force} <small>N</small></strong></div><input id="force-range" type="range" min="0" max="30" value={force} onChange={(e) => { setForce(Number(e.target.value)); setSaved(false); }} /><div className="range-labels"><small>0 N</small><small>30 N</small></div></div><div className="range-control"><div><label htmlFor="mass-range">Object mass</label><strong>{mass} <small>kg</small></strong></div><input id="mass-range" type="range" min="1" max="10" value={mass} onChange={(e) => { setMass(Number(e.target.value)); setSaved(false); }} /><div className="range-labels"><small>1 kg</small><small>10 kg</small></div></div></div>
      <div className="simulation-actions"><button className="button-ghost" onClick={() => { setForce(20); setMass(4); setSaved(false); }}><RotateCcw size={14} /> Reset experiment</button><button className="button-primary" onClick={saveExperiment} disabled={saved}>{saved ? <><Check size={15} /> Result saved</> : experimentRewardClaimed ? <>Save result <Plus size={15} /></> : <>Save result <Plus size={15} /> +20 XP</>}</button></div>
    </div>
    <div className="science-side"><div className="result-panel glass-card"><span className="eyebrow">CALCULATED RESULT</span><div className="result-number">{acceleration.toFixed(2)}<small>m/s²</small></div><p>Acceleration of the object</p><div className="result-equation">{force} ÷ {mass} = <b>{acceleration.toFixed(2)}</b></div><div className="result-insight"><Lightbulb size={15} /><span>{force === 0 ? "No net force means no acceleration in this simplified model." : acceleration > 6 ? "That's a strong acceleration! Notice how a smaller mass responds more quickly." : "Try doubling the force while keeping mass constant to see acceleration rise."}</span></div></div>
      <div className="alo-insight glass-card"><div className="alo-mini-heading"><span className="alo-mini-avatar"><Sparkles size={15} /></span><div><strong>Alo's insight</strong><small>LEARNING COMPANION</small></div><i /></div><p>{mass} kg-এর বস্তুর উপর {force} N বল প্রয়োগ করলে ত্বরণ হবে {acceleration.toFixed(2)} m/s²। ভর একই রেখে বল বাড়ালে ত্বরণও বাড়বে।</p><span className="insight-tag">✦ TRY THIS: CHANGE ONE VARIABLE</span></div>
      <div className="concept-panel"><span>REMEMBER THIS</span><strong>More force = more acceleration</strong><p>For the same mass, acceleration increases when the applied force increases.</p></div>
    </div></div>
  </div>;
}


const organelles = [
  { id: "nucleus", name: "Nucleus", role: "The cell's control centre", description: "The nucleus stores most of the cell's genetic information (DNA) and helps coordinate cell activities, including growth and reproduction.", analogy: "Think of it as the city hall: it holds the instructions and helps coordinate what happens.", position: { left: "49%", top: "48%" }, color: "violet" },
  { id: "mitochondria", name: "Mitochondria", role: "Energy producers", description: "Mitochondria carry out cellular respiration and release usable energy that powers many cell activities.", analogy: "Like a power station that supplies energy to a city.", position: { left: "72%", top: "35%" }, color: "orange" },
  { id: "membrane", name: "Cell membrane", role: "The selective boundary", description: "The cell membrane surrounds the cell and controls which substances enter and leave it.", analogy: "Like a security gate that checks what can enter or exit.", position: { left: "23%", top: "51%" }, color: "cyan" },
  { id: "ribosome", name: "Ribosomes", role: "Protein builders", description: "Ribosomes assemble amino acids into proteins using instructions carried by messenger RNA.", analogy: "Like tiny workshops that build the parts a cell needs.", position: { left: "61%", top: "68%" }, color: "pink" },
  { id: "cytoplasm", name: "Cytoplasm", role: "The cell's working space", description: "Cytoplasm is the jelly-like material inside the cell membrane. It holds organelles and is where many chemical reactions happen.", analogy: "Like the space and roads inside a busy city where work gets done.", position: { left: "34%", top: "29%" }, color: "green" }
];

function BiologyLab({ claimReward, progress }) {
  const [active, setActive] = useState("nucleus");
  const explored = progress.exploredOrganelles || [];
  const bonusEarned = Boolean(progress.claimedRewards?.["biology:cell-tour-complete"]);
  const current = organelles.find((item) => item.id === active) || organelles[0];
  function explore(id) {
    setActive(id);
    if (explored.includes(id)) return;
    const next = [...explored, id];
    claimReward("biology:organelle:" + id, 5, "biology", (current) => ({
      exploredOrganelles: [...new Set([...(current.exploredOrganelles || []), id])]
    }));
    if (next.length === organelles.length && !bonusEarned) {
      claimReward("biology:cell-tour-complete", 20, "biology");
    }
  }
  return <div className="zone-content biology-layout">
    <div className="cell-model-card glass-card">
      <div className="simulation-heading"><div><span className="eyebrow">INTERACTIVE BIOLOGY MODEL</span><h2>Explore an animal cell</h2></div><span className="live-simulation"><i /> 2D MODEL</span></div>
      <p className="simulation-intro">Select each glowing marker to discover what that organelle does. Explore all five to complete the cell tour.</p>
      <div className="cell-stage">
        <div className="cell-stage-label">ANIMAL CELL · NOT TO SCALE</div>
        <div className="cell-glow" />
        <div className="cell-shape">
          <div className="cell-membrane" />
          <div className="cell-cytoplasm" />
          <div className="cell-nucleus"><span>DNA</span></div>
          <div className="cell-nucleolus" />
          <div className="cell-mito mito-one"><i /><i /></div>
          <div className="cell-mito mito-two"><i /><i /></div>
          <div className="cell-ribosome ribo-one" /><div className="cell-ribosome ribo-two" /><div className="cell-ribosome ribo-three" />
          <div className="cell-vesicle vesicle-one" /><div className="cell-vesicle vesicle-two" />
          {organelles.map((item) => <motion.button key={item.id} className={"organelle-pin " + item.color + (active === item.id ? " active" : "") + (explored.includes(item.id) ? " explored" : "")} style={item.position} onClick={() => explore(item.id)} whileHover={{ scale: 1.18 }} whileTap={{ scale: .92 }} aria-label={"Explore " + item.name}><span>{explored.includes(item.id) ? <Check size={11} /> : ""}</span></motion.button>)}
        </div>
        <div className="cell-stage-legend"><span><i className="pin-unexplored" /> Not explored</span><span><i className="pin-explored" /> Explored</span></div>
      </div>
      <div className="cell-exploration-progress"><div><span>YOUR CELL TOUR</span><b>{explored.length} / {organelles.length} explored</b></div><i><em style={{ width: (explored.length / organelles.length * 100) + "%" }} /></i></div>
      <div className="organelle-picker">{organelles.map((item) => <button key={item.id} className={active === item.id ? "active" : ""} onClick={() => explore(item.id)}><span className={"organelle-picker-dot " + item.color}>{explored.includes(item.id) ? <Check size={10} /> : ""}</span>{item.name}</button>)}</div>
    </div>
    <div className="biology-side">
      <motion.div className="organelle-detail glass-card" key={current.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <span className="eyebrow">ORGANELE SPOTLIGHT</span>
        <div className={"organelle-detail-icon " + current.color}>{current.id === "nucleus" ? "◉" : current.id === "mitochondria" ? "ϟ" : current.id === "membrane" ? "◎" : current.id === "ribosome" ? "⁙" : "◌"}</div>
        <h3>{current.name}</h3><span className="organelle-role">{current.role}</span>
        <p>{current.description}</p>
        <div className="organelle-analogy"><Lightbulb size={15} /><span>{current.analogy}</span></div>
        <div className="organelle-detail-foot">{explored.includes(current.id) ? <><CheckCircle2 size={13} /> EXPLORED · +5 XP</> : <><Sparkles size={13} /> EXPLORE THIS ORGANELLE · +5 XP</>}</div>
      </motion.div>
      <div className="cell-fact-card"><span>QUICK FACT</span><strong>Not all cells are the same.</strong><p>Plant cells have structures such as a cell wall and chloroplasts that animal cells do not have.</p></div>
      <div className="cell-quiz-card glass-card"><span className="eyebrow">CHECK YOUR UNDERSTANDING</span><strong>Which organelle releases usable energy?</strong><button onClick={() => explore("mitochondria")}>Reveal the answer <ArrowUpRight size={13} /></button></div>
    </div>
  </div>;
}

function MathArena({ claimReward, progress }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(-1);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const question = quizQuestions[questionIndex];
  const correct = selected === question.answer;
  function submit() {
    if (selected < 0 || checked) return;
    setChecked(true);
    if (correct) setScore((s) => s + 1);
  }
  function next() {
    if (questionIndex === quizQuestions.length - 1) {
      setFinished(true);
      if (score >= 2) claimReward("math-arena:" + new Date().toDateString(), 50, "math");
      return;
    }
    setQuestionIndex((i) => i + 1);
    setSelected(-1);
    setChecked(false);
  }
  function restart() { setQuestionIndex(0); setSelected(-1); setChecked(false); setScore(0); setFinished(false); }
  return <div className="zone-content math-arena-layout"><div className="math-challenge-card glass-card"><div className="math-challenge-top"><span className="eyebrow">LEVEL 02 · THINKING GATE</span><span className="mini-badge">+50 XP REWARD</span></div>{!finished ? <><div className="math-gate-symbol">π</div><h2>Unlock the pattern.</h2><p>Take your time. Choose the answer that makes sense, then see why it works.</p><div className="math-progress-label"><span>QUESTION {questionIndex + 1} OF {quizQuestions.length}</span><span>{score} CORRECT</span></div><div className="math-progress-track"><i style={{ width: ((questionIndex + 1) / quizQuestions.length * 100) + "%" }} /></div><h3 className="math-question">{question.question}</h3><div className="math-answer-list">{question.choices.map((choice, index) => <button key={choice} className={"math-answer" + (selected === index ? " selected" : "") + (checked && index === question.answer ? " right-answer" : "") + (checked && selected === index && !correct ? " wrong-answer" : "")} onClick={() => { if (!checked) setSelected(index); }}><span>{String.fromCharCode(65 + index)}</span>{choice}<i>{checked && index === question.answer ? <CheckCircle2 size={17} /> : selected === index ? "●" : "○"}</i></button>)}</div>{checked && <div className={"answer-explanation " + (correct ? "good" : "try-again")}><strong>{correct ? "That's right! ✨" : "Let's learn from this."}</strong><p>{question.explanation}</p></div>}<div className="math-actions">{!checked ? <button className="button-primary" disabled={selected < 0} onClick={submit}>Check answer <ArrowRight size={15} /></button> : <button className="button-primary" onClick={next}>{questionIndex === quizQuestions.length - 1 ? "See my result" : "Next question"} <ArrowRight size={15} /></button>}</div></> : <div className="quiz-finished"><div className="finish-trophy"><Trophy size={38} /></div><span className="eyebrow">GATE COMPLETE</span><h2>{score} / {quizQuestions.length} correct</h2><p>{score === 3 ? "Brilliant work! You mastered every question." : "Good effort. Review the explanations and give it another try."}</p><small className="math-reward-note">{score < 2 ? "Get at least 2 correct answers to qualify for the 50 XP daily reward." : progress.claimedRewards?.["math-arena:" + new Date().toDateString()] ? "Your 50 XP daily reward has already been collected." : "You qualified for the 50 XP daily reward."}</small><button className="button-primary" onClick={restart}><RotateCcw size={15} /> Try again</button></div>}</div><div className="math-side-stack"><div className="math-tip-card glass-card"><div className="tip-icon"><Lightbulb size={18} /></div><span className="eyebrow">ALO'S STUDY TIP</span><h3>Don't rush the answer.</h3><p>Read the question twice. Identify what is known, what is missing, and which rule connects them.</p></div><div className="math-skill-card glass-card"><span className="eyebrow">YOUR LEARNING ACTIVITY</span><h3>Practice adds up.</h3><div className="math-practice-stats"><div><strong>{Math.max(0, progress.completedQuests - 8)}</strong><span>Quiz rewards collected</span></div><div><strong>{progress.lessonsCompleted}</strong><span>Lessons completed</span></div><div><strong>{progress.focusSessions || 0}</strong><span>Focus sessions finished</span></div></div><p className="math-practice-note">Your activity updates as you learn and practise across ShikhoAI.</p></div></div></div>;
}

function makeAloReply(text, language) {
  const q = text.toLowerCase().trim();
  const reply = (english, bangla) => language === "bn" ? bangla : english;
  const knowledgeCards = [
    {
      match: /\b(gravity|gravitational)\b|মাধ্যাকর্ষণ/,
      en: "Gravity is the attractive force between objects that have mass. Earth's gravity pulls objects toward its centre, which is why a ball falls when you let go. 🌍",
      bn: "মাধ্যাকর্ষণ হলো ভরযুক্ত বস্তুর মধ্যে আকর্ষণ বল। পৃথিবীর মাধ্যাকর্ষণ বস্তুকে তার কেন্দ্রের দিকে টানে, তাই হাত থেকে ছেড়ে দিলে বল নিচে পড়ে। 🌍"
    },
    {
      match: /\b(force|newton)\b|নিউটন|বল/,
      en: "Newton's second law is F = m × a. Rearranging gives a = F ÷ m. If a 4 kg object experiences a net force of 20 N, its acceleration is 5 m/s². You can change the force and mass in the Science Lab.",
      bn: "নিউটনের দ্বিতীয় সূত্র হলো F = m × a। তাই ত্বরণ, a = F ÷ m। ৪ কেজি বস্তুর উপর ২০ নিউটন নেট বল প্রয়োগ করলে ত্বরণ হবে ৫ m/s²। Science Lab-এ বল ও ভর পরিবর্তন করে পরীক্ষা করতে পারো।"
    },
    {
      match: /\b(fraction|fractions)\b|ভগ্নাংশ/,
      en: "A fraction represents part of a whole. In 1/4, the denominator 4 means the whole is divided into four equal parts, and the numerator 1 means we have one of them. 🍕",
      bn: "ভগ্নাংশ একটি সম্পূর্ণ অংশের কতটুকু বোঝায়। ১/৪-এ হর ৪ মানে সম্পূর্ণ অংশটি চারটি সমান ভাগে বিভক্ত, আর লব ১ মানে তার একটি ভাগ। 🍕"
    },
    {
      match: /\b(atom|atomic|proton|neutron|electron)\b|পরমাণু|প্রোটন|নিউট্রন|ইলেকট্রন/,
      en: "An atom has a tiny nucleus containing protons and usually neutrons. Electrons occupy the space around the nucleus. Protons are positive, neutrons are neutral, and electrons are negative. Try the Chemistry Lab to review atomic structure.",
      bn: "পরমাণুর কেন্দ্রে নিউক্লিয়াস থাকে, যেখানে প্রোটন ও সাধারণত নিউট্রন থাকে। নিউক্লিয়াসের চারপাশে ইলেকট্রন থাকে। প্রোটন ধনাত্মক, নিউট্রন আধানহীন এবং ইলেকট্রন ঋণাত্মক। Atomic structure শিখতে Chemistry Lab দেখতে পারো।"
    },
    {
      match: /\b(ionic|covalent|chemical bond|bonding)\b|রাসায়নিক বন্ধন|আয়নিক|সমযোজী/,
      en: "Atoms form chemical bonds through their electrons. In ionic bonding, electrons are transferred and oppositely charged ions attract. In covalent bonding, atoms share electron pairs. Sodium chloride is ionic; water contains covalent bonds.",
      bn: "ইলেকট্রনের মাধ্যমে পরমাণুর মধ্যে রাসায়নিক বন্ধন তৈরি হয়। আয়নিক বন্ধনে ইলেকট্রন স্থানান্তরিত হয় এবং বিপরীত আধানযুক্ত আয়ন আকর্ষণ করে। সমযোজী বন্ধনে পরমাণু ইলেকট্রন জোড়া ভাগাভাগি করে। NaCl আয়নিক, আর পানিতে সমযোজী বন্ধন থাকে।"
    },
    {
      match: /\b(acid|acids|base|bases|ph)\b|অম্ল|ক্ষার/,
      en: "The pH scale describes how acidic or alkaline an aqueous solution is. A pH below 7 is acidic, 7 is neutral, and above 7 is alkaline. For example, lemon juice is acidic while pure water is neutral.",
      bn: "pH স্কেল দিয়ে জলীয় দ্রবণ কতটা অম্লীয় বা ক্ষারীয় তা বোঝানো হয়। pH ৭-এর কম হলে অম্লীয়, ৭ হলে নিরপেক্ষ এবং ৭-এর বেশি হলে ক্ষারীয়। যেমন লেবুর রস অম্লীয়, আর বিশুদ্ধ পানি নিরপেক্ষ।"
    },
    {
      match: /\b(periodic table|atomic number|element)\b|পর্যায় সারণি|মৌল/,
      en: "The modern periodic table arranges elements by increasing atomic number. Atomic number is the number of protons in an atom. Elements in the same group often have similar chemical properties.",
      bn: "আধুনিক পর্যায় সারণিতে মৌলগুলো পারমাণবিক সংখ্যা বৃদ্ধির ক্রমে সাজানো থাকে। পারমাণবিক সংখ্যা হলো পরমাণুর প্রোটন সংখ্যা। একই গ্রুপের মৌলগুলোর রাসায়নিক ধর্ম প্রায়ই একই ধরনের হয়।"
    },
    {
      match: /\b(photosynthesis|chlorophyll)\b|সালোকসংশ্লেষ|ক্লোরোফিল/,
      en: "Photosynthesis is the process by which green plants use light energy to make glucose from carbon dioxide and water, releasing oxygen. Chlorophyll in chloroplasts absorbs the light.",
      bn: "সালোকসংশ্লেষ হলো এমন প্রক্রিয়া, যেখানে সবুজ উদ্ভিদ আলোর শক্তি ব্যবহার করে কার্বন ডাই-অক্সাইড ও পানি থেকে গ্লুকোজ তৈরি করে এবং অক্সিজেন ছাড়ে। ক্লোরোপ্লাস্টের ক্লোরোফিল আলো শোষণ করে।"
    },
    {
      match: /\b(osmosis|diffusion)\b|অভিস্রবণ|ব্যাপন/,
      en: "Diffusion is the net movement of particles from a region of higher concentration to lower concentration. Osmosis is the net movement of water through a selectively permeable membrane.",
      bn: "ব্যাপন হলো কণার বেশি ঘনত্বের স্থান থেকে কম ঘনত্বের স্থানে ছড়িয়ে পড়া। অভিস্রবণ হলো অর্ধভেদ্য ঝিল্লির মধ্য দিয়ে পানির নিট চলাচল।"
    },
    {
      match: /\b(mitochondria|mitochondrion|nucleus|ribosome|cell membrane|organelle)\b|মাইটোকন্ড্রিয়া|নিউক্লিয়াস|কোষ/,
      en: "A cell is the basic structural and functional unit of life. The nucleus stores most of the DNA, mitochondria release usable energy, ribosomes build proteins, and the cell membrane controls what enters and leaves. 🧬",
      bn: "কোষ হলো জীবদেহের গঠন ও কাজের মৌলিক একক। নিউক্লিয়াসে অধিকাংশ DNA থাকে, মাইটোকন্ড্রিয়া ব্যবহারযোগ্য শক্তি উৎপাদনে সাহায্য করে, রাইবোসোম প্রোটিন তৈরি করে এবং কোষঝিল্লি পদার্থের প্রবেশ ও বের হওয়া নিয়ন্ত্রণ করে। 🧬"
    },
    {
      match: /\b(percentage|percent|%|শতাংশ)\b|শতকরা/,
      en: "Percent means 'per hundred'. To find 15% of 200, convert 15% to 0.15 and multiply: 0.15 × 200 = 30. You can also calculate 10% and 5%, then add them.",
      bn: "শতকরা মানে প্রতি ১০০-তে কত। ২০০-এর ১৫% বের করতে ১৫% = ০.১৫ করে গুণ করো: ০.১৫ × ২০০ = ৩০। চাইলে ১০% ও ৫% আলাদা করে যোগ করতে পারো।"
    },
    {
      match: /\b(algebra|equation|solve for x)\b|বীজগণিত|সমীকরণ/,
      en: "To solve a linear equation, keep both sides balanced. For 3x + 5 = 17, subtract 5 from both sides to get 3x = 12, then divide by 3. So x = 4.",
      bn: "রৈখিক সমীকরণ সমাধান করতে দুই পাশের ভারসাম্য ঠিক রাখতে হয়। 3x + 5 = 17 হলে দুই পাশ থেকে ৫ বিয়োগ করে 3x = 12 পাই। এরপর ৩ দিয়ে ভাগ করলে x = 4।"
    },
    {
      match: /\b(ratio|proportion)\b|অনুপাত/,
      en: "A ratio compares quantities. If two numbers are in the ratio 2:3, there are 5 equal parts in total. If their sum is 25, each part is 5, so the numbers are 10 and 15.",
      bn: "অনুপাত দিয়ে দুই বা ততোধিক পরিমাণের তুলনা করা হয়। দুটি সংখ্যার অনুপাত ২:৩ হলে মোট সমান অংশ ৫টি। যোগফল ২৫ হলে প্রতিটি অংশ ৫, তাই সংখ্যা দুটি ১০ ও ১৫।"
    },
    {
      match: /\b(probability|chance)\b|সম্ভাবনা/,
      en: "Probability measures how likely an event is. For equally likely outcomes, probability = favourable outcomes ÷ total possible outcomes. A fair die has three even numbers out of six, so the chance of an even number is 3/6 = 1/2.",
      bn: "সম্ভাবনা দিয়ে কোনো ঘটনা ঘটার সুযোগ বোঝায়। সমান সম্ভাবনাযুক্ত ক্ষেত্রে সম্ভাবনা = অনুকূল ফলাফল ÷ মোট ফলাফল। একটি ছক্কায় জোড় সংখ্যা ৩টি, মোট সংখ্যা ৬টি; তাই সম্ভাবনা ৩/৬ = ১/২।"
    },
    {
      match: /\b(triangle|area|geometry)\b|ত্রিভুজ|ক্ষেত্রফল|জ্যামিতি/,
      en: "The area of a triangle is half its base multiplied by its perpendicular height: A = ½ × b × h. With a 10 cm base and 6 cm height, the area is 30 cm².",
      bn: "ত্রিভুজের ক্ষেত্রফল = ১/২ × ভূমি × লম্ব উচ্চতা। ভূমি ১০ সেমি এবং উচ্চতা ৬ সেমি হলে ক্ষেত্রফল = ১/২ × ১০ × ৬ = ৩০ বর্গ সেমি।"
    },
    {
      match: /\b(grammar|tense|noun|verb|subject verb)\b|ব্যাকরণ|কাল|বিশেষ্য|ক্রিয়া/,
      en: "Grammar explains how words work together in sentences. A noun names a person, place, thing or idea; a verb expresses an action or state. In the present simple, we say 'She goes' but 'They go'.",
      bn: "ব্যাকরণ শেখায় কীভাবে শব্দ মিলে বাক্য তৈরি করে। বিশেষ্য ব্যক্তি, স্থান, বস্তু বা ধারণার নাম বোঝায়; ক্রিয়া কাজ বা অবস্থা বোঝায়। Present simple-এ 'She goes' কিন্তু 'They go' বলা হয়।"
    },
    {
      match: /\b(vocabulary|synonym|antonym|word meaning)\b|শব্দভাণ্ডার|সমার্থক|বিপরীত শব্দ/,
      en: "Vocabulary is the set of words you understand and use. Learn a word with its meaning and an example. For instance, 'concise' means brief but clear; a synonym is 'succinct'.",
      bn: "Vocabulary হলো তোমার জানা ও ব্যবহার করা শব্দের ভাণ্ডার। একটি শব্দ তার অর্থ ও উদাহরণসহ শেখো। যেমন 'concise' মানে সংক্ষিপ্ত কিন্তু স্পষ্ট; এর কাছাকাছি অর্থের শব্দ 'succinct'।"
    },
    {
      match: /\b(reading comprehension|main idea|inference)\b|মূলভাব|অনুধাবন/,
      en: "For reading comprehension, identify the main idea first, then look for details that support it. An inference is a conclusion you make from clues in the passage, not just a guess.",
      bn: "Reading comprehension-এ প্রথমে লেখার মূলভাব খুঁজে বের করো, তারপর সেটিকে সমর্থন করে এমন তথ্য দেখো। Inference হলো লেখার সূত্র থেকে যুক্তিসংগত সিদ্ধান্ত নেওয়া, শুধু অনুমান নয়।"
    },
    {
      match: /\b(paragraph|writing|topic sentence)\b|অনুচ্ছেদ|লেখালেখি/,
      en: "A clear paragraph usually develops one main idea. Start with a topic sentence, add relevant reasons or examples, and finish with a closing sentence. Keep unrelated ideas in separate paragraphs.",
      bn: "একটি ভালো অনুচ্ছেদে সাধারণত একটি মূলভাব থাকে। Topic sentence দিয়ে শুরু করো, প্রাসঙ্গিক কারণ বা উদাহরণ যোগ করো, শেষে সমাপ্তিমূলক বাক্য লেখো। সম্পর্কহীন ভাব আলাদা অনুচ্ছেদে রাখো।"
    },
    {
      match: /\b(phishing|password|two.factor|2fa|cyber security)\b|ফিশিং|পাসওয়ার্ড|সাইবার নিরাপত্তা/,
      en: "Phishing is a trick that uses fake messages or websites to steal information. Be careful with urgent links, check the sender and website address, use unique passwords, and enable two-factor authentication.",
      bn: "Phishing হলো ভুয়া বার্তা বা ওয়েবসাইট দিয়ে তথ্য চুরি করার কৌশল। জরুরি বলে চাপ দেওয়া লিংক থেকে সাবধান থাকো, প্রেরক ও ওয়েবসাইটের ঠিকানা যাচাই করো, আলাদা পাসওয়ার্ড ব্যবহার করো এবং two-factor authentication চালু রাখো।"
    },
    {
      match: /\b(dns|domain name|ip address|networking)\b|ডিএনএস|আইপি ঠিকানা/,
      en: "DNS stands for Domain Name System. It helps translate a domain name such as example.com into an IP address so a device can find the correct internet service.",
      bn: "DNS-এর পূর্ণরূপ Domain Name System। এটি example.com-এর মতো ডোমেইন নামকে IP address-এ রূপান্তর করতে সাহায্য করে, যাতে ডিভাইস সঠিক ইন্টারনেট সার্ভিস খুঁজে পায়।"
    },
    {
      match: /\b(quiz|কুইজ)\b/,
      en: "Quick challenge! A 4 kg object experiences a net force of 20 N. What is its acceleration? Hint: use a = F ÷ m. You can test yourself in Quiz Galaxy.",
      bn: "ছোট্ট কুইজ! ৪ কেজি ভরের একটি বস্তুর উপর ২০ নিউটন নেট বল প্রয়োগ করা হলে ত্বরণ কত হবে? সূত্র: a = F ÷ m। Quiz Galaxy-তে নিজেকে যাচাই করতে পারো।"
    }
  ];
  const matched = knowledgeCards.find((card) => card.match.test(q));
  if (matched) return reply(matched.en, matched.bn);
  return reply(
    "That's a good question! 🌱 I can help with Physics, Biology, Chemistry, Mathematics, English and digital safety. Try asking about one concept, or tell me your class level and I'll break it into smaller steps. This prototype uses a local topic guide rather than a live AI model.",
    "দারুণ প্রশ্ন! 🌱 আমি পদার্থবিজ্ঞান, জীববিজ্ঞান, রসায়ন, গণিত, ইংরেজি ও ডিজিটাল নিরাপত্তার বিষয়ে সাহায্য করতে পারি। একটি নির্দিষ্ট বিষয় জিজ্ঞেস করো, অথবা তোমার ক্লাস বলো—আমি ধাপে ধাপে বুঝিয়ে দেব। এই প্রোটোটাইপে live AI model নয়, স্থানীয় topic guide ব্যবহার করা হয়েছে।"
  );
}

function MentorRoom() {
  const [language, setLanguage] = useState("en");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([{ from: "alo", text: "Hey, explorer! ✨ I'm Alo. Ask me about science, maths, English or digital skills. We can learn in বাংলা or English." }]);
  const [thinking, setThinking] = useState(false);
  const prompts = language === "bn" ? ["পরমাণু কী?", "pH স্কেল বোঝাও", "সালোকসংশ্লেষ কী?", "একটি কুইজ দাও"] : ["Explain an atom", "What is pH?", "Teach me photosynthesis", "Give me a quick quiz"];
  function send(text) {
    const clean = text.trim();
    if (!clean || thinking) return;
    setMessages((current) => [...current, { from: "you", text: clean }]);
    setDraft("");
    setThinking(true);
    window.setTimeout(() => {
      setMessages((current) => [...current, { from: "alo", text: makeAloReply(clean, language) }]);
      setThinking(false);
    }, 650);
  }
  return <div className="zone-content mentor-layout"><div className="mentor-welcome glass-card"><div className="mentor-orb"><div className="mentor-orb-core"><Sparkles size={43} /></div><i className="mentor-orbit orbit-one" /><i className="mentor-orbit orbit-two" /><span className="mentor-orb-star star-a">✦</span><span className="mentor-orb-star star-b">✧</span></div><span className="eyebrow">YOUR PERSONAL LEARNING COMPANION</span><h2>Meet Alo.</h2><p>A patient study buddy who makes complex ideas feel simple. Ask questions, request hints, or practise a concept together.</p><div className="mentor-capabilities"><span><Heart size={13} /> Patient explanations</span><span><Lightbulb size={13} /> Step-by-step hints</span><span><GraduationCap size={13} /> Study support</span></div><div className="prototype-note"><ShieldCheck size={14} /> Prototype preview: Alo uses local example responses. A live AI model is not connected yet.</div></div>
    <div className="chat-window glass-card"><div className="chat-header"><div className="chat-identity"><span className="chat-avatar"><Sparkles size={17} /></span><div><strong>Chat with Alo</strong><small><i /> READY TO EXPLORE</small></div></div><div className="language-switch"><button className={language === "bn" ? "active" : ""} onClick={() => setLanguage("bn")}>বাংলা</button><button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button></div></div><div className="chat-thread">{messages.map((message, index) => <motion.div className={"chat-bubble-row " + message.from} key={index} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><span className="chat-bubble-avatar">{message.from === "alo" ? <Sparkles size={13} /> : "E"}</span><div className="chat-bubble"><small>{message.from === "alo" ? "ALO" : "YOU"}</small><p>{message.text}</p></div></motion.div>)}{thinking && <div className="chat-bubble-row"><span className="chat-bubble-avatar"><Sparkles size={13} /></span><div className="typing-indicator"><i /><i /><i /></div></div>}</div><div className="quick-prompts">{prompts.map((prompt) => <button key={prompt} onClick={() => send(prompt)}>{prompt}</button>)}</div><form className="chat-composer" onSubmit={(e) => { e.preventDefault(); send(draft); }}><input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={language === "bn" ? "যেকোনো প্রশ্ন করো..." : "Ask anything you're curious about..."} /><button type="submit" disabled={!draft.trim() || thinking} aria-label="Send message"><Send size={16} /></button></form><div className="chat-footer-note"><LockKeyhole size={11} /> Your demo conversation stays in this browser session.</div></div></div>;
}



const subjectModules = {
  chemistry: {
    title: "Chemistry Lab", eyebrow: "MATTER · MOLECULES · REACTIONS",
    heading: "Understand what everything is made of.",
    intro: "Explore the tiny building blocks of matter and see how they combine, change and react.",
    color: "orange", symbol: "⚗",
    topics: [
      { id:"atoms",title:"Atomic structure",level:"FOUNDATION",time:"8 min",description:"Learn how protons, neutrons and electrons are arranged inside an atom.",outcome:"Identify the three main subatomic particles and describe their charges.",tip:"Think of the nucleus as the compact centre, with electrons occupying the space around it.",lesson:"All matter is made of atoms. An atom has a tiny central nucleus containing protons and neutrons. Electrons occupy the space around the nucleus.",keyPoints:["Protons have a positive (+1) charge.","Neutrons have no electrical charge.","Electrons have a negative (−1) charge and very little mass compared with protons and neutrons."],example:"A neutral carbon atom has 6 protons and 6 electrons. Its most common form has 6 neutrons.",question:"Which subatomic particle has a negative charge?",options:["Proton","Neutron","Electron","Nucleus"],answer:2,explanation:"Electrons carry a negative charge. Protons are positive and neutrons are neutral."},
      { id:"bonding",title:"Chemical bonding",level:"CORE CONCEPT",time:"10 min",description:"See why atoms share or transfer electrons to form chemical bonds.",outcome:"Distinguish ionic and covalent bonding using simple examples.",tip:"Track what happens to the outermost electrons. Are they shared or transferred?",lesson:"Atoms form chemical bonds to reach more stable electron arrangements. In ionic bonding, electrons transfer from one atom to another. In covalent bonding, atoms share pairs of electrons.",keyPoints:["Ionic bonding involves electron transfer and attraction between oppositely charged ions.","Covalent bonding involves shared electron pairs.","Sodium chloride (NaCl) is ionic; water (H₂O) has covalent bonds."],example:"Sodium transfers one electron to chlorine. This forms Na⁺ and Cl⁻ ions, which attract each other.",question:"What happens to electrons in a covalent bond?",options:["They are shared","They are destroyed","They become protons","They are always transferred completely"],answer:0,explanation:"Covalent bonds form when atoms share pairs of electrons."},
      { id:"acids",title:"Acids and bases",level:"EVERYDAY CHEMISTRY",time:"9 min",description:"Compare acids and bases and understand what the pH scale tells us.",outcome:"Classify common substances and interpret a basic pH scale.",tip:"A pH below 7 is acidic, 7 is neutral, and above 7 is alkaline.",lesson:"The pH scale describes how acidic or alkaline an aqueous solution is. The common school-level scale runs from 0 to 14.",keyPoints:["pH below 7: acidic.","pH equal to 7: neutral, like pure water at room temperature.","pH above 7: alkaline (basic)."],example:"Lemon juice is acidic. Pure water is neutral. A typical soap solution is alkaline.",question:"A solution has a pH of 3. How should it be classified?",options:["Alkaline","Neutral","Acidic","A metal"],answer:2,explanation:"A pH below 7 indicates an acidic solution."},
      { id:"periodic",title:"Periodic table",level:"PATTERNS",time:"12 min",description:"Read element symbols and discover how the periodic table organises elements.",outcome:"Find an element by its symbol and identify its group and period.",tip:"Elements in the same group often share similar chemical properties.",lesson:"The periodic table arranges elements by increasing atomic number. Rows are called periods and columns are called groups.",keyPoints:["Atomic number equals the number of protons in an atom.","Elements in the same group often have similar chemical properties.","The period number tells you which main energy level is occupied in the simplified shell model."],example:"Sodium has the symbol Na and atomic number 11. It is in Group 1 and Period 3.",question:"What determines an element's position by order in the periodic table?",options:["Its colour","Its atomic number","Its melting point only","Its state at room temperature"],answer:1,explanation:"The modern periodic table is arranged in increasing atomic number."}
    ]
  },
  english: {
    title:"English Studio",eyebrow:"WORDS · GRAMMAR · COMMUNICATION",
    heading:"Make every word work for you.",
    intro:"Strengthen your English through practical vocabulary, clear grammar, reading and writing activities.",
    color:"cyan",symbol:"Aa",
    topics:[
      {id:"vocabulary",title:"Vocabulary builder",level:"WORD POWER",time:"7 min",description:"Learn useful words through meaning, context and example sentences.",outcome:"Choose a word that fits the meaning and context of a sentence.",tip:"Learn a new word inside a sentence. Context makes it easier to remember.",lesson:"Vocabulary is the set of words you understand and use. A strong vocabulary helps you express ideas precisely. Learn a word with its meaning, word form and an example sentence.",keyPoints:["Use context clues to infer a word's meaning.","Notice synonyms (similar meanings) and antonyms (opposite meanings).","Practise new words in your own sentences."],example:"'The instructions were concise.' Concise means brief but clear.",question:"Choose the best word: The glass vase is very ___, so handle it carefully.",options:["Fragile","Enormous","Noisy","Ancient"],answer:0,explanation:"Fragile means easily broken, which fits the context of handling a glass vase carefully."},
      {id:"grammar",title:"Grammar essentials",level:"SENTENCE SKILLS",time:"10 min",description:"Practise parts of speech, tenses and sentence structure.",outcome:"Recognise the role of words and choose grammatically correct sentences.",tip:"Find the subject and main verb first. They form the core of most sentences.",lesson:"Grammar describes how words are organised into meaningful sentences. A basic sentence often has a subject and a verb. Tense shows when an action happens.",keyPoints:["A noun names a person, place, thing or idea.","A verb expresses an action or state.","Use the present simple for habits and general facts; use the past simple for completed past actions."],example:"'Mina reads every evening.' Mina is the subject, reads is the verb, and the sentence describes a habit.",question:"Which sentence is grammatically correct?",options:["She go to school every day.","She goes to school every day.","She going to school every day.","She gone to school every day."],answer:1,explanation:"With he, she or it in the present simple, the verb usually takes -s or -es: she goes."},
      {id:"reading",title:"Reading comprehension",level:"READ & UNDERSTAND",time:"9 min",description:"Read short passages and identify their main ideas and supporting details.",outcome:"Separate the central idea from examples and supporting information.",tip:"Read the question first, then look for evidence in the passage.",lesson:"Reading comprehension means understanding what a text says and how its details support the main idea. Use evidence from the passage rather than guessing.",keyPoints:["The main idea is the central point of a passage.","Supporting details explain, prove or illustrate the main idea.","An inference is a conclusion supported by clues in the text."],example:"Passage: 'Rafi waters the plants each morning. He removes dry leaves and checks the soil. His careful routine keeps the garden healthy.' Main idea: Rafi takes regular care of the garden.",question:"Read: 'The library extended its hours during exam week. Many students used the quiet study rooms in the evening.' What is the main idea?",options:["The library has colourful walls.","The library offered more study access during exam week.","Students dislike quiet rooms.","Exams were cancelled."],answer:1,explanation:"Both sentences describe the library providing extra access that students used during exam week."},
      {id:"writing",title:"Writing practice",level:"EXPRESS CLEARLY",time:"12 min",description:"Organise ideas into clear paragraphs with suitable vocabulary and punctuation.",outcome:"Write a focused paragraph with a topic sentence and supporting details.",tip:"Give each paragraph one main purpose. Then support it with relevant details.",lesson:"A clear paragraph develops one main idea. Start with a topic sentence, add relevant supporting details, and finish with a sentence that closes or connects the idea.",keyPoints:["Keep one main idea in each paragraph.","Use examples or reasons to support your point.","Check sentence boundaries, capital letters and punctuation."],example:"Topic sentence: 'Reading every day is a useful habit.' Supporting details can explain how reading builds vocabulary and improves concentration.",question:"Which is the strongest topic sentence for a paragraph about the benefits of exercise?",options:["Exercise is useful for physical and mental health.","Yesterday was Tuesday.","My shoes are blue.","Some people own bicycles."],answer:0,explanation:"The sentence clearly states one main idea that supporting details can explain."}
    ]
  }
};

function SubjectLanding({ subject, claimReward, progress }) {
  const config = subjectModules[subject];
  const [activeId, setActiveId] = useState(config.topics[0].id);
  const completed = progress.completedTopics?.[subject] || [];
  const [answer, setAnswer] = useState(null);
  const active = config.topics.find((topic) => topic.id === activeId) || config.topics[0];
  const isCorrect = answer === active.answer;
  function chooseTopic(id) { setActiveId(id); setAnswer(null); }
  function completeTopic() {
    if (!isCorrect || completed.includes(active.id)) return;
    claimReward("lesson:" + subject + ":" + active.id, 10, "lesson", (current) => ({
      completedTopics: {
        ...current.completedTopics,
        [subject]: [...new Set([...(current.completedTopics?.[subject] || []), active.id])]
      }
    }));
  }
  return <div className={"zone-content subject-hub " + subject + "-hub"}>
    <section className="subject-hub-hero glass-card">
      <div className="subject-hub-copy"><span className="eyebrow">{config.eyebrow}</span><h2>{config.heading}</h2><p>{config.intro}</p>
        <div className="subject-hub-progress"><span>{completed.length} OF {config.topics.length} TOPICS COMPLETED</span><i><em style={{ width:(completed.length/config.topics.length*100)+"%" }} /></i></div>
      </div>
      <div className={"subject-hub-art "+config.color}><span>{config.symbol}</span><i className="subject-orbit orbit-a" /><i className="subject-orbit orbit-b" /><b>EXPLORE · LEARN · APPLY</b></div>
    </section>
    <div className="subject-hub-grid">
      <section className="subject-topic-panel glass-card">
        <div className="section-title-row"><div><span className="eyebrow">YOUR LEARNING MODULES</span><h2>Choose a lesson</h2></div><span className="mini-badge">{completed.length}/{config.topics.length} DONE</span></div>
        <div className="subject-topic-list">
          {config.topics.map((topic,index)=><button type="button" key={topic.id} className={"subject-topic-option"+(active.id===topic.id?" active":"")+(completed.includes(topic.id)?" completed":"")} onClick={()=>chooseTopic(topic.id)}>
            <span className="subject-topic-number">{completed.includes(topic.id)?<Check size={15}/>:String(index+1).padStart(2,"0")}</span>
            <span className="subject-topic-copy"><small>{topic.level}</small><strong>{topic.title}</strong><em>{topic.time} · Interactive lesson</em></span><ChevronRight size={16}/>
          </button>)}
        </div>
      </section>
      <aside className="subject-hub-side">
        <motion.div className="subject-topic-detail glass-card" key={active.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
          <span className="eyebrow">LESSON {String(config.topics.findIndex((topic)=>topic.id===active.id)+1).padStart(2,"0")} · {active.level}</span>
          <div className={"subject-detail-symbol "+config.color}>{config.symbol}</div>
          <span className="subject-detail-kicker">{active.time.toUpperCase()} · GUIDED LESSON</span>
          <h3>{active.title}</h3><p>{active.description}</p>
          <div className="subject-lesson-content"><h4>Learn the concept</h4><p>{active.lesson}</p><ul>{active.keyPoints.map((point,index)=><li key={index}>{point}</li>)}</ul><div className="subject-lesson-example"><strong>EXAMPLE</strong><p>{active.example}</p></div></div>
          <div className="subject-outcome"><span><Target size={14}/> QUICK CHECK</span><strong>{active.question}</strong>
            <div className="subject-answer-options">{active.options.map((option,index)=><button type="button" key={index} className={"subject-answer-option"+(answer===index?" selected":"")+(answer!==null&&index===active.answer?" correct":"")+(answer===index&& !isCorrect?" incorrect":"")} onClick={()=>setAnswer(index)} disabled={completed.includes(active.id)||isCorrect}>{String.fromCharCode(65+index)}. {option}</button>)}</div>
            {answer!==null&&<p className={"subject-answer-feedback"+(isCorrect?" correct":" incorrect")}>{isCorrect?"Correct. ":"Not quite. "}{active.explanation}</p>}
          </div>
          <button className="button-primary subject-complete-button" onClick={completeTopic} disabled={!isCorrect||completed.includes(active.id)}>{completed.includes(active.id)?<><Check size={15}/> Lesson completed</>:<>Complete lesson <Zap size={14}/> +10 XP</>}</button>
        </motion.div>
        <div className="subject-alo-tip glass-card"><div className="alo-mini-heading"><span className="alo-mini-avatar"><Sparkles size={15}/></span><div><strong>Alo's study tip</strong><small>YOUR LEARNING COMPANION</small></div><i/></div><p>{active.tip}</p></div>
      </aside>
    </div>
  </div>;
}
function Planetarium({ claimReward, progress, setView }) {
  const [selectedId, setSelectedId] = useState("earth");
  const visited = progress.visitedPlanets || ["earth"];
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const selected = PLANETS.find((planet) => planet.id === selectedId) || PLANETS[1];

  function visitPlanet(id) {
    setSelectedId(id);
    if (visited.includes(id)) return;
    claimReward("planet:" + id, 15, "planet", (current) => ({
      visitedPlanets: [...new Set([...(current.visitedPlanets || ["earth"]), id])]
    }));
  }

  return <div className="zone-content planetarium-layout">
    <div className="planetarium-intro glass-card">
      <div>
        <span className="eyebrow"><span className="live-dot" /> SOLAR SYSTEM EXPLORER</span>
        <h2>Our little corner of the universe.</h2>
        <p>Select a planet to explore its place in the Solar System.</p>
      </div>
      <div className="planetarium-intro-actions">
        <div className="planetarium-intro-badge"><Orbit size={18} /><span>{visited.length} / {PLANETS.length}<small>WORLDS EXPLORED</small></span></div>
      </div>
    </div>

    <div className="planetarium-main-grid">
      <section className="planetarium-stage-card glass-card">
        <div className="planetarium-stage-head">
          <div><span className="eyebrow">THE SOLAR SYSTEM</span><strong>Explore the planets</strong></div>
          <span className="planetarium-stage-hint">SELECT A PLANET</span>
        </div>
        <div className="planet-selector" aria-label="Choose a planet">
          {PLANETS.map((planet) => <button key={planet.id} type="button" className={selectedId === planet.id ? "active" : ""} style={{ "--planet-color": planet.color }} aria-pressed={selectedId === planet.id} onClick={() => visitPlanet(planet.id)}><span />{planet.name}{visited.includes(planet.id) && <Check size={12} />}</button>)}
        </div>
        <div className="planetarium-return-row">
          <button type="button" className="planetarium-back" onClick={() => setView("dashboard")}><ArrowLeft size={15} /> Back to Galaxy</button>
        </div>
        <div className="planetarium-stage">
          <div className="planetarium-stage-glow" />
          <div className="planetarium-stage-stars" />
          <PlanetariumScene selectedPlanet={selectedId} onSelect={visitPlanet} onPortalSelect={(id) => { visitPlanet(id); const destinationsByPlanet = { mercury: "science", venus: "chemistry", earth: "biology", mars: "challenge", jupiter: "math", saturn: "flashcards", uranus: "mentor", neptune: "english" }; setView(destinationsByPlanet[id] || "dashboard"); }} speed={speed} paused={paused} />
          <div className="planetarium-stage-caption"><span>NOT TO SCALE</span><span>INTERACTIVE MODEL · ORBIT SPEED SIMULATION</span></div>
        </div>
        <div className="planetarium-controls">
          <button className="planetarium-play" onClick={() => setPaused((value) => !value)}>{paused ? <Play size={14} /> : <Pause size={14} />}{paused ? "Resume orbits" : "Pause orbits"}</button>
          <div className="planet-speed-control"><label htmlFor="planet-speed">ORBIT SPEED</label><input id="planet-speed" type="range" min="0.3" max="2.5" step="0.1" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} /><strong>{speed.toFixed(1)}×</strong></div>
        </div>
      </section>

      <aside className="planetarium-detail-column">
        <motion.div className="planet-detail-card glass-card" key={selected.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="planet-detail-top"><span className="eyebrow">PLANET PROFILE</span><span className="planet-profile-index">0{PLANETS.findIndex((planet) => planet.id === selected.id) + 1} / {String(PLANETS.length).padStart(2, "0")}</span></div>
          <div className="planet-detail-orb" style={{ "--planet-color": selected.color }}><i /><b /></div>
          <span className="planet-detail-type">{selected.type}</span>
          <h3>{selected.name}</h3>
          <p className="planet-detail-subtitle">{selected.subtitle}</p>
          <p className="planet-detail-fact">{selected.fact}</p>
          <div className="planet-stats">
            <div><span>FROM THE SUN</span><strong>{selected.distance}</strong></div>
            <div><span>ONE ORBIT</span><strong>{selected.year}</strong></div>
          </div>
          <div className="planet-mission"><span><Target size={13} /> EXPLORER MISSION</span><p>{selected.mission}</p></div>
          <div className="planet-earned">{visited.includes(selected.id) ? <><CheckCircle2 size={14} /> WORLD DISCOVERED</> : <><Sparkles size={14} /> DISCOVER THIS WORLD · +15 XP</>}</div>
        </motion.div>
        <div className="planetarium-side-card glass-card">
          <span className="eyebrow">READY FOR A KNOWLEDGE CHECK?</span>
          <strong>Turn your space discoveries into XP.</strong>
          <p>Test your science knowledge in a timed challenge with hints and power-ups.</p>
          <button className="button-primary" onClick={() => setView("challenge")}>Enter Quiz Galaxy <Rocket size={15} /></button>
        </div>
      </aside>
    </div>
  </div>;
}

const quizBank = [
  { id: "p1", category: "physics", subject: "PHYSICS", level: "explorer", topic: "Units and forces", q: "Which quantity is measured in newtons (N)?", options: ["Mass", "Force", "Velocity", "Time"], answer: 1, why: "The newton (N) is the SI derived unit of force.", hint: "Think about the unit used in Newton's second law." },
  { id: "p2", category: "physics", subject: "PHYSICS", level: "explorer", topic: "Acceleration", q: "A 4 kg object experiences a net force of 20 N. What is its acceleration?", options: ["2 m/s²", "4 m/s²", "5 m/s²", "8 m/s²"], answer: 2, why: "Newton's second law gives a = F ÷ m = 20 ÷ 4 = 5 m/s².", hint: "Divide the net force by the mass." },
  { id: "b1", category: "biology", subject: "BIOLOGY", level: "explorer", topic: "Cell structure", q: "Which cell structure contains most of the genetic material in an animal cell?", options: ["Nucleus", "Cell membrane", "Cytoplasm", "Ribosome"], answer: 0, why: "The nucleus stores most of a eukaryotic cell's DNA.", hint: "It is often called the cell's control centre." },
  { id: "b2", category: "biology", subject: "BIOLOGY", level: "explorer", topic: "Cell organelles", q: "Which organelle releases much of the usable energy for a cell?", options: ["Vacuole", "Cell wall", "Mitochondrion", "Nucleus"], answer: 2, why: "Mitochondria carry out cellular respiration and release usable energy.", hint: "Its nickname is the powerhouse of the cell." },
  { id: "m1", category: "maths", subject: "MATHEMATICS", level: "explorer", topic: "Percentages", q: "What is 15% of 200?", options: ["15", "20", "30", "45"], answer: 2, why: "15% = 0.15, and 0.15 × 200 = 30.", hint: "Convert 15% into 0.15, then multiply." },
  { id: "m2", category: "maths", subject: "MATHEMATICS", level: "explorer", topic: "Linear equations", q: "Solve: 3x + 5 = 17.", options: ["x = 3", "x = 4", "x = 5", "x = 6"], answer: 1, why: "Subtract 5 to get 3x = 12, then divide by 3. So x = 4.", hint: "Undo addition first, then multiplication." },
  { id: "d1", category: "digital", subject: "DIGITAL SKILLS", level: "explorer", topic: "Online safety", q: "What is phishing?", options: ["A type of computer memory", "A trick to steal sensitive information", "A faster internet connection", "A file compression method"], answer: 1, why: "Phishing uses deceptive messages or websites to trick people into revealing information.", hint: "It often arrives as a fake message pretending to be trustworthy." },
  { id: "d2", category: "digital", subject: "DIGITAL SKILLS", level: "explorer", topic: "Web security", q: "What does the padlock in an HTTPS browser address mainly indicate?", options: ["The website is always honest", "The connection is encrypted", "The page has no advertisements", "The device has antivirus"], answer: 1, why: "HTTPS encrypts data sent between the browser and website. It does not guarantee that a site is trustworthy.", hint: "Think about protecting information while it travels." },

  { id: "p3", category: "physics", subject: "PHYSICS", level: "challenger", topic: "Newton's second law", q: "A 3 kg trolley is pushed with a net force of 18 N. What is its acceleration?", options: ["3 m/s²", "6 m/s²", "9 m/s²", "15 m/s²"], answer: 1, why: "a = F ÷ m = 18 ÷ 3 = 6 m/s².", hint: "Use a = F ÷ m." },
  { id: "p4", category: "physics", subject: "PHYSICS", level: "challenger", topic: "Acceleration", q: "A cyclist's velocity changes from 4 m/s to 16 m/s in 3 seconds. What is the average acceleration?", options: ["3 m/s²", "4 m/s²", "6 m/s²", "12 m/s²"], answer: 1, why: "a = (final velocity − initial velocity) ÷ time = (16 − 4) ÷ 3 = 4 m/s².", hint: "Find the change in velocity, then divide by time." },
  { id: "b3", category: "biology", subject: "BIOLOGY", level: "challenger", topic: "Plant cells", q: "Which organelle captures light energy for photosynthesis?", options: ["Mitochondrion", "Chloroplast", "Ribosome", "Nucleus"], answer: 1, why: "Chloroplasts contain chlorophyll and are the main site of photosynthesis in plant cells.", hint: "It contains the green pigment chlorophyll." },
  { id: "b4", category: "biology", subject: "BIOLOGY", level: "challenger", topic: "Protein synthesis", q: "What is the main job of a ribosome?", options: ["Store water", "Build proteins", "Control entry to the cell", "Store DNA"], answer: 1, why: "Ribosomes translate messenger RNA instructions to assemble proteins.", hint: "Think of the cell's tiny protein factory." },
  { id: "m3", category: "maths", subject: "MATHEMATICS", level: "challenger", topic: "Geometry", q: "A triangle has a base of 10 cm and a height of 6 cm. What is its area?", options: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"], answer: 1, why: "Area = ½ × base × height = ½ × 10 × 6 = 30 cm².", hint: "Use half of base multiplied by height." },
  { id: "m4", category: "maths", subject: "MATHEMATICS", level: "challenger", topic: "Ratio", q: "Two numbers are in the ratio 2:3 and add up to 25. What is the smaller number?", options: ["5", "10", "12", "15"], answer: 1, why: "There are 5 equal parts. Each part is 25 ÷ 5 = 5, so the smaller number is 2 × 5 = 10.", hint: "Add the ratio parts before finding one part." },
  { id: "d3", category: "digital", subject: "DIGITAL SKILLS", level: "challenger", topic: "Account security", q: "What is the main purpose of two-factor authentication (2FA)?", options: ["Make a password shorter", "Add a second proof of identity", "Increase download speed", "Hide browser history"], answer: 1, why: "2FA adds another verification step, so a password alone is not enough to access an account.", hint: "It combines two different kinds of proof." },
  { id: "d4", category: "digital", subject: "DIGITAL SKILLS", level: "challenger", topic: "Networking", q: "What does DNS mainly do?", options: ["Translate domain names into IP addresses", "Encrypt every file on a computer", "Create website designs", "Increase screen resolution"], answer: 0, why: "The Domain Name System helps devices find services by translating domain names into IP addresses.", hint: "It works like an address book for the internet." },

  { id: "p5", category: "physics", subject: "PHYSICS", level: "master", topic: "Momentum", q: "A 2 kg object speeds up from rest to 8 m/s. What is its change in momentum?", options: ["4 kg·m/s", "8 kg·m/s", "16 kg·m/s", "32 kg·m/s"], answer: 2, why: "Change in momentum = m(v − u) = 2 × (8 − 0) = 16 kg·m/s.", hint: "Momentum equals mass multiplied by velocity." },
  { id: "p6", category: "physics", subject: "PHYSICS", level: "master", topic: "Work and energy", q: "A 10 N force moves an object 3 m in the same direction as the force. How much work is done?", options: ["3 J", "10 J", "13 J", "30 J"], answer: 3, why: "Work = force × displacement in the direction of the force = 10 × 3 = 30 J.", hint: "For a force in the direction of motion, W = F × d." },
  { id: "b5", category: "biology", subject: "BIOLOGY", level: "master", topic: "Genetics", q: "In DNA, which base normally pairs with adenine?", options: ["Cytosine", "Guanine", "Thymine", "Uracil"], answer: 2, why: "In DNA, adenine pairs with thymine; cytosine pairs with guanine.", hint: "Remember the DNA pairs A–T and C–G." },
  { id: "b6", category: "biology", subject: "BIOLOGY", level: "master", topic: "Cell transport", q: "What is osmosis?", options: ["Movement of water across a selectively permeable membrane", "Production of proteins", "Breakdown of glucose", "Movement of oxygen by active transport"], answer: 0, why: "Osmosis is the net movement of water through a selectively permeable membrane from higher water potential to lower water potential.", hint: "It is a special type of diffusion involving water." },
  { id: "m5", category: "maths", subject: "MATHEMATICS", level: "master", topic: "Algebra", q: "If 2x + 3 = 17, what is the value of x?", options: ["5", "6", "7", "10"], answer: 2, why: "Subtract 3: 2x = 14. Divide by 2: x = 7.", hint: "Isolate the term containing x." },
  { id: "m6", category: "maths", subject: "MATHEMATICS", level: "master", topic: "Probability", q: "A fair six-sided die is rolled once. What is the probability of getting an even number?", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2, why: "The even outcomes are 2, 4 and 6: three favourable outcomes out of six, so 3/6 = 1/2.", hint: "Count the even faces, then divide by all possible faces." },
  { id: "d5", category: "digital", subject: "DIGITAL SKILLS", level: "master", topic: "Password safety", q: "Which is the strongest password practice?", options: ["Reuse one complex password everywhere", "Use a unique long password for each account", "Use your birthday with a symbol", "Share passwords with a friend"], answer: 1, why: "Unique, long passwords reduce the risk that one compromised account exposes others. A password manager can help.", hint: "Think about what happens if one website is breached." },
  { id: "d6", category: "digital", subject: "DIGITAL SKILLS", level: "master", topic: "Privacy", q: "Why should you check app permissions?", options: ["To give every app full access", "To limit access to data and features an app actually needs", "To make the phone battery larger", "To remove all software updates"], answer: 1, why: "Reviewing permissions helps limit unnecessary access to your location, camera, microphone and other data.", hint: "Only grant access that makes sense for the app's purpose." }
];

const quizCategories = [
  { id: "mixed", label: "Mixed universe", detail: "A little of everything", icon: Globe, color: "violet" },
  { id: "physics", label: "Physics", detail: "Forces, motion & energy", icon: Atom, color: "cyan" },
  { id: "biology", label: "Biology", detail: "Cells, life & genetics", icon: Microscope, color: "green" },
  { id: "maths", label: "Mathematics", detail: "Logic, numbers & patterns", icon: Brain, color: "orange" },
  { id: "digital", label: "Digital skills", detail: "Internet & cyber safety", icon: ShieldCheck, color: "pink" }
];

const quizDifficulties = [
  { id: "explorer", label: "Explorer", detail: "Warm up", reward: "20 XP / correct" },
  { id: "challenger", label: "Challenger", detail: "Think deeper", reward: "30 XP / correct" },
  { id: "master", label: "Mastermind", detail: "Prove your mastery", reward: "40 XP / correct" }
];

function ChallengeZone({ claimReward, progress }) {
  const [category, setCategory] = useState("mixed");
  const [difficulty, setDifficulty] = useState("explorer");
  const [runId, setRunId] = useState(0);
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(-1);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(25);
  const [answers, setAnswers] = useState([]);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const [fiftyUsed, setFiftyUsed] = useState(false);
  const [hiddenOptions, setHiddenOptions] = useState([]);
  const [rewardAwarded, setRewardAwarded] = useState(null);
  const [bestScores, setBestScores] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem("shikho-quiz-best-v2") || "null");
      if (saved && typeof saved === "object" && !Array.isArray(saved)) return saved;
    } catch {}
    const legacyBest = Number(window.localStorage.getItem("shikho-quiz-best") || 0);
    return legacyBest > 0 ? { "mixed:explorer": legacyBest } : {};
  });
  const bestKey = category + ":" + difficulty;
  const bestScore = Number(bestScores[bestKey] || 0);

  const questions = useMemo(() => {
    const pool = quizBank.filter((question) => question.level === difficulty && (category === "mixed" || question.category === category));
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, category === "mixed" ? 5 : 2);
  }, [category, difficulty, runId]);
  const current = questions[index];

  useEffect(() => {
    if (!started || finished || answered) return undefined;
    if (secondsLeft <= 0) {
      setAnswered(true);
      setAnswers((currentAnswers) => [...currentAnswers, { question: current, selected: -1, correct: false, timedOut: true }]);
      setCombo(0);
      return undefined;
    }
    const timer = window.setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [started, finished, answered, secondsLeft, index, current]);

  function startQuiz() {
    setRunId((value) => value + 1);
    setIndex(0); setChoice(-1); setAnswered(false); setScore(0); setFinished(false);
    setSecondsLeft(25); setAnswers([]); setCombo(0); setBestCombo(0);
    setHintOpen(false); setFiftyUsed(false); setHiddenOptions([]);
    setRewardAwarded(null);
    setStarted(true);
  }

  function submitAnswer() {
    if (choice < 0 || answered || !current) return;
    const correct = choice === current.answer;
    setAnswered(true);
    setAnswers((currentAnswers) => [...currentAnswers, { question: current, selected: choice, correct, timedOut: false }]);
    if (correct) {
      setScore((value) => value + 1);
      setCombo((value) => {
        const nextCombo = value + 1;
        setBestCombo((best) => Math.max(best, nextCombo));
        return nextCombo;
      });
    } else {
      setCombo(0);
    }
  }

  function nextQuestion() {
    if (index >= questions.length - 1) {
      setFinished(true);
      const earned = 15 + score * (difficulty === "master" ? 40 : difficulty === "challenger" ? 30 : 20) + (score === questions.length ? 30 : 0);
      const rewardKey = "quiz:" + category + ":" + difficulty + ":" + new Date().toDateString();
      setRewardAwarded(claimReward(rewardKey, earned, "quest"));
      if (score > bestScore) {
        const nextBestScores = { ...bestScores, [bestKey]: score };
        setBestScores(nextBestScores);
        window.localStorage.setItem("shikho-quiz-best-v2", JSON.stringify(nextBestScores));
      }
      return;
    }
    setIndex((value) => value + 1);
    setChoice(-1); setAnswered(false); setSecondsLeft(25);
    setHintOpen(false); setHiddenOptions([]);
  }

  function useFiftyFifty() {
    if (fiftyUsed || answered || !current) return;
    const wrongOptions = current.options.map((_, optionIndex) => optionIndex).filter((optionIndex) => optionIndex !== current.answer);
    for (let i = wrongOptions.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [wrongOptions[i], wrongOptions[j]] = [wrongOptions[j], wrongOptions[i]];
    }
    setHiddenOptions(wrongOptions.slice(0, 2));
    setFiftyUsed(true);
  }

  function resetQuiz() {
    setStarted(false); setFinished(false); setIndex(0); setChoice(-1); setAnswered(false);
    setScore(0); setAnswers([]); setSecondsLeft(25); setCombo(0); setBestCombo(0);
    setHintOpen(false); setFiftyUsed(false); setHiddenOptions([]);
    setRewardAwarded(null);
  }

  const categoryLabel = quizCategories.find((item) => item.id === category)?.label || "Mixed universe";
  const difficultyLabel = quizDifficulties.find((item) => item.id === difficulty)?.label || "Explorer";
  const accuracy = answers.length ? Math.round((score / answers.length) * 100) : 0;
  const earnedXp = 15 + score * (difficulty === "master" ? 40 : difficulty === "challenger" ? 30 : 20) + (score === questions.length ? 30 : 0);
  const questionLimit = category === "mixed" ? 5 : 2;
  const weakTopics = [...new Set(answers.filter((answer) => !answer.correct).map((answer) => answer.question.topic))];

  return <div className="zone-content quiz-galaxy-layout">
    <div className="quiz-galaxy-banner glass-card">
      <div className="quiz-galaxy-banner-copy">
        <span className="eyebrow"><span className="live-dot" /> THE KNOWLEDGE ARENA</span>
        <h2>Enter the Quiz Galaxy.</h2>
        <p>Pick a world, choose your difficulty, and power up your knowledge. Every correct answer moves you forward.</p>
        <div className="quiz-galaxy-banner-stats"><span><Zap size={13} /> XP rewards</span><span><Clock3 size={13} /> 25 sec / question</span><span><Medal size={13} /> Mastery streaks</span></div>
      </div>
      <div className="quiz-galaxy-art"><div className="quiz-galaxy-orbit orbit-one" /><div className="quiz-galaxy-orbit orbit-two" /><div className="quiz-galaxy-planet"><i /><b /></div><span className="quiz-galaxy-star star-one">✦</span><span className="quiz-galaxy-star star-two">✧</span><span className="quiz-galaxy-star star-three">✦</span></div>
    </div>

    {!started ? <div className="quiz-launch-grid">
      <section className="quiz-config-card glass-card">
        <div className="quiz-config-heading"><div><span className="eyebrow">MISSION SETUP</span><h3>Choose your challenge</h3></div><span className="mini-badge">BEST: {bestScore} / {questionLimit}</span></div>
        <span className="quiz-config-label">01 · SELECT A LEARNING WORLD</span>
        <div className="quiz-category-grid">
          {quizCategories.map((item) => {
            const Icon = item.icon;
            return <button key={item.id} className={"quiz-category-option " + item.color + (category === item.id ? " active" : "")} onClick={() => setCategory(item.id)}><span><Icon size={19} /></span><strong>{item.label}</strong><small>{item.detail}</small>{category === item.id && <CheckCircle2 size={15} className="quiz-selected-check" />}</button>;
          })}
        </div>
        <span className="quiz-config-label">02 · SET YOUR DIFFICULTY</span>
        <div className="quiz-difficulty-grid">
          {quizDifficulties.map((item, i) => <button key={item.id} className={difficulty === item.id ? "active" : ""} onClick={() => setDifficulty(item.id)}><span className={"difficulty-gem gem-" + i}>{i === 0 ? "✦" : i === 1 ? "✧" : "★"}</span><strong>{item.label}</strong><small>{item.detail}</small><em>{item.reward}</em></button>)}
        </div>
        <div className="quiz-launch-footer"><div><strong>{category === "mixed" ? "5" : "2"} questions</strong><small>{categoryLabel} · {difficultyLabel} mode</small></div><button className="button-primary" onClick={startQuiz}>Launch challenge <Rocket size={16} /></button></div>
      </section>
      <aside className="quiz-side-stack">
        <div className="quiz-powerup-card glass-card"><span className="eyebrow">YOUR POWER-UPS</span><div><span className="powerup-icon"><Lightbulb size={16} /></span><p><strong>Smart hint</strong><small>Get a clue when a question gets tricky.</small></p></div><div><span className="powerup-icon cyan"><Zap size={16} /></span><p><strong>50:50 boost</strong><small>Remove two incorrect options once per run.</small></p></div><div><span className="powerup-icon pink"><Flame size={16} /></span><p><strong>Combo streak</strong><small>Keep answering correctly to build your streak.</small></p></div></div>
        <div className="quiz-demo-board glass-card"><div><span className="eyebrow">GALAXY LEAGUE</span><span className="mini-badge">LOCAL DEMO</span></div><h3>Today's explorers</h3>{[{name:"Nova",xp:"980 XP",rank:"01"},{name:"Orbit",xp:"840 XP",rank:"02"},{name:"Pixel",xp:"720 XP",rank:"03"}].map((player) => <div className="demo-player" key={player.rank}><span>{player.rank}</span><strong>{player.name}</strong><small>{player.xp}</small></div>)}<p>Sample scores for the prototype — not live player rankings.</p></div>
      </aside>
    </div> : !finished ? <div className="quiz-active-grid">
      <section className="quiz-arena-card glass-card">
        <div className="quiz-arena-top"><span>QUESTION {index + 1} <i>/ {questions.length}</i></span><span className={"quiz-countdown" + (secondsLeft <= 7 ? " urgent" : "")}><Clock3 size={14} /> 00:{String(secondsLeft).padStart(2, "0")}</span></div>
        <div className="quiz-arena-progress"><i style={{ width: ((index + 1) / questions.length * 100) + "%" }} /></div>
        <div className="quiz-arena-meta"><span>{current.subject}</span><span>{difficultyLabel.toUpperCase()}</span><span className="quiz-combo"><Flame size={12} /> {combo} COMBO</span></div>
        <h3>{current.q}</h3>
        <div className="quiz-answer-grid">
          {current.options.map((option, optionIndex) => {
            const isHidden = hiddenOptions.includes(optionIndex);
            const isCorrect = answered && optionIndex === current.answer;
            const isWrong = answered && choice === optionIndex && choice !== current.answer;
            return <button key={option} className={"quiz-answer-option" + (choice === optionIndex ? " selected" : "") + (isCorrect ? " correct" : "") + (isWrong ? " incorrect" : "")} disabled={answered || isHidden} onClick={() => setChoice(optionIndex)} style={{ opacity: isHidden ? 0.16 : 1 }}><span>{String.fromCharCode(65 + optionIndex)}</span><strong>{isHidden ? "Option removed" : option}</strong><i>{isCorrect ? <CheckCircle2 size={17} /> : isWrong ? <X size={17} /> : choice === optionIndex ? "●" : "○"}</i></button>;
          })}
        </div>
        <div className="quiz-tool-row"><button onClick={() => setHintOpen((value) => !value)} disabled={hintOpen || answered}><Lightbulb size={14} /> {hintOpen ? "Hint revealed" : "Show a hint"}</button><button onClick={useFiftyFifty} disabled={fiftyUsed || answered}><Zap size={14} /> {fiftyUsed ? "50:50 used" : "50:50 boost"}</button></div>
        {hintOpen && <div className="quiz-hint-box"><Lightbulb size={14} /><span>{current.hint}</span></div>}
        {answered && <div className={"quiz-answer-feedback " + (answers[answers.length - 1]?.correct ? "success" : "try-again")}><strong>{answers[answers.length - 1]?.timedOut ? "Time's up — keep going!" : answers[answers.length - 1]?.correct ? "Brilliant! Correct answer." : "Good attempt. Learn from this one."}</strong><p>{current.why}</p></div>}
        <div className="quiz-arena-footer"><span>{score} correct · {answers.length} attempted</span>{!answered ? <button className="button-primary" onClick={submitAnswer} disabled={choice < 0}>Lock answer <ArrowRight size={15} /></button> : <button className="button-primary" onClick={nextQuestion}>{index === questions.length - 1 ? "See my results" : "Next question"} <ArrowRight size={15} /></button>}</div>
      </section>
      <aside className="quiz-side-stack">
        <div className="quiz-live-stats glass-card"><span className="eyebrow">YOUR RUN</span><div><strong>{score}</strong><small>CORRECT</small></div><div><strong>{combo}×</strong><small>CURRENT COMBO</small></div><div><strong>{bestCombo}×</strong><small>BEST COMBO</small></div><div className="quiz-run-xp"><Zap size={14} /><span>Earn up to <b>{questions.length * (difficulty === "master" ? 40 : difficulty === "challenger" ? 30 : 20) + 45} XP</b></span></div></div>
        <div className="quiz-side-tip glass-card"><span className="eyebrow">ALO'S TIP</span><div><Sparkles size={18} /><strong>Think it through.</strong></div><p>Read every option before locking your answer. A clear reason is better than a lucky guess.</p><span className="quiz-subject-chip">{categoryLabel.toUpperCase()}</span></div>
      </aside>
    </div> : <div className="quiz-results-card glass-card">
      <div className="quiz-result-orb"><Medal size={42} /></div>
      <span className="eyebrow">CHALLENGE COMPLETE · {difficultyLabel.toUpperCase()}</span>
      <h2>{score} / {questions.length} correct</h2>
      <p>{accuracy >= 80 ? "Outstanding work, explorer. Your knowledge is reaching a new orbit." : accuracy >= 50 ? "Nice effort. Review the tricky concepts and take another run." : "Every attempt teaches you something. Let's strengthen the foundations."}</p>
      <div className="quiz-result-metrics"><div><strong>{accuracy}%</strong><small>ACCURACY</small></div><div><strong>{bestCombo}×</strong><small>BEST COMBO</small></div><div><strong>{rewardAwarded ? "+" + earnedXp : "—"}</strong><small>{rewardAwarded ? "XP EARNED" : "DAILY REWARD CLAIMED"}</small></div></div>
      <div className="quiz-result-recommendation"><span><Lightbulb size={15} /> YOUR NEXT STEP</span><strong>{weakTopics.length ? "Revisit: " + weakTopics.slice(0, 2).join(" and ") : "Try a harder difficulty next!"}</strong><small>{weakTopics.length ? "A focused review of these topics can help you improve your next score." : "You cleared this challenge. Raise the difficulty to keep growing."}</small></div>
      <div className="quiz-review"><div className="quiz-review-heading"><strong>Answer review</strong><small>{answers.filter((answer) => answer.correct).length} correct · {answers.filter((answer) => !answer.correct).length} to revisit</small></div>{answers.map((answer, answerIndex) => <div className="quiz-review-row" key={answer.question.id}><span className={answer.correct ? "review-mark correct" : "review-mark wrong"}>{answer.correct ? <Check size={13} /> : <X size={13} />}</span><div><strong>{answer.question.q}</strong><small>{answer.correct ? "Correct" : "Answer: " + answer.question.options[answer.question.answer]}</small></div></div>)}</div>
      <div className="quiz-result-actions"><button className="button-ghost" onClick={resetQuiz}><RotateCcw size={14} /> Change mission</button><button className="button-primary" onClick={startQuiz}>Play again <Rocket size={15} /></button></div>
    </div>}
    <div className="quest-stats-row"><div><Flame size={17} /><span><strong>{progress.streak} days</strong><small>Current streak</small></span></div><div><Trophy size={17} /><span><strong>{progress.completedQuests}</strong><small>Quests completed</small></span></div><div><Zap size={17} /><span><strong>{progress.xp.toLocaleString()} XP</strong><small>Total experience</small></span></div></div>
  </div>;
}

function Flashcards({ claimReward, progress }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const known = progress.knownFlashcards || [];
  const card = flashcards[index];
  function markKnown() {
    if (!known.includes(card.front)) {
      claimReward("flashcard:" + card.front, 10, "flashcard", (current) => ({
        knownFlashcards: [...new Set([...(current.knownFlashcards || []), card.front])]
      }));
    }
    next();
  }
  function next() { setIndex((i) => (i + 1) % flashcards.length); setFlipped(false); }
  function previous() { setIndex((i) => (i - 1 + flashcards.length) % flashcards.length); setFlipped(false); }
  return <div className="zone-content flashcard-layout"><div className="flashcard-intro glass-card"><div className="flash-garden-art"><div className="garden-orbit" /><div className="garden-flower">✿</div><span className="garden-spark spark-one">✦</span><span className="garden-spark spark-two">✧</span></div><span className="eyebrow">SMART REVISION SPACE</span><h2>Grow what you know.</h2><p>Active recall helps you remember ideas longer. Flip a card, try to explain it, then mark what you've mastered.</p><div className="flash-stats"><div><strong>{known.length} / {flashcards.length}</strong><small>CARDS MASTERED</small></div><div><strong>{Math.round(known.length / flashcards.length * 100)}%</strong><small>DECK PROGRESS</small></div></div><div className="flash-progress"><i style={{ width: (known.length / flashcards.length * 100) + "%" }} /></div></div>
    <div className="flash-study"><div className="flash-study-head"><div><span className="eyebrow">FOUNDATION DECK</span><h3>Core concepts</h3></div><span className="mini-badge">{index + 1} OF {flashcards.length}</span></div><motion.button className={"flashcard " + (flipped ? "flipped" : "")} onClick={() => setFlipped(!flipped)} whileHover={{ y: -4 }}><AnimatePresence mode="wait"><motion.div className="flashcard-inner-content" key={flipped ? "back" : "front"} initial={{ opacity: 0, rotateY: -15 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: 15 }} transition={{ duration: .22 }}><span className="flashcard-category">{card.category}</span>{flipped ? <><strong className="flashcard-definition">{card.back}</strong><small className="tap-hint">TAP TO SEE TERM</small></> : <><strong className="flashcard-term">{card.front}</strong><small className="tap-hint">TAP TO REVEAL DEFINITION</small></>}</motion.div></AnimatePresence><span className="flashcard-corner"><Sparkles size={18} /></span></motion.button><div className="flash-controls"><button className="button-ghost" onClick={previous}><ArrowLeft size={15} /> Previous</button><button className="button-primary" onClick={markKnown}><Check size={15} /> I know this <Zap size={13} /></button><button className="flash-next" onClick={next} aria-label="Next card"><ArrowRight size={17} /></button></div><div className="flashcard-tip"><Lightbulb size={15} /><span>Say the definition in your own words before you flip the card. That's active recall!</span></div></div>
  </div>;
}

function FocusMode({ progress, claimReward }) {
  const [duration, setDuration] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    if (secondsLeft <= 0) {
      setRunning(false);
      setCompleted(true);
      const sessionNumber = (progress.focusSessions || 0) + 1;
      claimReward("focus-session:" + sessionNumber, 50, "focus", null, { minutes: duration });
      return undefined;
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [running, secondsLeft, claimReward, duration, progress.focusSessions]);
  const total = duration * 60;
  const percent = 1 - secondsLeft / total;
  const circumference = 2 * Math.PI * 104;
  const display = String(Math.floor(secondsLeft / 60)).padStart(2, "0") + ":" + String(secondsLeft % 60).padStart(2, "0");
  function chooseDuration(value) { if (running) return; setDuration(value); setSecondsLeft(value * 60); setCompleted(false); }
  function reset() { setRunning(false); setSecondsLeft(duration * 60); setCompleted(false); }
  return <div className="zone-content focus-layout"><div className="focus-main glass-card"><span className="eyebrow">DEEP WORK · DISTRACTION-FREE</span><h2>Make space to focus.</h2><p>One task. One session. Your future self will thank you.</p><div className="timer-wrap"><svg viewBox="0 0 240 240" className="timer-svg"><circle cx="120" cy="120" r="104" className="timer-track" /><motion.circle cx="120" cy="120" r="104" className="timer-progress" strokeDasharray={circumference} animate={{ strokeDashoffset: circumference * (1 - percent) }} transition={{ duration: .35 }} /></svg><div className="timer-center"><span>{completed ? "SESSION COMPLETE" : running ? "STAY IN THE FLOW" : "READY WHEN YOU ARE"}</span><strong>{display}</strong><small>{completed ? "You did it. +50 XP" : "FOCUS TIMER"}</small></div></div><div className="timer-presets">{[15, 25, 45].map((time) => <button key={time} className={duration === time ? "active" : ""} onClick={() => chooseDuration(time)}>{time} min</button>)}</div><div className="timer-actions"><button className="button-primary timer-main-button" onClick={() => { if (completed) reset(); else setRunning(!running); }}>{completed ? <><RotateCcw size={16} /> Start again</> : running ? <><Pause size={16} /> Pause session</> : <><Play size={16} fill="currentColor" /> Start focus</>}</button><button className="button-ghost" onClick={reset}><RotateCcw size={15} /> Reset</button></div></div><div className="focus-side"><div className="focus-task glass-card"><span className="eyebrow">YOUR FOCUS PLAN</span><h3>Before you begin</h3><ul><li><CheckCircle2 size={15} /> Choose one topic to work on</li><li><CheckCircle2 size={15} /> Put distractions away</li><li><CheckCircle2 size={15} /> Take a short break afterwards</li></ul><div className="focus-quote">“Small steps every day add up to big change.”</div></div><div className="focus-stats glass-card"><span className="eyebrow">YOUR FOCUS HABIT</span><div><strong>{(progress.focusMinutes / 60).toFixed(1)} hrs</strong><small>Total focused time</small></div><div><strong>{progress.streak} days</strong><small>Learning streak</small></div></div></div></div>;
}

function ProgressObservatory({ progress, setView }) {
  const skills = [
    { name: "Physics", value: progress.claimedRewards?.["experiment:newton-second-law"] ? 100 : 0, color: "cyan" },
    { name: "Mathematics", value: Math.min(100, Math.round(((progress.mastered || 0) / 20) * 100)), color: "violet" },
    { name: "Biology", value: Math.round(((progress.exploredOrganelles || []).length / organelles.length) * 100), color: "green" },
    { name: "Chemistry", value: Math.round(((progress.completedTopics?.chemistry || []).length / 4) * 100), color: "orange" },
    { name: "English", value: Math.round(((progress.completedTopics?.english || []).length / 4) * 100), color: "cyan" }
  ];
  const badges = [
    { icon: Flame, title: "Streak keeper", desc: "Reach a 7-day streak", earned: progress.streak >= 7 },
    { icon: FlaskConical, title: "Lab explorer", desc: "Save an experiment", earned: progress.experiments > 0 },
    { icon: Brain, title: "Quick thinker", desc: "Complete a quiz", earned: progress.completedQuests > 0 },
    { icon: BookOpen, title: "Knowledge seeker", desc: "Complete 5 lessons", earned: progress.lessonsCompleted >= 5 },
    { icon: Orbit, title: "Solar voyager", desc: "Discover 4 planets", earned: (progress.visitedPlanets || []).length >= 4 },
    { icon: Microscope, title: "Cell specialist", desc: "Explore all 5 organelles", earned: (progress.exploredOrganelles || []).length >= organelles.length }
  ];
  return <div className="page-content"><PageIntro eyebrow="YOUR GROWTH, VISUALIZED" title="Look how far you've come." description="Track real lesson, experiment and exploration milestones across your learning worlds." action={<span className="path-level"><Activity size={15} /> LEARNER REPORT</span>} /><div className="progress-overview-grid"><div className="progress-total glass-card"><span className="eyebrow">TOTAL EXPERIENCE</span><div className="big-xp">{progress.xp.toLocaleString()} <small>XP</small></div><p>Every small learning action adds up. Keep collecting experience as you explore.</p><div className="xp-level-bar"><i style={{ width: Math.min(100, progress.xp % 1800 / 1800 * 100) + "%" }} /></div><div className="xp-level-foot"><span>LEVEL 04 · CURIOUS MIND</span><span>{Math.max(0, 1800 - progress.xp % 1800)} XP to next level</span></div></div><div className="progress-streak glass-card"><div className="streak-icon"><Flame size={25} fill="currentColor" /></div><span className="eyebrow">CURRENT STREAK</span><strong>{progress.streak} <small>days</small></strong><p>You've been showing up. Protect that learning habit.</p><div className="streak-week">{["M","T","W","T","F","S","S"].map((d,i)=><span className={i < Math.min(7, progress.streak) ? "active" : ""} key={i}>{i < Math.min(7, progress.streak) ? <Check size={12} /> : d}</span>)}</div></div></div>
    <div className="progress-detail-grid"><div className="mastery-panel glass-card"><div className="section-title-row"><div><span className="eyebrow">YOUR KNOWLEDGE MAP</span><h2>Skills in bloom</h2></div><span className="mini-badge">5 WORLDS</span></div>{skills.map((skill) => <div className="mastery-item" key={skill.name}><div><span>{skill.name}</span><b>{skill.value}%</b></div><i className={"mastery-bar " + skill.color}><em style={{ width: skill.value + "%" }} /></i></div>)}</div><div className="achievements-panel glass-card"><div className="section-title-row"><div><span className="eyebrow">MILESTONES & BADGES</span><h2>Your achievements</h2></div></div><div className="badge-grid">{badges.map((badge) => { const Icon = badge.icon; return <div className={"achievement-badge " + (badge.earned ? "earned" : "locked")} key={badge.title}><span><Icon size={19} /></span><strong>{badge.title}</strong><small>{badge.desc}</small>{!badge.earned && <i><LockKeyhole size={11} /></i>}</div>; })}</div></div></div><div className="progress-next glass-card"><div className="next-step-icon"><Sparkles size={19} /></div><div><span className="eyebrow">YOUR NEXT ADVENTURE</span><strong>Ready to strengthen your memory?</strong><small>Try a quick flashcard revision session and earn XP.</small></div><button className="button-secondary" onClick={() => setView("flashcards")}>Open memory garden <ArrowUpRight size={14} /></button></div></div>;
}

function Onboarding({ onFinish }) {
  const [name, setName] = useState("Explorer");
  const [level, setLevel] = useState("Class 9–10");
  return <motion.div className="onboarding-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.div className="onboarding-card glass-card" initial={{ opacity: 0, y: 24, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }}><div className="onboarding-symbol"><Sparkles size={28} /></div><span className="eyebrow">WELCOME TO YOUR UNIVERSE</span><h2>Every great journey<br />starts with curiosity.</h2><p>Let's make this learning space yours. You can change these details later.</p><label htmlFor="learner-name">What should we call you?</label><input id="learner-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={24} /><label htmlFor="learner-level">Your learning level</label><select id="learner-level" value={level} onChange={(e) => setLevel(e.target.value)}><option>Class 6–8</option><option>Class 9–10</option><option>Class 11–12</option><option>University</option></select><button className="button-primary onboarding-submit" onClick={() => onFinish(name.trim() || "Explorer", level)}>Enter my universe <ArrowRight size={16} /></button><small>ShikhoAI prototype · Demo progress is stored on this device.</small></motion.div></motion.div>;
}

function App() {
  const [view, setView] = useState(() => { const route = window.location.hash.replace(/^#\/?/, ""); return route || "dashboard"; });
  const currentViewRef = useRef(view);
  const [canGoBack, setCanGoBack] = useState(view !== "dashboard");
  function navigateTo(nextView) {
    if (currentViewRef.current === nextView) return;
    const depth = Number(window.history.state?.shikhoDepth || 0) + 1;
    window.history.pushState({ shikhoView: nextView, shikhoDepth: depth }, "", `#${nextView}`);
    currentViewRef.current = nextView;
    setCanGoBack(true);
    setView(nextView);
    setMobileOpen(false);
  }
  function goBack() {
    if (canGoBack && Number(window.history.state?.shikhoDepth || 0) > 0) window.history.back();
    else if (view !== "dashboard") navigateTo("dashboard");
  }
  const [progress, setProgress] = useState(readProgress);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [onboarding, setOnboarding] = useState(() => !window.localStorage.getItem("shikho-ai-onboarded"));
  const [learnerName, setLearnerName] = useState(() => window.localStorage.getItem("shikho-ai-name") || "Explorer");
  const [learnerLevel, setLearnerLevel] = useState(() => window.localStorage.getItem("shikho-ai-level") || "Class 9–10");
  const [toast, setToast] = useState("");
  const rewardClaimRef = useRef(new Set(Object.keys(progress.claimedRewards || {})));
  const toastTimerRef = useRef(null);
  useEffect(() => {
    window.history.replaceState({ ...(window.history.state || {}), shikhoView: view, shikhoDepth: Number(window.history.state?.shikhoDepth || 0) }, "", `#${view}`);
    const onPopState = (event) => {
      const route = event.state?.shikhoView || window.location.hash.replace(/^#\/?/, "") || "dashboard";
      currentViewRef.current = route;
      setView(route);
      setCanGoBack(Number(event.state?.shikhoDepth || 0) > 0);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  useEffect(() => { window.localStorage.setItem("shikho-ai-progress-v2", JSON.stringify(progress)); }, [progress]);
  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); document.querySelector(".topbar-search input")?.focus(); }
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const claimReward = useCallback((key, amount, kind, update, details = {}) => {
    if (rewardClaimRef.current.has(key)) return false;
    rewardClaimRef.current.add(key);
    setProgress((current) => {
      if (current.claimedRewards?.[key]) return current;
      const patch = typeof update === "function" ? update(current) : (update || {});
      return {
        ...current,
        ...patch,
        claimedRewards: { ...(current.claimedRewards || {}), [key]: true },
        xp: current.xp + amount,
        completedQuests: kind === "quest" ? current.completedQuests + 1 : current.completedQuests,
        experiments: kind === "experiment" ? current.experiments + 1 : current.experiments,
        lessonsCompleted: kind === "lesson" ? current.lessonsCompleted + 1 : current.lessonsCompleted,
        focusMinutes: kind === "focus" ? current.focusMinutes + Math.max(0, Number(details.minutes) || 0) : current.focusMinutes,
        focusSessions: kind === "focus" ? (current.focusSessions || 0) + 1 : (current.focusSessions || 0),
        mastered: kind === "math" ? Math.min(20, current.mastered + 1) : current.mastered
      };
    });
    setToast("+" + amount + " XP added to your journey");
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 2600);
    return true;
  }, []);
  function finishOnboarding(name, level) {
    setLearnerName(name); setLearnerLevel(level); setOnboarding(false);
    window.localStorage.setItem("shikho-ai-onboarded", "yes"); window.localStorage.setItem("shikho-ai-name", name); window.localStorage.setItem("shikho-ai-level", level);
  }
  const zone = destinations.find((item) => item.id === view);
  const page = useMemo(() => {
    if (view === "dashboard") return <Dashboard setView={navigateTo} progress={progress} searchQuery={searchQuery} learnerName={learnerName} />;
    if (view === "learning") return <LearningPath setView={navigateTo} searchQuery={searchQuery} learnerLevel={learnerLevel} progress={progress} />;
    if (view === "quests" || view === "challenge") return <><ZoneHeader zone={{ ...destinations[3], title: "Challenge Zone" }} setView={navigateTo} /><ChallengeZone claimReward={claimReward} progress={progress} /></>;
    if (view === "flashcards") return <><ZoneHeader zone={destinations[4]} setView={navigateTo} /><Flashcards claimReward={claimReward} progress={progress} /></>;
    if (view === "mentor") return <><ZoneHeader zone={destinations[2]} setView={navigateTo} /><MentorRoom /></>;
    if (view === "science") return <><ZoneHeader zone={destinations[0]} setView={navigateTo} /><ScienceLab claimReward={claimReward} progress={progress} /></>;
    if (view === "biology") return <><ZoneHeader zone={destinations[5]} setView={navigateTo} /><BiologyLab claimReward={claimReward} progress={progress} /></>;
    if (view === "chemistry") return <><ZoneHeader zone={destinations[6]} setView={navigateTo} /><SubjectLanding subject="chemistry" claimReward={claimReward} progress={progress} /></>;
    if (view === "english") return <><ZoneHeader zone={destinations[7]} setView={navigateTo} /><SubjectLanding subject="english" claimReward={claimReward} progress={progress} /></>;
    if (view === "planetarium") return <><ZoneHeader zone={destinations[8]} setView={navigateTo} /><Planetarium claimReward={claimReward} progress={progress} setView={navigateTo} /></>;
    if (view === "math") return <><ZoneHeader zone={destinations[1]} setView={navigateTo} /><MathArena claimReward={claimReward} progress={progress} /></>;
    if (view === "focus") return <><ZoneHeader zone={{ id: "focus", title: "Focus Mode", subtitle: "A quiet space for deep work", icon: Timer, color: "violet", eyebrow: "DEEP WORK SESSION", xp: 50 }} setView={navigateTo} /><FocusMode progress={progress} claimReward={claimReward} /></>;
    if (view === "progress") return <ProgressObservatory progress={progress} setView={navigateTo} />;
    return <Dashboard setView={navigateTo} progress={progress} searchQuery={searchQuery} learnerName={learnerName} />;
  }, [view, progress, searchQuery, learnerName, learnerLevel]);
  return <div className="app-shell"><div className="ambient-glow ambient-left" /><div className="ambient-glow ambient-right" /><Sidebar view={view} setView={navigateTo} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} progress={progress} learnerName={learnerName} learnerLevel={learnerLevel} /><div className="main-area"><Topbar view={view} setView={navigateTo} onBack={goBack} canGoBack={canGoBack} progress={progress} searchQuery={searchQuery} setSearchQuery={setSearchQuery} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} learnerName={learnerName} /><main className="main-content"><AnimatePresence mode="wait">{page}</AnimatePresence></main><footer className="app-footer"><Brand small /><span>Curiosity has no limits. <b>Keep exploring.</b></span><span>SHIKHOAI · FRONTEND PROTOTYPE</span></footer></div>
    <AnimatePresence>{onboarding && <Onboarding onFinish={finishOnboarding} />}</AnimatePresence><AnimatePresence>{toast && <motion.div className="toast-message" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}><CheckCircle2 size={16} /> {toast}</motion.div>}</AnimatePresence>
  </div>;
}

export default App;
