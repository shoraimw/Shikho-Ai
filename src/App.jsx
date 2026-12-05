import { useMemo, useState } from "react";

const destinations = [
  { id: "science", title: "Science Lab", subtitle: "Experiment & discover", icon: "⚗️", color: "cyan", tag: "INTERACTIVE LAB", progress: 68, position: "science" },
  { id: "math", title: "Math Arena", subtitle: "Solve the unknown", icon: "π", color: "violet", tag: "PUZZLE WORLD", progress: 42, position: "math" },
  { id: "mentor", title: "Alo AI Mentor", subtitle: "Your learning companion", icon: "✦", color: "pink", tag: "ASK & UNDERSTAND", progress: 0, position: "mentor" },
  { id: "challenge", title: "Challenge Zone", subtitle: "Prove your mastery", icon: "♜", color: "orange", tag: "DAILY QUEST", progress: 80, position: "challenge" },
  { id: "progress", title: "Progress Observatory", subtitle: "See how far you've come", icon: "↗", color: "green", tag: "YOUR JOURNEY", progress: 56, position: "progress" }
];

function Brand() {
  return (
    <div className="brand-lockup">
      <div className="brand-mark"><span>✦</span></div>
      <div>
        <div className="brand-name">shikho<span>ai</span></div>
        <div className="brand-caption">LEARNING UNIVERSE</div>
      </div>
    </div>
  );
}

function Topbar({ view, setView, openZone, liteMode, setLiteMode }) {
  return (
    <header className="topbar">
      <Brand />
      <nav className="top-nav" aria-label="Main navigation">
        <button className={view === "world" ? "nav-link active" : "nav-link"} onClick={() => setView("world")}>Explore</button>
        <button className={view === "zone" ? "nav-link active" : "nav-link"} onClick={() => openZone("progress")}>Learning path</button>
        <button className="nav-link" onClick={() => openZone("challenge")}>My quests <span className="nav-dot" /></button>
      </nav>
      <div className="top-actions">
        <button className={liteMode ? "mode-toggle selected" : "mode-toggle"} onClick={() => setLiteMode(!liteMode)} title="Switch visual mode">
          <span>{liteMode ? "▤" : "◈"}</span><span className="mode-label">{liteMode ? "Lite view" : "3D view"}</span>
        </button>
        <div className="streak-pill"><span>🔥</span> 7 day streak</div>
        <button className="profile-chip" onClick={() => openZone("progress")} aria-label="Open learner profile">
          <span className="avatar">E</span><span className="profile-name">Explorer</span><span className="chevron">⌄</span>
        </button>
      </div>
    </header>
  );
}

function StatCard({ icon, label, value, detail, color }) {
  return (
    <div className="stat-card">
      <div className={"stat-icon " + color}>{icon}</div>
      <div className="stat-copy">
        <span className="stat-label">{label}</span>
        <strong>{value}</strong>
        <small>{detail}</small>
      </div>
    </div>
  );
}

function WorldMap({ openZone, liteMode }) {
  return (
    <div className={liteMode ? "universe-stage lite-stage" : "universe-stage"}>
      <div className="stage-stars" />
      <div className="stage-orbit orbit-one" />
      <div className="stage-orbit orbit-two" />
      <div className="stage-glow glow-one" />
      <div className="stage-glow glow-two" />
      <div className="central-world">
        <div className="world-ring ring-a" />
        <div className="world-ring ring-b" />
        <div className="world-core">
          <div className="core-spark">✦</div>
          <div className="core-title">YOUR<br />UNIVERSE</div>
          <div className="core-subtitle">5 WORLDS TO EXPLORE</div>
        </div>
        <div className="core-platform" />
      </div>
      {destinations.map((zone) => (
        <button key={zone.id} className={"world-node node-" + zone.position + " " + zone.color} onClick={() => openZone(zone.id)}>
          <span className="node-platform"><span className="node-icon">{zone.icon}</span></span>
          <span className="node-label">
            <strong>{zone.title}</strong>
            <small>{zone.subtitle}</small>
          </span>
          {zone.id === "science" && <span className="node-ping" />}
        </button>
      ))}
      <div className="map-coordinates">SECTOR 04 <span>•</span> KNOWLEDGE GALAXY</div>
      <div className="map-hint"><span className="hint-pulse" /> SELECT A WORLD TO ENTER</div>
    </div>
  );
}

