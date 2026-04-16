import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   COURSES (same as before - unchanged)
───────────────────────────────────────────── */
const COURSES = [
  { id: "python",  name: "Python Full Stack with Machine Learning", dur: "4–6 months", tag: "Most Popular" },
  { id: "java",    name: "Java Full Stack Development",             dur: "4–5 months", tag: "High Demand"  },
  { id: "vlsi",    name: "VLSI Design & Verification",              dur: "3–5 months", tag: "Core Tech"    },
  { id: "embed",   name: "Embedded Systems",                        dur: "3–4 months", tag: "Core Tech"    },
  { id: "ai",      name: "AI & Machine Learning",                   dur: "4–6 months", tag: "Future Tech"  },
  { id: "quantum", name: "Quantum Computing",                       dur: "3–5 months", tag: "Emerging"     },
];

const COURSE_DETAILS = {
  python: {
    desc: "Master Python, Django, React JS, MySQL, REST APIs and integrate Machine Learning models into real-world full-stack applications.",
    skills: ["Python & Django Framework", "React JS & HTML/CSS/Bootstrap", "MySQL & REST APIs", "ML with Scikit-learn & Pandas", "Git, GitHub & Cloud Deployment"],
    roles: ["Full Stack Developer", "Python Developer", "ML Engineer", "Backend Developer"],
  },
  java: {
    desc: "Learn Core Java, Spring Boot, Microservices, React JS and build scalable enterprise-grade full-stack applications.",
    skills: ["Core & Advanced Java", "Spring Boot & Hibernate", "React JS Frontend", "MySQL & REST APIs", "Microservices & Docker"],
    roles: ["Java Developer", "Full Stack Engineer", "Backend Developer", "Software Engineer"],
  },
  vlsi: {
    desc: "Industry-focused VLSI training covering RTL design, verification methodologies, EDA tools and real chip design projects.",
    skills: ["Verilog & SystemVerilog", "UVM Verification", "Synopsys & Cadence Tools", "FPGA Design & Timing Analysis", "Physical Design Basics"],
    roles: ["VLSI Design Engineer", "Verification Engineer", "RTL Designer", "FPGA Engineer"],
  },
  embed: {
    desc: "Hands-on embedded systems training covering microcontrollers, RTOS, device drivers and IoT integration.",
    skills: ["C & Embedded C", "ARM Cortex & STM32", "RTOS Concepts", "I2C / SPI / UART Protocols", "IoT & Raspberry Pi"],
    roles: ["Embedded Engineer", "Firmware Developer", "IoT Developer", "Systems Engineer"],
  },
  ai: {
    desc: "Deep dive into Machine Learning, Deep Learning, NLP, Computer Vision and Generative AI with real project deployment.",
    skills: ["Python for AI/ML", "TensorFlow & PyTorch", "NLP & Computer Vision", "Generative AI & LLMs", "Model Deployment & MLOps"],
    roles: ["AI Engineer", "Data Scientist", "ML Engineer", "AI Researcher"],
  },
  quantum: {
    desc: "Cutting-edge quantum computing course covering quantum algorithms, Qiskit, quantum cryptography and future industry applications.",
    skills: ["Quantum Mechanics Basics", "Qiskit & IBM Quantum", "Quantum Algorithms", "Quantum Cryptography", "Hybrid Classical-Quantum Systems"],
    roles: ["Quantum Developer", "Research Scientist", "Quantum Analyst", "Tech Consultant"],
  },
};

