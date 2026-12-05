import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Award,
  BookOpen, Bookmark, Brain, Check, CheckCircle2, ChevronDown, ChevronRight,
  CircleHelp, Clock3, Compass, Flame, FlaskConical, GraduationCap, Heart,
  Home, Lightbulb, LockKeyhole, Menu, MessageCircle, Microscope, Pause,
  Play, Plus, RotateCcw, Search, Send, Settings2, ShieldCheck, Sparkles,
  Star, Target, Timer, Trophy, Volume2, X, Zap
} from "lucide-react";

const destinations = [
  { id: "science", title: "Science Lab", subtitle: "Experiment beyond the textbook", icon: FlaskConical, color: "cyan", eyebrow: "INTERACTIVE SIMULATION", xp: 120, status: "In progress" },
  { id: "math", title: "Math Arena", subtitle: "Turn problems into power-ups", icon: Brain, color: "violet", eyebrow: "PUZZLE DIMENSION", xp: 90, status: "Ready" },
  { id: "mentor", title: "Alo AI Mentor", subtitle: "Ask freely. Learn deeply.", icon: Sparkles, color: "pink", eyebrow: "YOUR STUDY COMPANION", xp: 0, status: "Always open" },
  { id: "challenge", title: "Challenge Zone", subtitle: "Daily quests and skill checks", icon: Target, color: "orange", eyebrow: "DAILY QUESTS", xp: 120, status: "New quest" },
  { id: "flashcards", title: "Memory Garden", subtitle: "Remember more, revise smarter", icon: Bookmark, color: "green", eyebrow: "SMART REVISION", xp: 40, status: "3 decks" },
  { id: "biology", title: "Biology Cell Lab", subtitle: "Explore the building blocks of life", icon: Microscope, color: "green", eyebrow: "BIOLOGY EXPLORER", xp: 70, status: "Interactive model" }
];

const lessons = [
  { id: 1, subject: "Physics", title: "Newton's Laws of Motion", chapter: "Force, mass & acceleration", progress: 68, duration: "12 min", icon: "⚛", color: "cyan", zone: "science", level: "CLASS 9–10" },
  { id: 2, subject: "Mathematics", title: "Algebra: Find the Unknown", chapter: "Linear equations made simple", progress: 42, duration: "10 min", icon: "π", color: "violet", zone: "math", level: "CLASS 9–10" },
  { id: 3, subject: "Biology", title: "Inside the Living Cell", chapter: "Cell structure & organelles", progress: 0, duration: "15 min", icon: "🧬", color: "green", zone: "biology", level: "CLASS 9–10" }
];