function DailyMission({ openZone }) {
  return (
    <aside className="side-column">
      <div className="mission-card">
        <div className="card-kicker"><span className="kicker-dot" /> TODAY'S MISSION</div>
        <div className="mission-art">
          <div className="mission-orbit" />
          <div className="mission-crystal">✧</div>
          <span className="mission-star star-a">✦</span>
          <span className="mission-star star-b">·</span>
          <span className="mission-star star-c">✧</span>
        </div>
        <h3>Force of nature</h3>
        <p>Discover how force changes the motion of an object.</p>
        <div className="mission-meta"><span>⚡ 120 XP</span><span>◷ 8 min</span></div>
        <button className="primary-button full-button" onClick={() => openZone("science")}>Start mission <span>↗</span></button>
      </div>
      <div className="weekly-card">
        <div className="section-heading compact">
          <div><span className="eyebrow">YOUR ACTIVITY</span><h3>Weekly focus</h3></div>
          <span className="tiny-badge">THIS WEEK</span>
        </div>
        <div className="week-bars">
          {[{d:"M",h:34},{d:"T",h:58},{d:"W",h:44},{d:"T",h:80},{d:"F",h:64},{d:"S",h:92},{d:"S",h:20}].map((day, i) => (
            <div className="week-day" key={i}>
              <div className="week-track"><span style={{ height: day.h + "%" }} className={i === 5 ? "week-fill today" : "week-fill"} /></div>
              <small>{day.d}</small>
            </div>
          ))}
        </div>
        <div className="weekly-foot"><span><b>4.5 hrs</b> learning time</span><span className="positive">+18% ↗</span></div>
      </div>
    </aside>
  );
}

function WorldView({ openZone, liteMode }) {
  return (
    <>
      <section className="welcome-row">
        <div>
          <div className="eyebrow"><span className="live-dot" /> YOUR PERSONAL LEARNING SPACE</div>
          <h1>Ready to explore,<br /><span>Explorer?</span></h1>
          <p className="welcome-copy">Every question is a doorway. Pick a world and see where curiosity takes you.</p>
        </div>
        <div className="level-card">
          <div className="level-top"><span className="level-emblem">✧</span><div><small>YOUR CURRENT RANK</small><strong>Curious Mind <span>LV. 04</span></strong></div></div>
          <div className="level-progress"><span style={{ width: "68%" }} /></div>
          <div className="level-foot"><span>1,240 XP earned</span><span>1,800 XP to next level</span></div>
        </div>
      </section>
      <section className="stats-row">
        <StatCard icon="⚡" label="TOTAL XP" value="1,240" detail="+120 this week" color="stat-violet" />
        <StatCard icon="🎯" label="SKILLS MASTERED" value="12 / 20" detail="Keep your momentum" color="stat-cyan" />
        <StatCard icon="🏆" label="QUESTS COMPLETE" value="08" detail="2 quests in progress" color="stat-gold" />
        <StatCard icon="◷" label="LEARNING TIME" value="4.5 hrs" detail="This week" color="stat-pink" />
      </section>
      <section className="explore-layout">
        <div className="world-column">
          <div className="section-heading">
            <div><span className="eyebrow">CHOOSE YOUR ADVENTURE</span><h2>The learning universe</h2></div>
            <span className="world-counter">05 <span>/ 05 WORLDS</span></span>
          </div>
          <WorldMap openZone={openZone} liteMode={liteMode} />
          <div className="world-legend"><span><i className="legend-dot available" /> Available to explore</span><span><i className="legend-dot progress" /> Learning in progress</span><span>✦ More worlds coming soon</span></div>
        </div>
        <DailyMission openZone={openZone} />
      </section>
      <section className="continue-section">
        <div className="section-heading">
          <div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Continue your journey</h2></div>
          <button className="text-button" onClick={() => openZone("science")}>View learning path ↗</button>
        </div>
        <button className="continue-card" onClick={() => openZone("science")}>
          <div className="continue-thumb"><span>⚛</span><i className="thumb-orbit" /></div>
          <div className="continue-info"><span className="subject-tag">PHYSICS · CLASS 9</span><strong>Newton's Laws of Motion</strong><small>Lesson 03 · Force and acceleration</small><div className="continue-progress"><span /></div></div>
          <div className="continue-percent"><strong>68%</strong><small>completed</small></div>
          <span className="continue-arrow">→</span>
        </button>
      </section>
    </>
  );
}

