const { useState, useEffect } = React;
const html = htm.bind(React.createElement);

const ME = {
  first: "Ramases", last: "Catangay", initials: "RC",
  school: "ADAMSOM University", program: "BS in Information Technology", year: "Year 1, BLOCK 101", id: "202610300", valid: "May 2030",
  email: "ranases.catangay@adamson.edu.ph", github: "https://github.com/",
  toolbox: ["JavaScript", "React", "Python", "C#", "Git", "HTML", "CSS" ],
  enrolled: ["FOP Lab", "FOP Lec", "ITC Lab", "ITC Lec", "DLC Lab"],
  about: [
    "I am an Information Technology student building foundational skills in programming and front-end web development. I enjoy turning ideas into simple, working pages and programs using HTML, CSS, JavaScript, and C#, while learning how clean structure and readable code make software easier to maintain. Right now, I am focused on strengthening my problem-solving habits, practicing version control, and documenting what I build as I grow."
  ],
  timeline: [
    ["BS Information Technology, Adamsom University", "2026 to 2030"],
    ["STEM Strand, Paco Catholic High School", "2023 to 2026."]
  ],
  stickers: [["Dean’s Lister", "Manifesting"], ["FOP Team Leader", "5 members"], ["Still Learning"], ["Sana pumasa"]]
    
};
const TYPES = ["All", "Coursework"];
const PROJECTS = [
  {
    id: "loadtopup", code: "FOP", type: "Coursework",
    title: "Automatic Load Top-Up", term: "Sem 1st, Year 1", grade: "A",
    sum: "Adds bonus load automatically based on the amount and the network",
    built: "A C# program that takes the amount of load a user buys and works out the extra amount to add. The bonus changes depending on the amount loaded and the type of network.",
    learned: "Using conditions and clean logic to handle many amount and network combinations.",
    tools: "C#",
    team: "Solo",
    out: "TODO: result or outcome",
    remark: "TODO: lecturer's feedback"
  },
  {
    id: "warehouse", Class: "FOP", type: "Coursework",
    title: "Warehouse System", term: "Sem 1st, Year 1", grade: "A",
    sum: "Role-based system for managing products, stock and orders",
    built: "A C# system with three logins. Warehouse staff add products and stock. Users order from available stock, which reduces the quantity. Admins manage user accounts and view all users, products and orders. Everything is stored in memory.",
    learned: "Input validation: no spaces in usernames or passwords, no duplicate or blank products, and no negative quantities.",
    tools: "C#",
    team: "Group (Team Leader)",
    out: "TODO: result or outcome",
    remark: "TODO: lecturer's feedback"
  },
  {
    id: "phspots", Class: "ITC", type: "Coursework",
    title: "Beautiful Spots in the Philippines", term: "Sem 1st, Year 1", grade: "A",
    sum: "Website showcasing 5 beautiful places in the Philippines",
    built: "A website featuring five beautiful spots in the Philippines, with photos and videos for each one.",
    learned: "Structuring a multi-section page and embedding images and video.",
    tools: "HTML",
    team: "Solo",
    out: "TODO: result or outcome",
    remark: "TODO: lecturer's feedback"
  }
];

function Barcode({ text }) {
  const bars = [...(text + text)].map((ch, i) => 1 + ((ch.charCodeAt(0) * (i + 3)) % 4));
  return html`<div class="bars" aria-hidden="true">${bars.map((w, i) => html`<i key=${i} style=${{ width: w + "px", marginRight: (i % 3 === 0 ? 3 : 0) + "px" }}></i>`)}</div>`;
}

function IdCard() {
  const [flip, setFlip] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: -((e.clientY - r.top) / r.height - 0.5) * 16, y: ((e.clientX - r.left) / r.width - 0.5) * 16 });
  };
  return html`<div class="hang">
    <div class="strap" aria-hidden="true"></div>
    <div class="scene" onPointerMove=${move} onPointerLeave=${() => setTilt({ x: 0, y: 0 })}>
      <button class="card" aria-pressed=${flip} aria-label=${"Student ID card for " + ME.first + " " + ME.last + ". Press to flip it over."}
        style=${{ transform: `rotateX(${tilt.x}deg) rotateY(${(flip ? 180 : 0) + tilt.y}deg)` }} onClick=${() => setFlip(!flip)}>
        <div class="face front" aria-hidden=${flip}>
          <div class="band"><b>${ME.school}</b><span>Student identification</span></div>
          <div class="slot"></div>
          <div class="body">
            <div class="photo">${ME.initials}</div>
            <p class="cname">${ME.first} ${ME.last}</p>
            <p class="cmeta">${ME.program}<br/>${ME.year}</p>
            <p class="cid">ID ${ME.id}</p>
          </div>
          <${Barcode} text=${ME.id} />
        </div>
        <div class="face back" aria-hidden=${!flip}>
          <h3>Toolbox</h3>
          <ul>${ME.toolbox.map((t) => html`<li key=${t}>${t}</li>`)}</ul>
          <p>Valid through ${ME.valid}. If found, please return to the Information Technology office.</p>
          <${Barcode} text=${ME.email} />
        </div>
      </button>
    </div>
    <p class="hint" aria-hidden="true">flip me!</p>
  </div>`;
}