/* ─────────────────────────────────────────────
   CONVERSATION FLOWS (same as before - unchanged)
───────────────────────────────────────────── */
const FLOWS = {
  switch: [
    { bot: (n) => `Got it, ${n}! Switching careers is a bold and smart move.\n\nQ1: What is your current background?`, opts: ["IT / Software background", "Non-IT / Core Engineering (Mech, Civil…)", "Commerce / Arts / Science", "Working professional in a different field"] },
    { bot: (n) => `Q2: What concerns you most about switching, ${n}?`,                                                   opts: ["Starting from scratch feels scary", "Not sure which course suits me", "Worried about placement after switching", "Cost and time investment"] },
    { bot: ()  => `Q3: What kind of role are you targeting after the switch?`,                                           opts: ["Software / Full Stack Developer (IT)", "Core Tech role (VLSI / Embedded Systems)", "AI / Data Science field", "I am open to any good opportunity"] },
    { bot: ()  => `Q4: How soon are you planning to start?`,                                                             opts: ["Immediately", "Within 1 month", "In 2–3 months", "Just exploring for now"] },
    { bot: (n) => `${n}, you've shared great inputs! Our Career Strategist will call you for a free clarity session — no pressure, just the right guidance.\n\nIf you want to know more about our courses or reach us directly:\n📞 +91 72072 51404\n📞 +91 72072 29296\n🌐 quriouzmankey.com`, opts: null, final: true },
  ],
  student: [
    { bot: (n) => `Got it, ${n}! Feeling a bit lost is totally normal — trust me, most of our top students started exactly the same way.\n\nQ1: What year are you currently in?`, opts: ["1st / 2nd Year", "3rd Year", "Final Year", "Diploma", "Recently Graduated"] },
    { bot: ()  => `Q2: What's confusing you the most right now?`,                                                                                                                  opts: ["I don't know which tech path to choose", "Friends are going IT, I feel pulled in all directions", "I'm interested but don't know how to start", "College isn't teaching industry-relevant skills"] },
    { bot: ()  => `Q3: What kind of career are you actually dreaming of?`,                                                                                                         opts: ["Software / Full Stack role (coding)", "Core technical job (VLSI / Embedded)", "AI / Data Science field", "Honestly, no idea yet — help me decide"] },
    { bot: ()  => `Q4: Is your college preparing you well for the industry?`,                                                                                                      opts: ["No industry-relevant subjects at all", "We have the subject but it is all theory", "Faculty is not skilled in real tools", "I learn more from YouTube than college"] },
    { bot: ()  => `Q5: If someone guides you step by step, do you believe you can land a good job?`,                                                                               opts: ["Yes, I just need the right guidance", "Yes, but I need placement assurance too", "I am not sure, but I am open to learn", "Yes — I am ready to work hard"] },
    { bot: (n) => `${n}, you've shared some fantastic inputs! Our Career Strategist will reach out with a free clarity call — no pressure, just pure direction.\n\nIf you'd like to know more or reach us directly:\n📞 +91 72072 51404\n📞 +91 72072 29296\n🌐 quriouzmankey.com`, opts: null, final: true },
  ],
  placed: [
    { bot: (n) => `We understand, ${n} — and you're definitely not alone. The issue is rarely the student, it's the training quality.\n\nQ1: Which type of course did you try earlier?`, opts: ["Python / Java / Web Development", "VLSI / Embedded Systems", "AI / Data Science", "Other tech course"] },
    { bot: ()  => `Q2: What do you feel was missing in that course?`,                                                                                                                    opts: ["No real projects — just theory", "No placement support after completion", "Trainer was not from the industry", "Did not get interview opportunities"] },
    { bot: ()  => `Q3: How many interviews have you attended so far?`,                                                                                                                   opts: ["None — I have not started applying", "1–3 interviews, no offer", "4–10 interviews, no offer", "Multiple rounds but not selected"] },
    { bot: ()  => `Q4: What do you think is your biggest gap right now?`,                                                                                                                opts: ["Weak technical / coding skills", "Poor interview and communication skills", "Resume and profile not industry-ready", "Lack of real project experience"] },
    { bot: (n) => `Don't worry, ${n} — we've turned around dozens of students in your exact position!\n\nIf you're interested or want to know more about our courses, please reach us:\n📞 +91 72072 51404\n📞 +91 72072 29296\n🌐 quriouzmankey.com`, opts: null, final: true },
  ],
  explore: [
    { bot: (n) => `Great, ${n}! Let's find the perfect course for you.\n\nQ1: What is your educational background?`, opts: ["Computer Science / IT", "Electronics / ECE / EEE", "Mechanical / Civil / Other Core", "Commerce / Science / Arts"] },
    { bot: ()  => `Q2: What type of tech career interests you more?`,                                                  opts: ["Software / Web Development (IT path)", "Core Engineering Tech (VLSI / Embedded)", "Artificial Intelligence / Data Science", "Emerging Tech (Quantum Computing)"] },
    { bot: ()  => `Q3: What matters most to you when choosing a course?`,                                              opts: ["Fast placement and high salary", "Deep technical knowledge", "Beginner-friendly and very practical", "Industry-recognized certification"] },
    { bot: (n) => `${n}, based on your answers our advisor will personally recommend the best course and roadmap for you!\n\nTo know more or get in touch:\n📞 +91 72072 51404\n📞 +91 72072 29296\n🌐 quriouzmankey.com`, opts: null, final: true },
  ],
};