function ZoneHeader({ zone, onBack }) {
  return (
    <div className="zone-header">
      <button className="back-button" onClick={onBack}>← <span>Back to universe</span></button>
      <div className="zone-title-row">
        <div className={"zone-big-icon " + zone.color}>{zone.icon}</div>
        <div><span className="eyebrow">{zone.tag}</span><h1>{zone.title}</h1><p>{zone.subtitle}</p></div>
      </div>
    </div>
  );
}

function ScienceLab() {
  const [force, setForce] = useState(12);
  const [mass, setMass] = useState(4);
  const acceleration = force / mass;
  return (
    <div className="lab-layout">
      <div className="lab-main panel">
        <div className="panel-heading"><div><span className="eyebrow">VIRTUAL EXPERIMENT 01</span><h2>Newton's second law</h2></div><span className="experiment-status"><i /> LIVE SIMULATION</span></div>
        <p className="panel-intro">Change the applied force or the object's mass. Watch how its acceleration responds.</p>
        <div className="physics-scene">
          <div className="scene-label">FRICTIONLESS SURFACE <span>•</span> EXPERIMENT MODE</div>
          <div className="physics-grid" />
          <div className="force-arrow" style={{ width: Math.max(34, force * 4) + "px" }}><span>F = {force} N</span><i /></div>
          <div className="physics-object" style={{ transform: "translateX(" + Math.min(force * 2.2, 76) + "px)" }}>
            <div className="object-top" /><div className="object-front"><strong>{mass}</strong><small>kg</small></div><div className="object-side" />
          </div>
          <div className="scene-ground" />
          <div className="scene-caption">OBJECT A <span>·</span> VARIABLE MASS</div>
        </div>
        <div className="formula-strip"><span>NEWTON'S LAW</span><strong>F = m × a</strong><span className="formula-note">Force = mass × acceleration</span></div>
        <div className="experiment-controls">
          <div className="control-group"><div className="control-label"><span>Applied force</span><strong>{force} <small>N</small></strong></div><input aria-label="Applied force" type="range" min="0" max="30" value={force} onChange={(e) => setForce(Number(e.target.value))} /><div className="range-labels"><small>0 N</small><small>30 N</small></div></div>
          <div className="control-group"><div className="control-label"><span>Object mass</span><strong>{mass} <small>kg</small></strong></div><input aria-label="Object mass" type="range" min="1" max="10" value={mass} onChange={(e) => setMass(Number(e.target.value))} /><div className="range-labels"><small>1 kg</small><small>10 kg</small></div></div>
        </div>
      </div>
      <div className="lab-side">
        <div className="result-card panel"><span className="eyebrow">CALCULATED RESULT</span><div className="result-value">{acceleration.toFixed(2)}<small>m/s²</small></div><p>Acceleration of the object</p><div className="result-equation">{force} ÷ {mass} = <b>{acceleration.toFixed(2)}</b></div></div>
        <div className="alo-card panel"><div className="alo-heading"><span className="alo-avatar">✦</span><div><strong>Alo's insight</strong><small>LEARNING COMPANION · DEMO</small></div><span className="online-indicator" /></div><p>{force === 0 ? "No force is being applied, so the object's acceleration is zero in this simplified experiment." : "With " + mass + " kg of mass and " + force + " N of force, acceleration is " + acceleration.toFixed(2) + " m/s². Keep the mass fixed and increase force to see acceleration rise."}</p><div className="insight-tip">✧ <span>Try doubling the force while keeping mass constant.</span></div></div>
        <div className="concept-card"><span>REMEMBER THIS</span><strong>More force = more acceleration</strong><p>For the same mass, acceleration increases when the applied force increases.</p></div>
      </div>
    </div>
  );
}