const quizQuestions = [
  { question: "Solve the equation: 3x + 5 = 17", choices: ["x = 3", "x = 4", "x = 5", "x = 6"], answer: 1, explanation: "Subtract 5 from both sides: 3x = 12. Divide by 3: x = 4." },
  { question: "What is 15% of 200?", choices: ["15", "20", "30", "45"], answer: 2, explanation: "15% = 0.15, and 0.15 × 200 = 30." },
  { question: "A triangle has a base of 10 cm and a height of 6 cm. What is its area?", choices: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"], answer: 1, explanation: "Area = ½ × base × height = ½ × 10 × 6 = 30 cm²." }
];

const flashcards = [
  { front: "Acceleration", category: "PHYSICS · MOTION", back: "The rate at which velocity changes with time. Formula: a = (v − u) / t. SI unit: m/s²." },
  { front: "Mitochondrion", category: "BIOLOGY · CELL", back: "A cell organelle that produces much of the energy used by the cell through cellular respiration." },
  { front: "Coefficient", category: "MATHEMATICS · ALGEBRA", back: "The number multiplied by a variable. In 7x, the coefficient is 7." }
];

const navItems = [
  { id: "dashboard", label: "Universe", icon: Home },
  { id: "learning", label: "Learning path", icon: BookOpen },
  { id: "quests", label: "Daily quests", icon: Trophy },
  { id: "flashcards", label: "Memory garden", icon: Bookmark },
  { id: "mentor", label: "Ask Alo", icon: Sparkles }
];

const initialProgress = {
  xp: 1240,
  streak: 7,
  completedQuests: 8,
  lessonsCompleted: 3,
  focusMinutes: 270,
  mastered: 12,
  experiments: 1,
  lastVisit: new Date().toDateString()
};

function readProgress() {
  try {
    const saved = window.localStorage.getItem("shikho-ai-progress-v2");
    const current = saved ? { ...initialProgress, ...JSON.parse(saved) } : { ...initialProgress };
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
            return <button key={item.id} className={"side-link" + (view === item.id ? " active" : "")} onClick={() => { setView(item.id); setMobileOpen(false); }}><Icon size={17} /><span>{item.label}</span>{item.id === "quests" && <i className="side-new-dot" />}</button>;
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

function Topbar({ view, setView, progress, searchQuery, setSearchQuery, mobileOpen, setMobileOpen, learnerName }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const titles = { dashboard: "Your universe", learning: "Learning path", quests: "Daily quests", flashcards: "Memory garden", mentor: "Alo's study room", science: "Science lab", math: "Math arena", challenge: "Challenge zone", progress: "Progress observatory", focus: "Focus mode" };
  return (
    <header className="topbar">
      <button className="mobile-menu icon-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation"><Menu size={20} /></button>
      <div className="topbar-title"><span className="topbar-breadcrumb">SHIKHOAI <ChevronRight size={12} /> LEARNING SPACE</span><strong>{titles[view] || "Your universe"}</strong></div>
      <div className="topbar-search"><Search size={16} /><input value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); if (e.target.value) setView("learning"); }} placeholder="Search lessons, topics..." /><kbd>⌘ K</kbd></div>
      <div className="topbar-actions">
        <div className="top-xp"><span className="xp-bolt"><Zap size={14} fill="currentColor" /></span><strong>{progress.xp.toLocaleString()}</strong><small>XP</small></div>
        <div className="notification-wrap">
          <button className={"icon-button notification-button" + (notificationsOpen ? " selected" : "")} onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notifications"><span className="notification-dot" /><Activity size={17} /></button>
          <AnimatePresence>{notificationsOpen && <motion.div className="notification-popover" initial={{ opacity: 0, y: 8, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }}><strong>You're on a roll! ✨</strong><p>Your daily science quest is ready. Complete it to earn 120 XP.</p><button onClick={() => { setView("quests"); setNotificationsOpen(false); }}>Open today's quest <ArrowRight size={13} /></button></motion.div>}</AnimatePresence>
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
  const nodes = [
    { id: "science", label: "Science Lab", hint: "Experiment & discover", icon: FlaskConical, className: "world-science", color: "cyan", number: "01" },
    { id: "math", label: "Math Arena", hint: "Solve the unknown", icon: Brain, className: "world-math", color: "violet", number: "02" },
    { id: "mentor", label: "Alo Mentor", hint: "Ask anything", icon: Sparkles, className: "world-mentor", color: "pink", number: "03" },
    { id: "challenge", label: "Challenge Zone", hint: "Prove your mastery", icon: Trophy, className: "world-challenge", color: "orange", number: "04" },
    { id: "flashcards", label: "Memory Garden", hint: "Remember more", icon: Bookmark, className: "world-memory", color: "green", number: "05" },
    { id: "biology", label: "Biology Cell Lab", hint: "Explore living cells", icon: Microscope, className: "world-biology", color: "green", number: "06" }
  ];
  return (
    <div className="universe-scene">
      <div className="scene-grid" /><div className="scene-nebula nebula-one" /><div className="scene-nebula nebula-two" />
      <div className="scene-aurora aurora-one" /><div className="scene-aurora aurora-two" />
      <div className="star-layer star-layer-one" /><div className="star-layer star-layer-two" /><div className="scene-starfield" />
      <div className="scene-shooting-star shooting-one" /><div className="scene-shooting-star shooting-two" />
      <motion.div className="scene-satellite satellite-left" animate={{ y: [0, -9, 0], rotate: [0, 18, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}><span /></motion.div>
      <motion.div className="scene-satellite satellite-right" animate={{ y: [0, 8, 0], rotate: [0, -14, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}><span /></motion.div>
      <div className="orbit orbit-horizontal" /><div className="orbit orbit-vertical" /><div className="orbit orbit-diagonal" />
      <motion.div className="universe-core" animate={{ y: [0, -9, 0], rotate: [0, 2, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
        <div className="core-halo" /><div className="core-planet"><div className="planet-continent continent-a" /><div className="planet-continent continent-b" /><div className="planet-cloud cloud-a" /><div className="planet-cloud cloud-b" /><div className="planet-shine" /></div>
        <div className="core-ring ring-one" /><div className="core-ring ring-two" /><div className="core-label"><Sparkles size={12} /> YOUR UNIVERSE</div>
      </motion.div>
      {nodes.map((node, index) => {
        const Icon = node.icon;
        return <motion.button key={node.id} className={"world-portal " + node.className} onClick={() => setView(node.id)} initial={{ opacity: 0, scale: .7 }} animate={{ opacity: 1, scale: 1, y: [0, index % 2 ? -7 : 7, 0] }} transition={{ opacity: { delay: .15 + index * .1 }, scale: { delay: .15 + index * .1, type: "spring" }, y: { delay: index * .2, duration: 5 + index * .5, repeat: Infinity, ease: "easeInOut" } }} style={{ transformPerspective: 900 }} whileHover={{ scale: 1.1, y: -9, rotateX: -3, rotateY: index % 2 ? -4 : 4 }}>
          <span className={"portal-platform " + node.color}><span className="portal-glow" /><Icon size={25} strokeWidth={1.8} /></span><span className="portal-copy"><small>WORLD {node.number}</small><strong>{node.label}</strong><em>{node.hint}</em></span><span className="portal-arrow"><ArrowUpRight size={13} /></span>
        </motion.button>;
      })}
      <div className="scene-coordinates"><span>SECTOR 04.08</span><i /> KNOWLEDGE GALAXY</div>
      <div className="scene-bottom-hint"><span className="pulse-dot" /> SELECT A PORTAL TO ENTER</div>
    </div>
  );
}

function MissionCard({ setView, progress }) {
  const missionDate = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short" }).format(new Date()).toUpperCase();
  return (
    <motion.div className="mission-feature glass-card" whileHover={{ y: -3 }} transition={{ duration: .2 }}>
      <div className="mission-top"><span className="mission-label"><i /> DAILY MISSION</span><span className="mission-date">TODAY · {missionDate}</span></div>
      <div className="mission-art"><div className="mission-art-orbit orbit-a" /><div className="mission-art-orbit orbit-b" /><div className="mission-crystal"><Sparkles size={39} /></div><span className="mission-star star-1">✦</span><span className="mission-star star-2">✧</span><span className="mission-star star-3">·</span></div>
      <span className="mission-category">PHYSICS · CLASS 9–10</span><h3>Force of nature</h3><p>Discover how force changes the motion of an object through a hands-on experiment.</p>
      <div className="mission-rewards"><span><Zap size={13} /> 120 XP</span><span><Clock3 size={13} /> 8 min</span><span><Star size={13} /> Beginner</span></div>
      <button className="button-primary mission-cta" onClick={() => setView("science")}>Start mission <ArrowRight size={16} /></button>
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

function Dashboard({ setView, progress, searchQuery, learnerName }) {
  const filtered = lessons.filter((lesson) => (lesson.title + " " + lesson.subject + " " + lesson.chapter).toLowerCase().includes(searchQuery.toLowerCase()));
  return (
    <motion.div className="page-content" initial={{ opacity: 0, y: 18, scale: .985, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12, scale: .99, filter: "blur(6px)" }} transition={{ duration: .48, ease: [.22, 1, .36, 1] }}>
      <section className="welcome-hero">
        <div className="welcome-copy-block"><div className="eyebrow"><span className="live-dot" /> WELCOME TO YOUR LEARNING UNIVERSE</div><h1>Welcome back,<br /><span>{learnerName}.</span></h1><p>Six worlds. Infinite curiosity. Your next discovery starts here.</p><div className="welcome-actions"><button className="button-primary" onClick={() => setView("learning")}>Continue learning <ArrowRight size={16} /></button><button className="button-ghost" onClick={() => setView("focus")}><Timer size={15} /> Focus session</button></div></div>
        <div className="hero-planet-wrap"><div className="hero-planet-ring ring-a" /><div className="hero-planet-ring ring-b" /><div className="hero-planet"><div className="hero-planet-land land-a" /><div className="hero-planet-land land-b" /><div className="hero-planet-cloud cloud-one" /><div className="hero-planet-cloud cloud-two" /><div className="hero-planet-atmosphere" /><div className="hero-planet-light" /></div><motion.div className="hero-satellite satellite-one" animate={{ rotate: [0, 360] }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}><i /></motion.div><motion.div className="hero-moon" animate={{ y: [0, -7, 0], rotate: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} /><motion.div className="hero-floating-card" animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}><span><Flame size={15} fill="currentColor" /></span><div><strong>{progress.streak} days</strong><small>STREAK ON FIRE</small></div></motion.div><motion.div className="hero-floating-xp" animate={{ y: [0, 7, 0] }} transition={{ duration: 5, repeat: Infinity }}><Zap size={15} /><strong>+120 XP</strong></motion.div></div>
        <div className="hero-level"><div className="hero-level-top"><div><small>YOUR CURRENT RANK</small><strong>Curious Mind <span>LV. 04</span></strong></div><ProgressRing value={68} size={54} /></div><div className="hero-level-bar"><span style={{ width: "68%" }} /></div><div className="hero-level-foot"><span>{progress.xp.toLocaleString()} XP earned</span><span>Next: 1,800 XP</span></div></div>
      </section>
      <section className="stats-grid">
        <StatCard icon={Zap} label="TOTAL EXPERIENCE" value={progress.xp.toLocaleString()} detail="+120 this week" color="purple" delay={.05} />
        <StatCard icon={Target} label="SKILLS MASTERED" value={progress.mastered + " / 20"} detail="Keep your momentum" color="blue" delay={.1} />
        <StatCard icon={Trophy} label="QUESTS COMPLETE" value={String(progress.completedQuests).padStart(2, "0")} detail="New quests waiting" color="gold" delay={.15} />
        <StatCard icon={Clock3} label="LEARNING TIME" value={(progress.focusMinutes / 60).toFixed(1) + " hrs"} detail="Focused learning" color="pink" delay={.2} />
      </section>
      <section className="dashboard-main-grid">
        <div className="universe-column"><div className="section-title-row"><div><span className="eyebrow">CHOOSE YOUR ADVENTURE</span><h2>The learning universe</h2></div><button className="section-link" onClick={() => setView("learning")}>All worlds <ArrowUpRight size={14} /></button></div><WorldMap setView={setView} /><div className="world-legend"><span><i className="legend-available" /> Available to explore</span><span><i className="legend-progress" /> Learning in progress</span><span>✦ New worlds coming soon</span></div></div>
        <div className="dashboard-side"><MissionCard setView={setView} progress={progress} /><div className="weekly-focus glass-card"><div className="section-title-row compact"><div><span className="eyebrow">YOUR ACTIVITY</span><h3>Weekly focus</h3></div><span className="mini-badge">THIS WEEK</span></div><div className="weekly-chart">{[{d:"M",h:35},{d:"T",h:58},{d:"W",h:43},{d:"T",h:80},{d:"F",h:62},{d:"S",h:94},{d:"S",h:26}].map((day, i) => <div className="weekly-day" key={i}><div className="weekly-track"><motion.span className={i === 5 ? "weekly-fill today" : "weekly-fill"} initial={{ height: 0 }} animate={{ height: day.h + "%" }} transition={{ delay: .2 + i * .07, duration: .6 }} /></div><small>{day.d}</small></div>)}</div><div className="weekly-foot"><span><b>4.5 hrs</b> this week</span><span className="positive">+18% <ArrowUpRight size={12} /></span></div></div></div>
      </section>
      <section className="continue-section"><div className="section-title-row"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Continue your journey</h2></div><button className="section-link" onClick={() => setView("learning")}>View all lessons <ArrowRight size={14} /></button></div><div className="continue-list">{filtered.length ? filtered.slice(0, 3).map((lesson) => <ContinueCard key={lesson.id} lesson={lesson} setView={setView} />) : <div className="empty-search glass-card"><Search size={18} /><span>No lessons found for "{searchQuery}"</span></div>}</div></section>
      <section className="bottom-promo"><div className="promo-icon"><Sparkles size={22} /></div><div><span className="eyebrow">A LITTLE HELP GOES A LONG WAY</span><strong>Stuck on a concept? Alo is one question away.</strong><small>Get a simple explanation, a hint, or a quick practice question.</small></div><button className="button-secondary" onClick={() => setView("mentor")}>Talk to Alo <ArrowUpRight size={15} /></button></section>
    </motion.div>
  );
}

function LearningPath({ setView, searchQuery, learnerLevel }) {
  const filtered = lessons.filter((lesson) => (lesson.title + " " + lesson.subject + " " + lesson.chapter).toLowerCase().includes(searchQuery.toLowerCase()));
  return <motion.div className="page-content" initial={{ opacity: 0, y: 18, scale: .985, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12, scale: .99, filter: "blur(6px)" }} transition={{ duration: .48, ease: [.22, 1, .36, 1] }}>
    <PageIntro eyebrow="YOUR PERSONAL ROADMAP" title="A path built around curiosity." description="Small lessons, hands-on practice, and clear milestones. Progress at your own pace." action={<span className="path-level"><GraduationCap size={16} /> {learnerLevel.toUpperCase()} · FOUNDATION</span>} />
    <div className="path-overview glass-card"><div className="path-overview-icon"><BookOpen size={21} /></div><div><span className="eyebrow">YOUR LEARNING PATH</span><strong>Foundations of Science & Mathematics</strong><small>3 subjects · 12 modules · 36 short lessons</small></div><div className="path-overview-progress"><ProgressRing value={56} size={58} /><small>Overall progress</small></div></div>
    <div className="subject-grid">{filtered.map((lesson, index) => <motion.button className={"subject-card glass-card " + lesson.color} key={lesson.id} onClick={() => setView(lesson.zone)} whileHover={{ y: -5 }} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .08 }}><div className="subject-card-top"><span className="subject-icon">{lesson.icon}</span><span className="subject-level">{lesson.level}</span></div><span className="eyebrow">{lesson.subject.toUpperCase()}</span><h3>{lesson.title}</h3><p>{lesson.chapter}. Learn with guided examples and interactive practice.</p><div className="subject-card-progress"><div><span>YOUR PROGRESS</span><b>{lesson.progress}%</b></div><i><em style={{ width: lesson.progress + "%" }} /></i></div><div className="subject-card-foot"><span><Clock3 size={13} /> {lesson.duration}</span><span>{lesson.progress ? "Continue lesson" : "Start lesson"} <ArrowUpRight size={14} /></span></div></motion.button>)}</div>
    <div className="path-milestones glass-card"><div className="section-title-row"><div><span className="eyebrow">YOUR NEXT MILESTONES</span><h2>Every step unlocks a new skill.</h2></div><span className="mini-badge">3 OF 6 COMPLETE</span></div><div className="milestone-track">{["Explore", "Understand", "Practice", "Apply", "Master", "Teach"].map((step, i) => <div className={"milestone " + (i < 3 ? "done" : i === 3 ? "current" : "")} key={step}><span>{i < 3 ? <Check size={13} /> : i + 1}</span><small>{step}</small></div>)}</div></div>
  </motion.div>;
}

function ZoneHeader({ zone, setView }) {
  const Icon = zone.icon;
  return <div className="zone-page-header"><button className="back-link" onClick={() => setView("dashboard")}><ArrowLeft size={15} /> Back to universe</button><div className="zone-heading"><div className={"zone-heading-icon " + zone.color}><Icon size={25} /></div><div><span className="eyebrow">{zone.eyebrow}</span><h1>{zone.title}</h1><p>{zone.subtitle}</p></div><span className="zone-reward"><Zap size={14} /> {zone.xp || "∞"} XP</span></div></div>;
}

function ScienceLab({ addXp, progress }) {
  const [force, setForce] = useState(20);
  const [mass, setMass] = useState(4);
  const [saved, setSaved] = useState(false);
  const acceleration = force / mass;
  const motionDistance = Math.min(115, force * 3.1);
  function saveExperiment() {
    if (saved) return;
    addXp(20, "experiment");
    setSaved(true);
  }
  return <div className="zone-content">
    <div className="science-layout"><div className="simulation-card glass-card"><div className="simulation-heading"><div><span className="eyebrow">VIRTUAL EXPERIMENT 01</span><h2>Newton's second law</h2></div><span className="live-simulation"><i /> LIVE SIMULATION</span></div><p className="simulation-intro">Change the applied force or the object's mass. Watch how its acceleration responds in real time.</p>
      <div className="physics-stage"><div className="stage-stars-mini" /><div className="stage-label">FRICTIONLESS SURFACE <i /> EXPERIMENT MODE</div><div className="physics-grid-floor" /><div className="vector-arrow" style={{ width: Math.max(20, force * 4.2) + "px" }}><span>F = {force} N</span><i /></div><motion.div className="physics-cube" animate={{ x: motionDistance }} transition={{ type: "spring", stiffness: 65, damping: 14 }}><div className="cube-top" /><div className="cube-front"><strong>{mass}</strong><small>kg</small></div><div className="cube-side" /></motion.div><div className="stage-floor-line" /><div className="stage-object-label">OBJECT A · VARIABLE MASS</div><div className="stage-measure"><span>ACCELERATION</span><strong>{acceleration.toFixed(2)} <small>m/s²</small></strong></div></div>
      <div className="formula-card"><span>NEWTON'S SECOND LAW</span><strong>F = m × a</strong><small>Force = mass × acceleration</small></div>
      <div className="experiment-controls"><div className="range-control"><div><label htmlFor="force-range">Applied force</label><strong>{force} <small>N</small></strong></div><input id="force-range" type="range" min="0" max="30" value={force} onChange={(e) => { setForce(Number(e.target.value)); setSaved(false); }} /><div className="range-labels"><small>0 N</small><small>30 N</small></div></div><div className="range-control"><div><label htmlFor="mass-range">Object mass</label><strong>{mass} <small>kg</small></strong></div><input id="mass-range" type="range" min="1" max="10" value={mass} onChange={(e) => { setMass(Number(e.target.value)); setSaved(false); }} /><div className="range-labels"><small>1 kg</small><small>10 kg</small></div></div></div>
      <div className="simulation-actions"><button className="button-ghost" onClick={() => { setForce(20); setMass(4); setSaved(false); }}><RotateCcw size={14} /> Reset experiment</button><button className="button-primary" onClick={saveExperiment} disabled={saved}>{saved ? <><Check size={15} /> Result saved</> : <>Save result <Plus size={15} /> +20 XP</>}</button></div>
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

function BiologyLab({ addXp }) {
  const [active, setActive] = useState("nucleus");
  const [explored, setExplored] = useState([]);
  const [bonusEarned, setBonusEarned] = useState(false);
  const current = organelles.find((item) => item.id === active) || organelles[0];
  function explore(id) {
    setActive(id);
    if (explored.includes(id)) return;
    const next = [...explored, id];
    setExplored(next);
    addXp(5, "biology");
    if (next.length === organelles.length && !bonusEarned) {
      setBonusEarned(true);
      addXp(20, "biology-complete");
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

function MathArena({ addXp }) {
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
      if (score + (correct ? 0 : 0) >= 2) addXp(50, "math");
      return;
    }
    setQuestionIndex((i) => i + 1);
    setSelected(-1);
    setChecked(false);
  }
  function restart() { setQuestionIndex(0); setSelected(-1); setChecked(false); setScore(0); setFinished(false); }
  return <div className="zone-content math-arena-layout"><div className="math-challenge-card glass-card"><div className="math-challenge-top"><span className="eyebrow">LEVEL 02 · THINKING GATE</span><span className="mini-badge">+50 XP REWARD</span></div>{!finished ? <><div className="math-gate-symbol">π</div><h2>Unlock the pattern.</h2><p>Take your time. Choose the answer that makes sense, then see why it works.</p><div className="math-progress-label"><span>QUESTION {questionIndex + 1} OF {quizQuestions.length}</span><span>{score} CORRECT</span></div><div className="math-progress-track"><i style={{ width: ((questionIndex + 1) / quizQuestions.length * 100) + "%" }} /></div><h3 className="math-question">{question.question}</h3><div className="math-answer-list">{question.choices.map((choice, index) => <button key={choice} className={"math-answer" + (selected === index ? " selected" : "") + (checked && index === question.answer ? " right-answer" : "") + (checked && selected === index && !correct ? " wrong-answer" : "")} onClick={() => { if (!checked) setSelected(index); }}><span>{String.fromCharCode(65 + index)}</span>{choice}<i>{checked && index === question.answer ? <CheckCircle2 size={17} /> : selected === index ? "●" : "○"}</i></button>)}</div>{checked && <div className={"answer-explanation " + (correct ? "good" : "try-again")}><strong>{correct ? "That's right! ✨" : "Let's learn from this."}</strong><p>{question.explanation}</p></div>}<div className="math-actions">{!checked ? <button className="button-primary" disabled={selected < 0} onClick={submit}>Check answer <ArrowRight size={15} /></button> : <button className="button-primary" onClick={next}>{questionIndex === quizQuestions.length - 1 ? "See my result" : "Next question"} <ArrowRight size={15} /></button>}</div></> : <div className="quiz-finished"><div className="finish-trophy"><Trophy size={38} /></div><span className="eyebrow">GATE COMPLETE</span><h2>{score} / {quizQuestions.length} correct</h2><p>{score === 3 ? "Brilliant work! You mastered every question." : "Good effort. Review the explanations and give it another try."}</p><button className="button-primary" onClick={restart}><RotateCcw size={15} /> Try again</button></div>}</div><div className="math-side-stack"><div className="math-tip-card glass-card"><div className="tip-icon"><Lightbulb size={18} /></div><span className="eyebrow">ALO'S STUDY TIP</span><h3>Don't rush the answer.</h3><p>Read the question twice. Identify what is known, what is missing, and which rule connects them.</p></div><div className="math-skill-card glass-card"><span className="eyebrow">SKILL POWER</span><h3>Building momentum</h3>{[{label:"Number sense",value:82},{label:"Algebra",value:54},{label:"Problem solving",value:67}].map((skill) => <div className="skill-meter" key={skill.label}><div><span>{skill.label}</span><b>{skill.value}%</b></div><i><em style={{ width: skill.value + "%" }} /></i></div>)}</div></div></div>;
}

function makeAloReply(text, language) {
  const q = text.toLowerCase();
  if (q.includes("gravity") || q.includes("মাধ্যাকর্ষণ")) return language === "bn" ? "মাধ্যাকর্ষণ হলো এমন একটি আকর্ষণ বল, যা ভরযুক্ত দুটি বস্তুকে একে অপরের দিকে টানে। পৃথিবীর মাধ্যাকর্ষণ আমাদের মাটিতে ধরে রাখে এবং বস্তু নিচে পড়ে। উদাহরণ: হাত থেকে বল ছেড়ে দিলে তা মাটিতে পড়ে। 🌍" : "Gravity is the attractive force between objects that have mass. Earth's gravity pulls objects toward its centre — that's why a ball falls when you let go. Try dropping a pencil (safely!) and notice the direction it moves. 🌍";
  if (q.includes("force") || q.includes("নিউটন") || q.includes("বল")) return language === "bn" ? "নিউটনের দ্বিতীয় সূত্র অনুযায়ী, বল = ভর × ত্বরণ (F = ma)। একই ভরের বস্তুর উপর বেশি বল দিলে বেশি ত্বরণ হবে। আবার একই বলের ক্ষেত্রে ভর বেশি হলে ত্বরণ কম হবে।" : "Newton's second law says F = m × a. Force equals mass multiplied by acceleration. For the same mass, more force means more acceleration. For the same force, a heavier object accelerates less. Want to test it in the Science Lab?";
  if (q.includes("fraction") || q.includes("ভগ্নাংশ")) return language === "bn" ? "ভগ্নাংশ একটি সম্পূর্ণ অংশের কতটুকু বোঝায়। যেমন ১/২ মানে দুটি সমান অংশের একটি। পিৎজাকে ৪ ভাগ করলে ১ টুকরা হলো ১/৪। লব (উপরে) অংশের সংখ্যা, হর (নিচে) মোট সমান অংশের সংখ্যা বোঝায়। 🍕" : "A fraction represents part of a whole. In 1/4, the 4 (denominator) tells you the whole is split into four equal parts, and the 1 (numerator) tells you we're looking at one part. Imagine one slice of a pizza cut into four equal slices. 🍕";
  if (q.includes("quiz") || q.includes("কুইজ")) return language === "bn" ? "চলো একটি ছোট কুইজ করি! ৪ কেজি ভরের একটি বস্তুর উপর ২০ নিউটন বল প্রয়োগ করা হলে ত্বরণ কত হবে? সূত্র: a = F ÷ m।" : "Quick challenge! A 4 kg object experiences a 20 N force. What is its acceleration? Hint: use a = F ÷ m. You can test your answer in Math Arena.";
  if (q.includes("cell") || q.includes("কোষ")) return language === "bn" ? "কোষ হলো জীবদেহের গঠন ও কাজের মৌলিক একক। নিউক্লিয়াস কোষের কার্যক্রম নিয়ন্ত্রণ করে, আর মাইটোকন্ড্রিয়া শক্তি উৎপাদনে সাহায্য করে। প্রতিটি অঙ্গাণুর আলাদা কাজ আছে। 🧬" : "A cell is the basic structural and functional unit of life. The nucleus stores genetic information and helps control cell activities. Mitochondria release usable energy. Think of a cell as a tiny city where every organelle has a job. 🧬";
  return language === "bn" ? "দারুণ প্রশ্ন! 🌱 চলো ধাপে ধাপে বুঝি। প্রথমে বলো, এই বিষয়টি সম্পর্কে তুমি আগে থেকে কী জানো? আমি তোমাকে সহজ উদাহরণ ও ছোট ছোট ইঙ্গিত দিয়ে সাহায্য করব।" : "Great question! 🌱 Let's break it into smaller steps. First, tell me what you already know about this topic. I'll help you connect the ideas with a simple example, then we can try a quick practice question.";
}

function MentorRoom() {
  const [language, setLanguage] = useState("en");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState([{ from: "alo", text: "Hey, explorer! ✨ I'm Alo. Ask me about science, maths or anything you're curious about. We can learn in বাংলা or English." }]);
  const [thinking, setThinking] = useState(false);
  const prompts = language === "bn" ? ["মাধ্যাকর্ষণ কী?", "নিউটনের সূত্র বোঝাও", "একটি কুইজ দাও"] : ["Explain gravity simply", "Help me understand force", "Give me a quick quiz"];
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

function ChallengeZone({ addXp, progress }) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(-1);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const questions = [
    { subject: "PHYSICS", q: "Which quantity is measured in newtons (N)?", options: ["Mass", "Force", "Velocity", "Time"], answer: 1, why: "The newton (N) is the SI unit of force." },
    { subject: "BIOLOGY", q: "Which part of a cell contains most of its genetic material?", options: ["Nucleus", "Cell membrane", "Cytoplasm", "Vacuole"], answer: 0, why: "The nucleus contains most of the cell's DNA in eukaryotic cells." },
    { subject: "MATHEMATICS", q: "What is 15% of 200?", options: ["15", "20", "30", "45"], answer: 2, why: "15% = 0.15, and 0.15 × 200 = 30." }
  ];
  const current = questions[index];
  function submit() { if (choice < 0 || answered) return; setAnswered(true); if (choice === current.answer) setScore((s) => s + 1); }
  function next() {
    if (index === questions.length - 1) { setFinished(true); addXp(60, "quest"); return; }
    setIndex((i) => i + 1); setChoice(-1); setAnswered(false);
  }
  function reset() { setIndex(0); setChoice(-1); setAnswered(false); setScore(0); setFinished(false); }
  return <div className="zone-content challenge-layout"><div className="challenge-banner glass-card"><div><span className="eyebrow">DAILY QUEST · MIXED SUBJECTS</span><h2>Three questions. One sharper mind.</h2><p>Test what you know and earn experience for showing up.</p><div className="quest-reward-row"><span><Zap size={13} /> 60 XP</span><span><Clock3 size={13} /> 3–5 MIN</span><span><Star size={13} /> FOUNDATION</span></div></div><div className="challenge-trophy"><Trophy size={54} /></div></div>
    <div className="quest-quiz glass-card">{!finished ? <><div className="quiz-topline"><span>QUESTION {index + 1} / {questions.length}</span><span>{score} CORRECT SO FAR</span></div><div className="quiz-step-track"><i style={{ width: ((index + 1) / questions.length * 100) + "%" }} /></div><span className="quiz-subject">{current.subject} · DAILY KNOWLEDGE CHECK</span><h3>{current.q}</h3><div className="quest-options">{current.options.map((option, i) => <button key={option} className={"quest-option" + (choice === i ? " selected" : "") + (answered && i === current.answer ? " correct" : "") + (answered && choice === i && choice !== current.answer ? " incorrect" : "")} onClick={() => !answered && setChoice(i)}><span>{String.fromCharCode(65 + i)}</span>{option}<i>{answered && i === current.answer ? <CheckCircle2 size={17} /> : choice === i ? "●" : "○"}</i></button>)}</div>{answered && <div className="quest-feedback"><strong>{choice === current.answer ? "Correct! Great thinking." : "Good try — here's why."}</strong><p>{current.why}</p></div>}<div className="quest-quiz-actions">{!answered ? <button className="button-primary" disabled={choice < 0} onClick={submit}>Check answer <ArrowRight size={15} /></button> : <button className="button-primary" onClick={next}>{index === questions.length - 1 ? "Finish quest" : "Next question"} <ArrowRight size={15} /></button>}</div></> : <div className="quest-complete"><div className="complete-burst"><Sparkles size={36} /></div><span className="eyebrow">QUEST COMPLETE</span><h2>{score} / {questions.length} correct</h2><p>You showed up, tried, and learned. That's a win.</p><div className="earned-xp"><Zap size={15} /> +60 XP earned</div><button className="button-primary" onClick={reset}>Play again <RotateCcw size={15} /></button></div>}</div>
    <div className="quest-stats-row"><div><Flame size={17} /><span><strong>{progress.streak} days</strong><small>Current streak</small></span></div><div><Trophy size={17} /><span><strong>{progress.completedQuests}</strong><small>Quests completed</small></span></div><div><Zap size={17} /><span><strong>{progress.xp.toLocaleString()} XP</strong><small>Total experience</small></span></div></div>
  </div>;
}

function Flashcards({ addXp }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState([]);
  const card = flashcards[index];
  function markKnown() {
    if (!known.includes(card.front)) { setKnown((list) => [...list, card.front]); addXp(10, "flashcard"); }
    next();
  }
  function next() { setIndex((i) => (i + 1) % flashcards.length); setFlipped(false); }
  function previous() { setIndex((i) => (i - 1 + flashcards.length) % flashcards.length); setFlipped(false); }
  return <div className="zone-content flashcard-layout"><div className="flashcard-intro glass-card"><div className="flash-garden-art"><div className="garden-orbit" /><div className="garden-flower">✿</div><span className="garden-spark spark-one">✦</span><span className="garden-spark spark-two">✧</span></div><span className="eyebrow">SMART REVISION SPACE</span><h2>Grow what you know.</h2><p>Active recall helps you remember ideas longer. Flip a card, try to explain it, then mark what you've mastered.</p><div className="flash-stats"><div><strong>{known.length} / {flashcards.length}</strong><small>CARDS MASTERED</small></div><div><strong>{Math.round(known.length / flashcards.length * 100)}%</strong><small>DECK PROGRESS</small></div></div><div className="flash-progress"><i style={{ width: (known.length / flashcards.length * 100) + "%" }} /></div></div>
    <div className="flash-study"><div className="flash-study-head"><div><span className="eyebrow">FOUNDATION DECK</span><h3>Core concepts</h3></div><span className="mini-badge">{index + 1} OF {flashcards.length}</span></div><motion.button className={"flashcard " + (flipped ? "flipped" : "")} onClick={() => setFlipped(!flipped)} whileHover={{ y: -4 }}><AnimatePresence mode="wait"><motion.div className="flashcard-inner-content" key={flipped ? "back" : "front"} initial={{ opacity: 0, rotateY: -15 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: 15 }} transition={{ duration: .22 }}><span className="flashcard-category">{card.category}</span>{flipped ? <><strong className="flashcard-definition">{card.back}</strong><small className="tap-hint">TAP TO SEE TERM</small></> : <><strong className="flashcard-term">{card.front}</strong><small className="tap-hint">TAP TO REVEAL DEFINITION</small></>}</motion.div></AnimatePresence><span className="flashcard-corner"><Sparkles size={18} /></span></motion.button><div className="flash-controls"><button className="button-ghost" onClick={previous}><ArrowLeft size={15} /> Previous</button><button className="button-primary" onClick={markKnown}><Check size={15} /> I know this <Zap size={13} /></button><button className="flash-next" onClick={next} aria-label="Next card"><ArrowRight size={17} /></button></div><div className="flashcard-tip"><Lightbulb size={15} /><span>Say the definition in your own words before you flip the card. That's active recall!</span></div></div>
  </div>;
}

function FocusMode({ progress, addXp }) {
  const [duration, setDuration] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    if (secondsLeft <= 0) {
      setRunning(false);
      setCompleted(true);
      addXp(50, "focus");
      return undefined;
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [running, secondsLeft, addXp]);
  const total = duration * 60;
  const percent = 1 - secondsLeft / total;
  const circumference = 2 * Math.PI * 104;
  const display = String(Math.floor(secondsLeft / 60)).padStart(2, "0") + ":" + String(secondsLeft % 60).padStart(2, "0");
  function chooseDuration(value) { if (running) return; setDuration(value); setSecondsLeft(value * 60); setCompleted(false); }
  function reset() { setRunning(false); setSecondsLeft(duration * 60); setCompleted(false); }
  return <div className="zone-content focus-layout"><div className="focus-main glass-card"><span className="eyebrow">DEEP WORK · DISTRACTION-FREE</span><h2>Make space to focus.</h2><p>One task. One session. Your future self will thank you.</p><div className="timer-wrap"><svg viewBox="0 0 240 240" className="timer-svg"><circle cx="120" cy="120" r="104" className="timer-track" /><motion.circle cx="120" cy="120" r="104" className="timer-progress" strokeDasharray={circumference} animate={{ strokeDashoffset: circumference * (1 - percent) }} transition={{ duration: .35 }} /></svg><div className="timer-center"><span>{completed ? "SESSION COMPLETE" : running ? "STAY IN THE FLOW" : "READY WHEN YOU ARE"}</span><strong>{display}</strong><small>{completed ? "You did it. +50 XP" : "FOCUS TIMER"}</small></div></div><div className="timer-presets">{[15, 25, 45].map((time) => <button key={time} className={duration === time ? "active" : ""} onClick={() => chooseDuration(time)}>{time} min</button>)}</div><div className="timer-actions"><button className="button-primary timer-main-button" onClick={() => { if (completed) reset(); else setRunning(!running); }}>{completed ? <><RotateCcw size={16} /> Start again</> : running ? <><Pause size={16} /> Pause session</> : <><Play size={16} fill="currentColor" /> Start focus</>}</button><button className="button-ghost" onClick={reset}><RotateCcw size={15} /> Reset</button></div></div><div className="focus-side"><div className="focus-task glass-card"><span className="eyebrow">YOUR FOCUS PLAN</span><h3>Before you begin</h3><ul><li><CheckCircle2 size={15} /> Choose one topic to work on</li><li><CheckCircle2 size={15} /> Put distractions away</li><li><CheckCircle2 size={15} /> Take a short break afterwards</li></ul><div className="focus-quote">“Small steps every day add up to big change.”</div></div><div className="focus-stats glass-card"><span className="eyebrow">YOUR FOCUS HABIT</span><div><strong>{(progress.focusMinutes / 60).toFixed(1)} hrs</strong><small>Total focused time</small></div><div><strong>{progress.streak} days</strong><small>Learning streak</small></div></div></div></div>;
}

function ProgressObservatory({ progress, setView }) {
  const skills = [{ name: "Physics", value: 68, color: "cyan" }, { name: "Mathematics", value: 54, color: "violet" }, { name: "Biology", value: 82, color: "green" }, { name: "Problem solving", value: 36, color: "orange" }];
  const badges = [{ icon: Flame, title: "Streak keeper", desc: "7 days of curiosity", earned: true }, { icon: FlaskConical, title: "Lab explorer", desc: "Tried a simulation", earned: progress.experiments > 0 }, { icon: Brain, title: "Quick thinker", desc: "Complete a quiz", earned: progress.completedQuests > 8 }, { icon: BookOpen, title: "Knowledge seeker", desc: "Complete 5 lessons", earned: progress.lessonsCompleted >= 5 }];
  return <div className="page-content"><PageIntro eyebrow="YOUR GROWTH, VISUALIZED" title="Look how far you've come." description="Learning isn't a race. Every experiment, question and revision is progress." action={<span className="path-level"><Activity size={15} /> LEARNER REPORT</span>} /><div className="progress-overview-grid"><div className="progress-total glass-card"><span className="eyebrow">TOTAL EXPERIENCE</span><div className="big-xp">{progress.xp.toLocaleString()} <small>XP</small></div><p>Every small learning action adds up. Keep collecting experience as you explore.</p><div className="xp-level-bar"><i style={{ width: Math.min(100, progress.xp % 1800 / 1800 * 100) + "%" }} /></div><div className="xp-level-foot"><span>LEVEL 04 · CURIOUS MIND</span><span>{Math.max(0, 1800 - progress.xp % 1800)} XP to next level</span></div></div><div className="progress-streak glass-card"><div className="streak-icon"><Flame size={25} fill="currentColor" /></div><span className="eyebrow">CURRENT STREAK</span><strong>{progress.streak} <small>days</small></strong><p>You've been showing up. Protect that learning habit.</p><div className="streak-week">{["M","T","W","T","F","S","S"].map((d,i)=><span className={i < Math.min(7, progress.streak) ? "active" : ""} key={i}>{i < Math.min(7, progress.streak) ? <Check size={12} /> : d}</span>)}</div></div></div>
    <div className="progress-detail-grid"><div className="mastery-panel glass-card"><div className="section-title-row"><div><span className="eyebrow">YOUR KNOWLEDGE MAP</span><h2>Skills in bloom</h2></div><span className="mini-badge">4 SKILLS</span></div>{skills.map((skill) => <div className="mastery-item" key={skill.name}><div><span>{skill.name}</span><b>{skill.value}%</b></div><i className={"mastery-bar " + skill.color}><em style={{ width: skill.value + "%" }} /></i></div>)}</div><div className="achievements-panel glass-card"><div className="section-title-row"><div><span className="eyebrow">MILESTONES & BADGES</span><h2>Your achievements</h2></div></div><div className="badge-grid">{badges.map((badge) => { const Icon = badge.icon; return <div className={"achievement-badge " + (badge.earned ? "earned" : "locked")} key={badge.title}><span><Icon size={19} /></span><strong>{badge.title}</strong><small>{badge.desc}</small>{!badge.earned && <i><LockKeyhole size={11} /></i>}</div>; })}</div></div></div><div className="progress-next glass-card"><div className="next-step-icon"><Sparkles size={19} /></div><div><span className="eyebrow">YOUR NEXT ADVENTURE</span><strong>Ready to strengthen your memory?</strong><small>Try a quick flashcard revision session and earn XP.</small></div><button className="button-secondary" onClick={() => setView("flashcards")}>Open memory garden <ArrowUpRight size={14} /></button></div></div>;
}

function Onboarding({ onFinish }) {
  const [name, setName] = useState("Explorer");
  const [level, setLevel] = useState("Class 9–10");
  return <motion.div className="onboarding-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.div className="onboarding-card glass-card" initial={{ opacity: 0, y: 24, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }}><div className="onboarding-symbol"><Sparkles size={28} /></div><span className="eyebrow">WELCOME TO YOUR UNIVERSE</span><h2>Every great journey<br />starts with curiosity.</h2><p>Let's make this learning space yours. You can change these details later.</p><label htmlFor="learner-name">What should we call you?</label><input id="learner-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={24} /><label htmlFor="learner-level">Your learning level</label><select id="learner-level" value={level} onChange={(e) => setLevel(e.target.value)}><option>Class 6–8</option><option>Class 9–10</option><option>Class 11–12</option><option>University</option></select><button className="button-primary onboarding-submit" onClick={() => onFinish(name.trim() || "Explorer", level)}>Enter my universe <ArrowRight size={16} /></button><small>ShikhoAI prototype · Demo progress is stored on this device.</small></motion.div></motion.div>;
}

function App() {
  const [view, setView] = useState("dashboard");
  const [progress, setProgress] = useState(readProgress);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [onboarding, setOnboarding] = useState(() => !window.localStorage.getItem("shikho-ai-onboarded"));
  const [learnerName, setLearnerName] = useState(() => window.localStorage.getItem("shikho-ai-name") || "Explorer");
  const [learnerLevel, setLearnerLevel] = useState(() => window.localStorage.getItem("shikho-ai-level") || "Class 9–10");
  const [toast, setToast] = useState("");
  useEffect(() => { window.localStorage.setItem("shikho-ai-progress-v2", JSON.stringify(progress)); }, [progress]);
  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); document.querySelector(".topbar-search input")?.focus(); }
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const addXp = (amount, kind) => {
    setProgress((current) => ({
      ...current,
      xp: current.xp + amount,
      completedQuests: kind === "quest" ? current.completedQuests + 1 : current.completedQuests,
      experiments: kind === "experiment" ? current.experiments + 1 : current.experiments,
      focusMinutes: kind === "focus" ? current.focusMinutes + 25 : current.focusMinutes,
      mastered: kind === "math" ? Math.min(20, current.mastered + 1) : current.mastered
    }));
    setToast("+" + amount + " XP added to your journey");
    window.setTimeout(() => setToast(""), 2600);
  };
  function finishOnboarding(name, level) {
    setLearnerName(name); setLearnerLevel(level); setOnboarding(false);
    window.localStorage.setItem("shikho-ai-onboarded", "yes"); window.localStorage.setItem("shikho-ai-name", name); window.localStorage.setItem("shikho-ai-level", level);
  }
  const zone = destinations.find((item) => item.id === view);
  const page = useMemo(() => {
    if (view === "dashboard") return <Dashboard setView={setView} progress={progress} searchQuery={searchQuery} learnerName={learnerName} />;
    if (view === "learning") return <LearningPath setView={setView} searchQuery={searchQuery} learnerLevel={learnerLevel} />;
    if (view === "quests" || view === "challenge") return <><ZoneHeader zone={{ ...destinations[3], title: "Challenge Zone" }} setView={setView} /><ChallengeZone addXp={addXp} progress={progress} /></>;
    if (view === "flashcards") return <><ZoneHeader zone={destinations[4]} setView={setView} /><Flashcards addXp={addXp} /></>;
    if (view === "mentor") return <><ZoneHeader zone={destinations[2]} setView={setView} /><MentorRoom /></>;
    if (view === "science") return <><ZoneHeader zone={destinations[0]} setView={setView} /><ScienceLab addXp={addXp} progress={progress} /></>;
    if (view === "biology") return <><ZoneHeader zone={destinations[5]} setView={setView} /><BiologyLab addXp={addXp} /></>;
    if (view === "math") return <><ZoneHeader zone={destinations[1]} setView={setView} /><MathArena addXp={addXp} /></>;
    if (view === "focus") return <><ZoneHeader zone={{ id: "focus", title: "Focus Mode", subtitle: "A quiet space for deep work", icon: Timer, color: "violet", eyebrow: "DEEP WORK SESSION", xp: 50 }} setView={setView} /><FocusMode progress={progress} addXp={addXp} /></>;
    if (view === "progress") return <ProgressObservatory progress={progress} setView={setView} />;
    return <Dashboard setView={setView} progress={progress} searchQuery={searchQuery} />;
  }, [view, progress, searchQuery, learnerName, learnerLevel]);
  return <div className="app-shell"><div className="ambient-glow ambient-left" /><div className="ambient-glow ambient-right" /><Sidebar view={view} setView={setView} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} progress={progress} learnerName={learnerName} learnerLevel={learnerLevel} /><div className="main-area"><Topbar view={view} setView={setView} progress={progress} searchQuery={searchQuery} setSearchQuery={setSearchQuery} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} learnerName={learnerName} /><main className="main-content"><AnimatePresence mode="wait">{page}</AnimatePresence></main><footer className="app-footer"><Brand small /><span>Curiosity has no limits. <b>Keep exploring.</b></span><span>SHIKHOAI · FRONTEND PROTOTYPE</span></footer></div>
    <AnimatePresence>{onboarding && <Onboarding onFinish={finishOnboarding} />}</AnimatePresence><AnimatePresence>{toast && <motion.div className="toast-message" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}><CheckCircle2 size={16} /> {toast}</motion.div>}</AnimatePresence>
  </div>;
}

export default App;