/* ─────────────────────────────────────────────
   TIME-BASED GREETING
───────────────────────────────────────────── */
function getTimeGreeting() {
  const h = new Date().getHours();
  if (h >= 5  && h < 12) return "Good Morning! Have a great day ahead.";
  if (h >= 12 && h < 17) return "Good Afternoon! Hope your day is going well.";
  if (h >= 17 && h < 21) return "Good Evening! Hope you had a productive day.";
  return "Hello! Hope you're having a great night.";
}

/* ─────────────────────────────────────────────
   SVG ICONS
───────────────────────────────────────────── */
const RobotSVG = ({ s = 24, c = "#fff" }) => (
  <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="16" y="20" width="32" height="26" rx="6" fill={c} fillOpacity="0.15" stroke={c} strokeWidth="3"/>
    <circle cx="24" cy="33" r="4" fill={c}/>
    <circle cx="40" cy="33" r="4" fill={c}/>
    <rect x="26" y="40" width="12" height="3" rx="1.5" fill={c}/>
    <rect x="29" y="12" width="6" height="8" rx="3" fill={c}/>
    <circle cx="32" cy="10" r="3" fill={c}/>
    <rect x="8"  y="28" width="6" height="10" rx="3" fill={c}/>
    <rect x="50" y="28" width="6" height="10" rx="3" fill={c}/>
  </svg>
);

const WaSVG = ({ s = 22, c = "#fff" }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M11.999 2C6.486 2 2 6.486 2 12c0 1.76.46 3.41 1.26 4.845L2 22l5.286-1.246A9.942 9.942 0 0012 22c5.514 0 10-4.486 10-10S17.514 2 12 2zm0 18.214a8.207 8.207 0 01-4.232-1.17l-.302-.18-3.135.739.752-3.061-.197-.316A8.215 8.215 0 013.786 12c0-4.525 3.688-8.214 8.213-8.214S20.213 7.475 20.213 12c0 4.525-3.689 8.214-8.214 8.214z"/>
  </svg>
);

const SendSVG = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="#fff">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
  </svg>
);

const RestartSVG = () => (
  <svg width={14} height={14} viewBox="0 0 24 24" fill="#fff">
    <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
  </svg>
);