function MathArena() {
  const [choice, setChoice] = useState("");
  const [checked, setChecked] = useState(false);
  const correct = choice === "4";
  return (
    <div className="math-layout">
      <div className="math-hero panel"><span className="eyebrow">LEVEL 02 · ALGEBRA GATE</span><div className="math-symbol">π</div><h2>Unlock the pattern</h2><p>Use what you know. Find the missing value to open the next gate.</p><div className="math-sequence"><span>3x + 5</span><i>=</i><b>17</b></div><div className="math-answer-grid">{["3","4","5","6"].map((answer) => <button key={answer} className={choice === answer ? "answer-choice selected" : "answer-choice"} onClick={() => { setChoice(answer); setChecked(false); }}>{answer}</button>)}</div><button className="primary-button" disabled={!choice} onClick={() => setChecked(true)}>Check answer <span>→</span></button>{checked && <div className={correct ? "feedback correct" : "feedback incorrect"}>{correct ? "✦ Correct! x = 4. Gate unlocked. +40 XP" : "Not quite. Subtract 5 first, then divide both sides by 3."}</div>}</div>
      <div className="math-side"><div className="panel skill-panel"><span className="eyebrow">YOUR MATH SKILLS</span><h3>Building momentum</h3><div className="skill-line"><span>Number sense</span><b>82%</b><i><em style={{ width: "82%" }} /></i></div><div className="skill-line"><span>Algebra</span><b>54%</b><i><em style={{ width: "54%" }} /></i></div><div className="skill-line"><span>Geometry</span><b>36%</b><i><em style={{ width: "36%" }} /></i></div></div><div className="alo-card panel"><div className="alo-heading"><span className="alo-avatar">✦</span><div><strong>Need a hint?</strong><small>ALO'S GUIDANCE</small></div></div><p>First subtract 5 from both sides. Then divide by 3 to isolate x. What value do you get?</p></div></div>
    </div>
  );
}

function MentorZone() {
  const [messages, setMessages] = useState([{ from: "alo", text: "Hey there, explorer! ✨ I'm Alo. What are you curious about today?" }]);
  const [draft, setDraft] = useState("");
  const [language, setLanguage] = useState("en");
  const prompts = language === "bn"
    ? ["মাধ্যাকর্ষণ বাংলায় বোঝাও", "আমাকে একটি বিজ্ঞান কুইজ দাও", "ভগ্নাংশ বুঝতে পারছি না"]
    : ["Explain gravity in Bangla", "Give me a science quiz", "I don't understand fractions"];
  function send(text) {
    const clean = text.trim();
    if (!clean) return;
    const reply = language === "bn"
      ? "দারুণ প্রশ্ন! চলো বিষয়টি ছোট ছোট ধাপে বুঝি। প্রথমে বলো, এই বিষয়টি সম্পর্কে তুমি আগে থেকে কী জানো? তারপর আমরা একটি উদাহরণ দেখব। 🌱"
      : "Great question! Let's break it into smaller steps. First, tell me what you already understand about this topic. Then we can explore an example together. 🌱";
    setMessages((current) => [...current, { from: "you", text: clean }, { from: "alo", text: reply }]);
    setDraft("");
  }
  return (
    <div className="mentor-layout">
      <div className="mentor-profile panel"><div className="mentor-orb"><span>✦</span><i /><b /></div><span className="eyebrow">YOUR LEARNING COMPANION</span><h2>Meet Alo.</h2><p>A friendly guide for curious minds. Ask questions, explore ideas and learn at your own pace.</p><div className="mentor-tags"><span>বাংলা + English</span><span>Patient explanations</span><span>Step-by-step hints</span></div><div className="demo-disclaimer">Prototype preview: Alo's replies are scripted examples, not live AI responses.</div></div>
      <div className="chat-panel panel"><div className="chat-top"><div><strong>Chat with Alo</strong><small><i /> READY TO EXPLORE</small></div><div className="chat-tools"><button className={language === "bn" ? "chat-language active" : "chat-language"} onClick={() => setLanguage("bn")}>বাংলা</button><button className={language === "en" ? "chat-language active" : "chat-language"} onClick={() => setLanguage("en")}>EN</button></div></div><div className="chat-messages">{messages.map((message, index) => <div className={"chat-message " + message.from} key={index}><span className="chat-avatar">{message.from === "alo" ? "✦" : "E"}</span><div><small>{message.from === "alo" ? "ALO" : "YOU"}</small><p>{message.text}</p></div></div>)}</div><div className="prompt-chips">{prompts.map((prompt) => <button key={prompt} onClick={() => send(prompt)}>{prompt}</button>)}</div><form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(draft); }}><input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask anything you're curious about..." /><button type="submit" aria-label="Send message">↑</button></form></div>
    </div>
  );
}