function Hero() {
  return html`<header class="hero">
    <div>
      <h1 class="name">${ME.first}<br/>${ME.last}</h1>
      <p class="lede">First-year IT student who turns class assignments into <mark>things people actually use.</mark></p>
      <p class="seek">Looking for a internship, summer 2027.</p>
    </div>
    <${IdCard} />
  </header>`;
}

function Project({ p, open, onToggle }) {
  return html`<article class=${"proj" + (open ? " open" : "")}>
    <h3 style=${{ margin: 0 }}>
      <button class="head" aria-expanded=${open} aria-controls=${"p-" + p.id} onClick=${onToggle}>
        <span class="c">${p.code}</span><span class="t">${p.title}</span><span class="tm">${p.term}</span>
        <span class="stamp" aria-label=${"Grade " + p.grade}>${p.grade}</span>
        <span class="s2">${p.sum}</span>
      </button>
    </h3>
    <div class="panel" id=${"p-" + p.id} role="region" aria-label=${p.title + " details"}>
      <div><div class="detail">
        <div><p>${p.built}</p><p><b>What I learned:</b> ${p.learned}</p></div>
        <dl><dt>Tools</dt><dd>${p.tools}</dd><dt>Team</dt><dd>${p.team}</dd><dt>Outcome</dt><dd>${p.out}</dd></dl>
        <div class="remark">${p.remark}</div>
      </div></div>
    </div>
  </article>`;
}

function Transcript() {
  const [filter, setFilter] = useState("All");
  const [openId, setOpenId] = useState("studysync");
  const list = PROJECTS.filter((p) => filter === "All" || p.type === filter);
  return html`<section id="work" aria-labelledby="w">
    <h2 id="w">Project transcript</h2>
    <p class="sub">Each row is a project with the grade or placing it earned. Open one to read the teacher’s remark.</p>
    <div class="filters" role="group" aria-label="Filter projects">${TYPES.map((t) => html`<button key=${t} class="chip" aria-pressed=${filter === t} onClick=${() => setFilter(t)}>${t}</button>`)}</div>
    <div class="cols" aria-hidden="true"><span>Code</span><span>Project</span><span>Term</span><span style=${{ textAlign: "right" }}>Grade</span></div>
    ${list.map((p) => html`<${Project} key=${p.id} p=${p} open=${openId === p.id} onToggle=${() => setOpenId(openId === p.id ? null : p.id)} />`)}
  </section>`;
}

function About() {
  return html`<section id="about" aria-labelledby="a">
    <h2 id="a">About me</h2>
    <div class="two">
      <div>${ME.about.map((t, i) => html`<p key=${i}>${t}</p>`)}
        <p><b>Enrolled this term</b></p>
        <ul class="enrolled">${ME.enrolled.map((c) => html`<li key=${c}>${c}</li>`)}</ul>
      </div>
      <ol class="tl">${ME.timeline.map(([a, b]) => html`<li key=${a}><b>${a}</b><span>${b}</span></li>`)}</ol>
    </div>
  </section>`;
}

function Activities() {
  return html`<section aria-labelledby="s">
    <h2 id="s">Clubs and achievements</h2>
    <div class="stickers">${ME.stickers.map(([a, b]) => html`<div class="sticker" key=${a}><b>${a}</b><span>${b}</span></div>`)}</div>
  </section>`;
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(ME.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch (e) { setCopied(false); }
  };
  return html`<section id="contact" class="contact" aria-labelledby="c">
    <h2 id="c">Hire me for summer 2027</h2>
    <p>I’m applying for front-end and full-stack internships. Send me a message and I’ll reply within two days.</p>
    <div class="row">
      <a class="btn" href=${"mailto:" + ME.email}>Email me</a>
      <button class="btn o" onClick=${copy}>Copy email address</button>
      <a class="btn o" href=${ME.github}>GitHub</a>
      <span class="live" role="status">${copied ? "Copied" : ""}</span>
    </div>
  </section>`;
}

function App() {
  const [theme, setTheme] = useState(null);
  useEffect(() => { if (theme) document.documentElement.setAttribute("data-theme", theme); }, [theme]);
  const toggle = () => {
    const dark = theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark ? "light" : "dark");
  };
  return html`<div class="wrap">
    <div class="top"><a href="#">${ME.first} ${ME.last}</a>
      <nav aria-label="Primary"><a href="#work">Projects</a><a href="#about">About</a><a href="#contact">Contact</a><button class="pill" onClick=${toggle}>Switch theme</button></nav>
    </div>
    <${Hero} /><main><${Transcript} /><${About} /><${Activities} /><${Contact} /></main>
    <footer>© 2026 ${ME.first} ${ME.last}, ${ME.program}, ${ME.school}.</footer>
  </div>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
