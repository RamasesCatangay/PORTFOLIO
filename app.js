const { useState, useEffect } = React;
const html = htm.bind(React.createElement);

/* ---- Edit this block with your own details ---- */
const ME = {
  first: "Noa", last: "Reyes", initials: "NR",
  school: "Northbridge University", program: "BS Computer Science", year: "Year 3, Section B", id: "2023-04817", valid: "May 2027",
  email: "noa.reyes@northbridge.edu", github: "https://github.com/",
  toolbox: ["JavaScript", "React", "Python", "SQL", "Git", "Figma"],
  enrolled: ["Algorithms", "Databases", "Human–Computer Interaction", "Operating Systems"],
  about: [
    "I’m a third-year computer science student who likes the moment a classroom assignment turns into something a real person uses. My capstone-style projects usually start with a classmate saying, “I wish this existed.”",
    "I’m strongest in front-end work with React, and I’m getting more comfortable with databases and back-end logic. I tutor first-years in CS 101, which taught me more about explaining code than any lecture did."
  ],
  timeline: [
    ["BS Computer Science, Northbridge University", "2023 to 2027 (expected). GPA 3.82, Dean’s List four semesters."],
    ["STEM Strand, Lakeview Science High School", "2021 to 2023. Graduated with honors; robotics club captain."]
  ],
  stickers: [["Dean’s Lister", "Four semesters in a row"], ["CS Society web lead", "Rebuilt the club site, 300 members"], ["Peer tutor, CS 101", "Weekly sessions for 14 students"], ["Hack the Campus 2026", "Runner-up, team of three"]]
};
const TYPES = ["All", "Coursework", "Team projects", "Hackathons"];
const PROJECTS = [
  { id: "studysync", code: "CS 390", type: "Team projects", title: "StudySync", term: "Sem 1, Year 3", grade: "A", sum: "Matches classmates into study groups by course and free time",
    built: "Our Software Engineering class had to ship a real product. We built a web app where students list their courses and free hours, and it suggests groups of three to five.", learned: "User testing early. Our first matching screen confused everyone, so we rebuilt it twice.",
    tools: "React, Firebase, Figma", team: "Team of four, I led the front end", out: "Piloted with 90 students across two sections", remark: "Great user testing. Next time, write the tests first!" },
  { id: "campusloop", code: "HACK", type: "Hackathons", title: "CampusLoop", term: "Hack the Campus 2026", grade: "2nd", sum: "Live shuttle tracker built in 24 hours",
    built: "A phone-friendly map that shows where each campus shuttle is and how full it is, using a simulated GPS feed we wrote for the demo.", learned: "Scoping. We cut four features and the demo got better for it.",
    tools: "JavaScript, Leaflet, Node.js", team: "Team of three", out: "Runner-up out of 31 teams", remark: "Clear demo, confident pitch. Real GPS next!" },
  { id: "pixelpantry", code: "CS 250", type: "Coursework", title: "Pixel Pantry", term: "Sem 2, Year 2", grade: "A+", sum: "Recipe scaler that rewrites quantities as you change servings",
    built: "A web development assignment that I kept improving after the deadline. Type a serving count and every ingredient converts, including fractions and unit swaps.", learned: "Plain JavaScript state is fine until it isn’t, which is when I picked up React.",
    tools: "HTML, CSS, JavaScript", team: "Solo", out: "Top mark in a section of 40", remark: "Went beyond the brief. Lovely fractions logic." },
  { id: "sleeplab", code: "STAT 201", type: "Coursework", title: "Sleep Lab", term: "Sem 1, Year 2", grade: "A-", sum: "Survey of 120 classmates on sleep and screen time, visualised",
    built: "I designed the survey, cleaned the responses, and built an interactive scatter plot where you can filter by year level and bedtime.", learned: "Messy data takes longer than charts. Most of my week went into cleaning.",
    tools: "Python, pandas, D3", team: "Pair project", out: "Shown at the department poster day", remark: "Strong visuals. Be careful claiming cause from correlation." },
  { id: "gradebook", code: "CS 210", type: "Coursework", title: "Gradebook CLI", term: "Sem 2, Year 1", grade: "A", sum: "Command-line tool that predicts the grade you need on finals",
    built: "My first project that wasn’t homework. Enter your scores and weights, and it tells you what you need on the final to hit a target grade.", learned: "Writing something for myself first. I still use it every term.",
    tools: "Python", team: "Solo", out: "Shared with my section, used by about 25 classmates", remark: "Useful and tidy. Add input checks." }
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
          <p>Valid through ${ME.valid}. If found, please return to the Computer Science office.</p>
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
      <p class="lede">Third-year CS student who turns class assignments into <mark>things people actually use.</mark></p>
      <p class="seek">Looking for a front-end internship, summer 2027.</p>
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