function ChallengeZone() {
  const [selected, setSelected] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const answers = [{ value: "A", text: "The object's colour" }, { value: "B", text: "The object's mass and acceleration" }, { value: "C", text: "The object's temperature" }];
  return (
    <div className="challenge-layout">
      <div className="challenge-banner panel"><div><span className="eyebrow">DAILY QUEST · PHYSICS</span><h2>The force challenge</h2><p>One question. One new skill. Keep your streak alive.</p><div className="quest-rewards"><span>⚡ 120 XP</span><span>◷ 3 MIN</span><span>✦ BEGINNER</span></div></div><div className="challenge-trophy">🏆</div></div>
      <div className="quiz-card panel"><div className="quiz-progress"><span>QUESTION 01</span><span>1 OF 3</span></div><div className="quiz-progress-track"><i /></div><h3>According to Newton's second law, the net force on an object is equal to...</h3><div className="quiz-options">{answers.map((answer) => <button key={answer.value} className={selected === answer.value ? "quiz-option selected" : "quiz-option"} onClick={() => { setSelected(answer.value); setSubmitted(false); }}><span>{answer.value}</span>{answer.text}<i>{selected === answer.value ? "●" : "○"}</i></button>)}</div><button className="primary-button" disabled={!selected} onClick={() => setSubmitted(true)}>Submit answer <span>→</span></button>{submitted && <div className={selected === "B" ? "feedback correct" : "feedback incorrect"}>{selected === "B" ? "Correct! Force equals mass multiplied by acceleration. +120 XP" : "Almost! Remember the formula F = m × a. Give it another try."}</div>}</div>
    </div>
  );
}

function ProgressZone() {
  const skills = [{ name: "Physics", value: 68, color: "cyan" }, { name: "Mathematics", value: 54, color: "violet" }, { name: "Chemistry", value: 82, color: "green" }, { name: "Biology", value: 36, color: "orange" }];
  return (
    <div className="progress-layout"><div className="panel mastery-panel"><span className="eyebrow">YOUR KNOWLEDGE MAP</span><h2>Every step counts.</h2><p className="panel-intro">A snapshot of your learning journey. Keep exploring to strengthen each skill.</p>{skills.map((skill) => <div className="mastery-row" key={skill.name}><div><span>{skill.name}</span><b>{skill.value}%</b></div><i className={"mastery-track " + skill.color}><em style={{ width: skill.value + "%" }} /></i></div>)}</div><div className="progress-side"><div className="panel achievement-panel"><span className="eyebrow">RECENT ACHIEVEMENT</span><div className="achievement-medal">🏅</div><h3>Curiosity streak</h3><p>You've shown up to learn 7 days in a row. That's how mastery begins.</p><span className="achievement-tag">STREAK KEEPER</span></div><div className="panel next-step"><span className="eyebrow">SUGGESTED NEXT STEP</span><h3>Strengthen your biology basics</h3><p>Try a 10-minute cell structure exploration.</p><span>Recommended from your learning activity ↗</span></div></div></div>
  );
}

function ZoneView({ zoneId, setView }) {
  const zone = destinations.find((item) => item.id === zoneId) || destinations[0];
  return (
    <>
      <ZoneHeader zone={zone} onBack={() => setView("world")} />
      {zoneId === "science" && <ScienceLab />}
      {zoneId === "math" && <MathArena />}
      {zoneId === "mentor" && <MentorZone />}
      {zoneId === "challenge" && <ChallengeZone />}
      {zoneId === "progress" && <ProgressZone />}
    </>
  );
}

function App() {
  const [view, setView] = useState("world");
  const [activeZone, setActiveZone] = useState("science");
  const [liteMode, setLiteMode] = useState(false);
  const activeDestination = useMemo(() => destinations.find((zone) => zone.id === activeZone), [activeZone]);
  function openZone(id) {
    setActiveZone(id);
    setView("zone");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <div className={liteMode ? "app lite-mode" : "app"}>
      <div className="ambient ambient-a" /><div className="ambient ambient-b" /><div className="ambient ambient-c" />
      <Topbar view={view} setView={setView} openZone={openZone} liteMode={liteMode} setLiteMode={setLiteMode} />
      <main className="main-shell">
        {view === "world" ? <WorldView openZone={openZone} liteMode={liteMode} /> : <ZoneView zoneId={activeDestination ? activeDestination.id : activeZone} setView={setView} />}
      </main>
      <footer className="app-footer"><Brand /><span>Curiosity has no limits. <b>Keep exploring.</b></span><span>ROUND 1 · FRONTEND CONCEPT</span></footer>
    </div>
  );
}

export default App;