/* ─────────────────────────────────────────────
   TYPING DOTS
───────────────────────────────────────────── */
const Dots = () => (
  <div style={S.dotWrap}>
    {[0,1,2].map(i => <span key={i} style={{ ...S.dot, animationDelay:`${i*0.18}s` }}/>)}
  </div>
);

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function ChatbotWidget() {
  const [botOpen, setBotOpen] = useState(false);
  const [waOpen,  setWaOpen]  = useState(false);
  const [msgs,    setMsgs]    = useState([]);
  const [opts,    setOpts]    = useState([]);
  const [typing,  setTyping]  = useState(false);
  const [input,   setInput]   = useState("");
  const [phase,   setPhase]   = useState("ask_name");
  const [flowKey, setFlowKey] = useState(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [userName,setUserName]= useState("");
  const [started, setStarted] = useState(false);
  const [openCount, setOpenCount] = useState(0); // Track number of times bot opened
  const bodyRef = useRef(null);

  /* scroll to bottom */
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [msgs, typing, opts]);

  /* FIRST OPEN: after 3 seconds on page load */
  useEffect(() => {
    const firstTimer = setTimeout(() => {
      if (!started && openCount === 0) {
        setBotOpen(true);
        setOpenCount(1);
      }
    }, 3000);
    return () => clearTimeout(firstTimer);
  }, [started, openCount]);

  /* REPEAT OPEN: every 15 seconds, max 3 times total */
  useEffect(() => {
    if (!started) return;
    if (openCount >= 3) return; // Stop after 3 appearances
    
    const interval = setInterval(() => {
      // Only open if bot is not already open and under max count
      if (!botOpen && openCount < 3) {
        setBotOpen(true);
        setOpenCount(prev => prev + 1);
      }
    }, 15000); // Every 15 seconds
    
    return () => clearInterval(interval);
  }, [started, botOpen, openCount]);

  /* when bot opens for the first time → start chat */
  useEffect(() => {
    if (botOpen && !started) { 
      setStarted(true); 
      setTimeout(startChat, 400); 
    }
  }, [botOpen]); // eslint-disable-line

  /* ── push helpers ── */
  const pushBot = useCallback((text, options = []) => {
    setTyping(true);
    setOpts([]);
    setTimeout(() => {
      setTyping(false);
      setMsgs(prev => [...prev, { from:"bot", text }]);
      setOpts(options);
    }, 900);
  }, []);

  const pushUser = (text) => {
    setOpts([]);
    setMsgs(prev => [...prev, { from:"user", text }]);
  };

  /* ── initial greeting: ask name ── */
  const startChat = () => {
    setMsgs([]);
    setOpts([]);
    setPhase("ask_name");
    setFlowKey(null);
    setStepIdx(0);
    setUserName("");
    const greet = getTimeGreeting();
    setTimeout(() => {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setMsgs([{ from:"bot", text:`${greet}\n\nI'm your Quriouz Mankey Career Assistant.\n\nMay I know your name?` }]);
      }, 900);
    }, 150);
  };

  /* ── show main menu (after name is known) ── */
  const showMainMenu = (name) => {
    setPhase("main_menu");
    pushBot(
      `Great to meet you, ${name}! How can I help you today?`,
      [
        "I want to switch from Non-IT to IT / Core Tech",
        "I'm a College student and confused about my career",
        "I already tried a course, didn't get placed",
        "I want to explore courses at Quriouz Mankey",
      ]
    );
  };

  /* ── option click ── */
  const handleOpt = (text) => {
    pushUser(text);

    /* main menu → start flow */
    if (phase === "main_menu") {
      let key = null;
      if (text.includes("switch"))                            key = "switch";
      if (text.includes("student") || text.includes("College")) key = "student";
      if (text.includes("tried")   || text.includes("placed"))  key = "placed";
      if (text.includes("explore"))                           key = "explore";
      if (key) {
        setFlowKey(key);
        setStepIdx(0);
        setPhase("flow");
        const step = FLOWS[key][0];
        setTimeout(() => {
          const botText = typeof step.bot === "function" ? step.bot(userName) : step.bot;
          if (step.final) { setPhase("final"); pushBot(botText, ["View all courses", "Back to main menu"]); }
          else pushBot(botText, step.opts || []);
        }, 120);
      }
      return;
    }

    /* mid-flow */
    if (phase === "flow") {
      const steps = FLOWS[flowKey];
      const next  = stepIdx + 1;
      if (next < steps.length) {
        setStepIdx(next);
        const step = steps[next];
        const botText = typeof step.bot === "function" ? step.bot(userName) : step.bot;
        setTimeout(() => {
          if (step.final) { setPhase("final"); pushBot(botText, ["View all courses", "Back to main menu"]); }
          else pushBot(botText, step.opts || []);
        }, 120);
      }
      return;
    }

    /* courses list */
    if (phase === "courses_list") {
      if (text === "Back to main menu")  { showMainMenu(userName); return; }
      if (text === "Talk to an advisor") {
        setPhase("final");
        pushBot(`${userName}, our advisor will reach out personally.\n\nPlease contact us directly:\n📞 +91 72072 51404\n📞 +91 72072 29296\n🌐 quriouzmankey.com`, ["View all courses", "Back to main menu"]);
        return;
      }
      const course = COURSES.find(c => text === c.name);
      if (course) showCourseDetail(course.id);
      return;
    }

    /* course detail */
    if (phase === "course_detail") {
      if (text === "Back to main menu")    { showMainMenu(userName); return; }
      if (text === "View all courses")     { showCoursesList(); return; }
      if (text === "Enroll / Get Details") {
        setPhase("final");
        pushBot(`${userName}, interested in enrolling? Reach out to our team directly:\n📞 +91 72072 51404\n📞 +91 72072 29296\n🌐 quriouzmankey.com`, ["View all courses", "Back to main menu"]);
        return;
      }
      return;
    }

    /* final / after-flow options */
    if (phase === "final") {
      if (text === "View all courses")  { showCoursesList(); return; }
      if (text === "Back to main menu") { showMainMenu(userName); return; }
    }
  };

  /* ── courses list ── */
  const showCoursesList = () => {
    setPhase("courses_list");
    pushBot(
      `Here are all courses currently offered at Quriouz Mankey, ${userName}.\nTap any course to learn more:`,
      [...COURSES.map(c => c.name), "Talk to an advisor", "Back to main menu"]
    );
  };

  /* ── course detail ── */
  const showCourseDetail = (id) => {
    const c = COURSES.find(x => x.id === id);
    const d = COURSE_DETAILS[id];
    const txt =
      `${c.name}\nDuration: ${c.dur}\n\n` +
      `${d.desc}\n\n` +
      `Skills you will learn:\n${d.skills.map(s => `• ${s}`).join("\n")}\n\n` +
      `Career roles:\n${d.roles.map(r => `• ${r}`).join("\n")}\n\n` +
      `If you're interested or want to know more, please contact us:\n📞 +91 72072 51404\n📞 +91 72072 29296\n🌐 quriouzmankey.com`;
    setPhase("course_detail");
    pushBot(txt, ["Enroll / Get Details", "View all courses", "Back to main menu"]);
  };

  /* ── text input send ── */
  const handleSend = () => {
    const txt = input.trim();
    if (!txt) return;
    setInput("");
    pushUser(txt);

    /* collect name — only once */
    if (phase === "ask_name") {
      const name = txt.split(" ")[0];
      setUserName(name);
      setTimeout(() => showMainMenu(name), 120);
      return;
    }

    handleFreeQuery(txt);
  };

  /* ── free text fallback ── */
  const handleFreeQuery = (txt) => {
    const t = txt.toLowerCase();
    if (t.match(/\b(hi|hello|hey|start)\b/))             { showMainMenu(userName); return; }
    if (t.match(/\b(course|program|learn|train|study)\b/)) { showCoursesList(); return; }
    if (t.match(/\b(fee|price|cost|charge|pay)\b/))       { pushBot(`${userName}, for accurate fees and batch schedules please contact our team:\n\n📞 +91 72072 51404\n📞 +91 72072 29296\n🌐 quriouzmankey.com\n\nWe also have flexible EMI options!`, ["View all courses", "Back to main menu"]); return; }
    if (t.match(/\b(place|job|hire|employ|career)\b/))    { pushBot(`${userName}, our placement support includes:\n• Resume building & expert review\n• LinkedIn profile optimization\n• Mock technical & HR interviews\n• Job referrals & active HR network\n• Dedicated placement coordinator\n\nWe work with you until you land the job!`, ["View all courses", "Back to main menu"]); return; }
    if (t.match(/\b(location|address|where|timing|batch)\b/)) { pushBot(`Quriouz Mankey Pvt. Ltd.\nHyderabad, Telangana, India\n\nBatch timings:\n• Morning: 7:00 AM – 9:00 AM\n• Evening: 6:00 PM – 9:00 PM\n• Full Day: 8:00 AM – 6:00 PM\n• Weekend batches also available\n\nBoth classroom and online modes!`, ["View all courses", "Back to main menu"]); return; }
    const matched = COURSES.find(c => t.includes(c.id) || t.includes(c.name.toLowerCase().split(" ")[0]));
    if (matched) { showCourseDetail(matched.id); return; }
    pushBot(`${userName}, I'd love to help! Our counselors can answer in detail:\n\n📞 +91 72072 51404\n📞 +91 72072 29296\n🌐 quriouzmankey.com`, ["View all courses", "Back to main menu"]);
  };

  /* ── toggles ── */
  const toggleBot = () => { setBotOpen(v => !v); setWaOpen(false); };
  const toggleWa  = () => { setWaOpen(v => !v);  setBotOpen(false); };

  /* ─────────────────────────────────────────
     RENDER (same as before - unchanged)
  ───────────────────────────────────────── */
  return (
    <>
      <style>{`
        @keyframes qmUp    { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes qmDot   { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }
        @keyframes qmPulseBlue  { 0%{box-shadow:0 0 0 0 rgba(26,115,232,.5)}  70%{box-shadow:0 0 0 14px rgba(26,115,232,0)}  100%{box-shadow:0 0 0 0 rgba(26,115,232,0)} }
        @keyframes qmPulseGreen { 0%{box-shadow:0 0 0 0 rgba(37,211,102,.5)}  70%{box-shadow:0 0 0 14px rgba(37,211,102,0)}  100%{box-shadow:0 0 0 0 rgba(37,211,102,0)} }
        .qm-body::-webkit-scrollbar{width:5px}
        .qm-body::-webkit-scrollbar-track{background:#f4f8ff}
        .qm-body::-webkit-scrollbar-thumb{background:#c7d9f7;border-radius:4px}
        .qm-sug:hover{background:#1a73e8 !important;color:#fff !important}
        .qm-fab:hover{transform:scale(1.09)!important}
        .qm-inp:focus{border-color:#1a73e8!important;outline:none}
        .qm-wa-cta:hover{opacity:.88}
      `}</style>

      <div style={S.root}>

        {/* ═══════ CHATBOT PANEL ═══════ */}
        {botOpen && (
          <div style={S.panel}>
            {/* Header */}
            <div style={S.header}>
              <div style={S.hAva}>
                <RobotSVG s={22} c="#1a73e8" />
              </div>
              <div style={S.hInfo}>
                <div style={S.hName}>Quriouz Mankey Assistant</div>
                <div style={S.hSub}><span style={S.onDot}/>Online · Career &amp; Course Guidance</div>
              </div>
              <button style={S.iconBtn} title="Restart conversation" onClick={startChat}>
                <RestartSVG />
              </button>
            </div>

            {/* Messages — scrollable */}
            <div className="qm-body" style={S.body} ref={bodyRef}>
              {msgs.map((m, i) => (
                <div key={i} style={{ display:"flex", flexDirection:"column", alignItems: m.from==="user"?"flex-end":"flex-start", gap:3 }}>
                  {m.from === "bot" && <span style={S.botLabel}>Assistant</span>}
                  <div style={{ ...S.bubble, ...(m.from==="user" ? S.uBubble : S.bBubble) }}>
                    {m.text}
                  </div>
                </div>
              ))}

              {typing && (
                <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-start", gap:3 }}>
                  <span style={S.botLabel}>Assistant</span>
                  <Dots />
                </div>
              )}

              {!typing && opts.length > 0 && (
                <div style={S.optCol}>
                  {opts.map((o, i) => (
                    <button key={i} className="qm-sug" style={S.sug} onClick={() => handleOpt(o)}>{o}</button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <div style={S.inputRow}>
              <input
                className="qm-inp"
                style={S.inp}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSend()}
                placeholder={
                  phase === "ask_name"
                    ? "Enter your name…"
                    : "Type your question…"
                }
              />
              <button style={S.sendBtn} onClick={handleSend}><SendSVG /></button>
            </div>

            <div style={S.brand}>Quriouz Mankey · quriouzmankey.com</div>
          </div>
        )}

        {/* ═══════ WHATSAPP PANEL ═══════ */}
        {waOpen && (
          <div style={S.waPanel}>
            <div style={S.waHead}>
              <div style={{ ...S.hAva, background:"rgba(255,255,255,0.18)" }}>
                <WaSVG s={20} c="#fff" />
              </div>
              <div style={S.hInfo}>
                <div style={S.hName}>WhatsApp Chat</div>
                <div style={S.hSub}><span style={S.onDot}/>Replies within 5 mins</div>
              </div>
              <button style={S.iconBtn} onClick={() => setWaOpen(false)}>
                <svg width={14} height={14} viewBox="0 0 24 24" fill="#fff">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
            </div>
            <div style={S.waBody}>
              <div style={S.waBox}>
                <div style={S.waHi}>Hey there!</div>
                <p style={S.waP}>Have questions about our courses? Our counselors are ready to help — fees, batches, and enrollment guidance, all in one call.</p>
              </div>
              <div style={{ marginBottom:14 }}>
                <div style={S.waNum}>📞 +91 72072 51404</div>
                <div style={S.waNum}>📞 +91 72072 29296</div>
              </div>
              <a
                href="https://wa.me/917207251404?text=Hi!%20I'm%20interested%20in%20Quriouz%20Mankey%20courses.%20Please%20help%20me."
                target="_blank" rel="noopener noreferrer"
                className="qm-wa-cta"
                style={S.waCta}
              >
                <WaSVG s={17} c="#fff" /> Start WhatsApp Chat
              </a>
            </div>
          </div>
        )}

        {/* ═══════ FAB BUTTONS ═══════ */}
        <div style={S.fabRow}>

          {/* ── AI Bot FAB ── */}
          <div style={S.fabCol}>
            {!botOpen && (
              <div style={S.tagBlue}>
                <RobotSVG s={13} c="#fff" />
                <span>Ask AI</span>
              </div>
            )}
            <button
              className="qm-fab"
              style={{ ...S.fab, background:"linear-gradient(135deg,#1a73e8,#0d47a1)", animation:"qmPulseBlue 2.2s infinite" }}
              onClick={toggleBot}
              title="Open AI Assistant"
            >
              {botOpen
                ? <svg width={21} height={21} viewBox="0 0 24 24" fill="#fff"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                : <RobotSVG s={26} c="#fff" />
              }
            </button>
          </div>

          {/* ── WhatsApp FAB (GREEN) ── */}
          <div style={S.fabCol}>
            {!waOpen && (
              <div style={S.tagGreen}>
                <WaSVG s={12} c="#fff" />
                <span>WhatsApp</span>
              </div>
            )}
            <button
              className="qm-fab"
              style={{ ...S.fab, background:"linear-gradient(135deg,#25D366,#128C7E)", boxShadow:"0 4px 18px rgba(37,211,102,0.45)", animation:"qmPulseGreen 2.6s infinite" }}
              onClick={toggleWa}
              title="Chat on WhatsApp"
            >
              <WaSVG s={26} c="#fff" />
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   STYLES (same as before - unchanged)
───────────────────────────────────────────── */
const S = {
  root: {
    position:"fixed", bottom:26, right:26, zIndex:99999,
    display:"flex", flexDirection:"column", alignItems:"flex-end", gap:12,
    fontFamily:"'Segoe UI',system-ui,sans-serif",
  },

  /* Panel */
  panel: {
    width:330, maxWidth:"calc(100vw - 52px)",
    background:"#fff", borderRadius:20,
    boxShadow:"0 16px 48px rgba(26,115,232,0.17),0 2px 8px rgba(0,0,0,0.06)",
    display:"flex", flexDirection:"column",
    border:"1.5px solid #dde8fb",
    animation:"qmUp 0.28s ease-out",
    maxHeight:"70vh", overflow:"hidden",
  },

  /* Header */
  header: {
    background:"linear-gradient(135deg,#1a73e8 0%,#0d47a1 100%)",
    padding:"13px 14px", display:"flex", alignItems:"center", gap:10, flexShrink:0,
  },
  hAva: {
    width:38, height:38, borderRadius:"50%", background:"#fff",
    display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
  },
  hInfo: { flex:1, minWidth:0 },
  hName: { color:"#fff", fontWeight:700, fontSize:13.5, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" },
  hSub:  { color:"rgba(255,255,255,0.82)", fontSize:10.5, display:"flex", alignItems:"center", gap:5, marginTop:2 },
  onDot: { width:7, height:7, background:"#7effa0", borderRadius:"50%", display:"inline-block", flexShrink:0 },
  iconBtn: {
    background:"rgba(255,255,255,0.15)", border:"none", color:"#fff",
    width:30, height:30, borderRadius:"50%", cursor:"pointer",
    display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
  },

  /* Body */
  body: {
    flex:1, overflowY:"auto", padding:"14px 13px 10px",
    background:"#f4f8ff", display:"flex", flexDirection:"column",
    gap:10, minHeight:180, scrollBehavior:"smooth",
  },
  botLabel: { fontSize:10, color:"#5a81c4", fontWeight:600, marginLeft:2, letterSpacing:"0.03em" },

  /* Bubbles */
  bubble:  { maxWidth:"83%", padding:"10px 13px", fontSize:13.5, lineHeight:1.65, whiteSpace:"pre-line", wordBreak:"break-word", borderRadius:16 },
  bBubble: { background:"#fff", color:"#1a1a2e", borderRadius:"4px 16px 16px 16px", boxShadow:"0 1px 3px rgba(26,115,232,0.09)", border:"1px solid #e0eafd" },
  uBubble: { background:"linear-gradient(135deg,#1a73e8,#0d47a1)", color:"#fff", borderRadius:"16px 16px 4px 16px" },

  /* Typing */
  dotWrap: { background:"#fff", border:"1px solid #e0eafd", borderRadius:"4px 16px 16px 16px", padding:"10px 14px", display:"flex", gap:5, alignItems:"center", boxShadow:"0 1px 3px rgba(26,115,232,0.09)" },
  dot:     { width:7, height:7, background:"#1a73e8", borderRadius:"50%", display:"inline-block", animation:"qmDot 1.2s infinite" },

  /* Suggestions */
  optCol: { display:"flex", flexDirection:"column", gap:7, marginTop:2 },
  sug: {
    background:"#fff", border:"1.5px solid #1a73e8", color:"#1a73e8",
    borderRadius:20, padding:"9px 15px", fontSize:12.5, fontWeight:600,
    cursor:"pointer", textAlign:"left", transition:"all 0.16s", fontFamily:"inherit", lineHeight:1.4,
  },

  /* Input */
  inputRow: { display:"flex", alignItems:"center", gap:8, padding:"10px 12px", borderTop:"1.5px solid #e8f0fe", background:"#fff", flexShrink:0 },
  inp:      { flex:1, border:"1.5px solid #ccdaf8", borderRadius:22, padding:"9px 14px", fontSize:13, fontFamily:"inherit", color:"#1a1a2e", background:"#f8faff", boxSizing:"border-box", transition:"border 0.18s" },
  sendBtn:  { background:"linear-gradient(135deg,#1a73e8,#0d47a1)", border:"none", borderRadius:"50%", width:38, height:38, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 },
  brand:    { textAlign:"center", fontSize:10, color:"#a0b4d6", padding:"5px 0 7px", background:"#fff", borderTop:"1px solid #eef3fd", flexShrink:0 },

  /* WhatsApp panel */
  waPanel: { width:310, maxWidth:"calc(100vw - 52px)", background:"#fff", borderRadius:20, boxShadow:"0 12px 40px rgba(37,211,102,0.13),0 2px 8px rgba(0,0,0,0.06)", overflow:"hidden", border:"1.5px solid #c8f0d8", animation:"qmUp 0.28s ease-out" },
  waHead:  { background:"linear-gradient(135deg,#075E54,#128C7E)", padding:"13px 14px", display:"flex", alignItems:"center", gap:10 },
  waBody:  { padding:16 },
  waBox:   { background:"#f0fdf6", borderRadius:12, padding:13, borderLeft:"3px solid #25D366", marginBottom:12 },
  waHi:    { fontSize:14, fontWeight:700, color:"#075E54", marginBottom:5 },
  waP:     { fontSize:13, color:"#1a3a2a", lineHeight:1.65, margin:0 },
  waNum:   { fontSize:13, color:"#128C7E", fontWeight:700, padding:"2px 0" },
  waCta:   { background:"linear-gradient(135deg,#25D366,#128C7E)", color:"#fff", border:"none", borderRadius:12, padding:"12px 16px", width:"100%", fontSize:13.5, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8, textDecoration:"none", fontFamily:"inherit", boxSizing:"border-box", transition:"opacity 0.15s" },

  /* FABs */
  fabRow: { display:"flex", gap:12, alignItems:"flex-end" },
  fabCol: { display:"flex", flexDirection:"column", alignItems:"center", gap:6 },

  tagBlue: {
    background:"#1a73e8", color:"#fff", fontSize:10.5, fontWeight:700,
    borderRadius:20, padding:"4px 10px", whiteSpace:"nowrap",
    boxShadow:"0 2px 8px rgba(26,115,232,0.3)",
    display:"flex", alignItems:"center", gap:4,
  },
  tagGreen: {
    background:"#25D366", color:"#fff", fontSize:10.5, fontWeight:700,
    borderRadius:20, padding:"4px 10px", whiteSpace:"nowrap",
    boxShadow:"0 2px 8px rgba(37,211,102,0.35)",
    display:"flex", alignItems:"center", gap:4,
  },

  fab: {
    width:56, height:56, borderRadius:"50%", border:"none", cursor:"pointer",
    display:"flex", alignItems:"center", justifyContent:"center",
    position:"relative", transition:"transform 0.2s",
    boxShadow:"0 4px 18px rgba(26,115,232,0.4)",
  },
};