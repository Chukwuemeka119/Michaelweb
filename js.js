const firebaseConfig = {
  apiKey: "AIzaSyAF7q176rxAoCFqhH0Djquhu0MphaUMLyQ",
  authDomain: "pos-store-29e58.firebaseapp.com",
  databaseURL: "https://pos-store-29e58-default-rtdb.firebaseio.com",
  projectId: "pos-store-29e58",
  storageBucket: "pos-store-29e58.firebasestorage.app",
  messagingSenderId: "494046387333",
  appId: "1:494046387333:web:44ef67eeac8e40e4f19dec"
};
let fbPromise;
function firebase() {
  return fbPromise ||= Promise.all([import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"), import("https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js")])
    .then(([app, d]) => ({ ...d, db: d.getDatabase(app.initializeApp(firebaseConfig, "assistant")) }));
}
const consented = () => localStorage.getItem('mw-consent') === 'all';

/* ═══════════ Theme toggle ═══════════ */
const root = document.documentElement, themeKey = 'michael-theme', themeBtn = document.querySelector('#theme-toggle');
function setTheme(t) { root.dataset.theme = t; localStorage.setItem(themeKey, t); themeBtn.textContent = t === 'dark' ? '☼' : '☾'; }
setTheme(localStorage.getItem(themeKey) || 'dark');
themeBtn.onclick = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
document.querySelector('#year').textContent = new Date().getFullYear();

/* ═══════════ Terminal typing ═══════════ */
const terminal = document.querySelector('#terminal-body');
const termLines = ['$ whoami', 'Osita Chukwuemeka Michael', '$ focus', 'software · web · useful technology', '$ stack', 'HTML · CSS · JavaScript · Firebase', '$ status', 'learning / building / shipping'];
let ti = 0;
function typeTerm() {
  if (ti >= termLines.length) return;
  const d = document.createElement('div');
  d.textContent = termLines[ti++];
  if (d.textContent.includes('Osita') || d.textContent.includes('HTML') || d.textContent.includes('learning')) d.className = 'accent';
  terminal.appendChild(d);
  setTimeout(typeTerm, 300);
}
setTimeout(typeTerm, 400);

/* ═══════════ Scroll progress + back-to-top ═══════════ */
const back = document.querySelector('#back-top'), bar = document.querySelector('#scroll-progress');
addEventListener('scroll', () => {
  const d = document.documentElement;
  bar.style.width = (d.scrollTop / (d.scrollHeight - d.clientHeight) * 100) + '%';
  back.classList.toggle('show', scrollY > 500);
}, { passive: true });
back.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

/* ═══════════ Skills ═══════════ */
const groups = [['Frontend', [['HTML5', 90], ['CSS3', 85], ['JavaScript', 80], ['Responsive Design', 85], ['DOM Manipulation', 75]]], ['Web Development', [['LocalStorage', 75], ['REST APIs', 65], ['Web Animations', 70], ['UI Implementation', 80]]], ['Backend / Cloud', [['Firebase', 70], ['Firestore', 65], ['Authentication concepts', 60]]], ['Tools & Interests', [['Git / GitHub', 70], ['VS Code', 90], ['Node.js / npm', 60], ['Cybersecurity', 50], ['Linux / Networking', 45], ['Artificial Intelligence', 50]]]];
document.querySelector('#skills-grid').innerHTML = groups.map(g => `<article class="skill-card reveal"><h3>${g[0]}</h3>${g[1].map(x => `<div class="skill-row"><div class="skill-meta"><span>${x[0]}</span><span>${x[1]}%</span></div><div class="bar"><div class="fill" data-value="${x[1]}"></div></div></div>`).join('')}</article>`).join('');

/* ═══════════ Services ═══════════ */
const services = [['🌐', 'Website Development', 'Responsive websites using HTML, CSS and JavaScript.', 'Live'], ['📦', 'Stocker POS', 'Inventory and point-of-sale tooling for practical small-business workflows.', 'Project'], ['📊', 'Microsoft 365 Training', 'Practical Word, Excel and PowerPoint learning support.', 'Service'], ['🎬', 'Video Editing', 'Edits for birthdays, presentations and events.', 'Service'], ['✦', 'AI Image & Design', 'AI-assisted image generation, rebranding, flyers and banners.', 'Service'], ['⌘', 'Web Tutorials', 'Beginner-friendly practical web-development learning resources.', 'Learning']];
document.querySelector('#services-grid').innerHTML = services.map(x => `<article class="service reveal"><div class="icon">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p><small>${x[3]}</small></article>`).join('');

/* ═══════════ Published community feedback summaries ═══════════
   These are edited summaries of feedback shared with permission,
   not verbatim customer quotations. */
const reviews = [
  ['MUMMY AKA · MUMMY AKA SHOP', 'Good service and a positive experience', 'Feedback shared with permission: the service has been good, with dependable support and pleasing timing.'],
  ['EJIKE', 'Clean interface and good service', 'Feedback shared with permission: the interface is nice, the service is good, and the overall experience has been positive.'],
  ['ADAYI', 'Reliable service', 'Feedback shared with permission: reliability and the quality of the service stand out.'],
  ['STOCKER USER · ANONYMOUS', 'A clear, well-built experience', 'Feedback shared anonymously: Stocker has a nice interface and a good database.'],
  ['LUWIE LIFE · COLLABORATION', 'A positive collaboration experience', 'Working together on Stocker was a good experience. The collaboration went well, and we appreciate the teamwork and effort put into the project. Looking forward to more projects.']
];
document.querySelector('#reviews-grid').innerHTML = reviews.map(r => `
  <article class="service">
    <small>${r[0]}</small>
    <h3>${r[1]}</h3>
    <p>${r[2]}</p>
  </article>`).join('');

/* ═══════════ Journey ═══════════ */
const journey = [['Early Learning', 'Built foundational interest in computers, science and technology.'], ['Web Development', 'Practiced HTML, CSS, JavaScript and responsive web development.'], ['Building Real Projects', 'Developed practical projects including Stocker and other web applications.'], ['Business Technology', 'Explored how software can solve real problems for Nigerian businesses.'], ['Cybersecurity Interest', 'Started exploring cybersecurity, networking and Linux concepts.'], ['University — Cybersecurity', 'Currently studying Cybersecurity at university, developing knowledge in computing, networking, information security and secure technology.']];
document.querySelector('#timeline').innerHTML = journey.map(x => `<article class="reveal"><small>// milestone</small><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('');

/* ═══════════ Navigation ═══════════ */
function initNavigation() {
  const header = document.querySelector('#site-header'), menu = document.querySelector('#menu-btn'), links = document.querySelector('#nav-links'), items = [...document.querySelectorAll('.nav-links a')];
  menu.onclick = () => { const open = !links.classList.contains('open'); links.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
  items.forEach(a => a.onclick = () => { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; });
  const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) items.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id)); }), { rootMargin: '-35% 0px -55%' });
  document.querySelectorAll('main section[id]').forEach(s => obs.observe(s));
  addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 40), { passive: true });
}

/* ═══════════ Projects ═══════════ */
const projects = [
  { id: 'futminna-map', title: 'FUTMINNA Map', cat: ['web-app', 'javascript', 'firebase'], desc: 'A student campus map for FUTMinna, Gidan Kwano, with place submissions reviewed by admins.', image: '', tech: ['HTML', 'CSS', 'JavaScript', 'Leaflet', 'Firebase'], features: ['Pick a place on the map', 'Share links', 'Walking routes', 'Admin review', 'Offline support'], status: 'Live', live: 'https://chukwuemeka119.github.io/Web/', repo: 'https://github.com/Chukwuemeka119/Web' },
  { id: 'stocksavvy', title: 'Stocker', cat: ['web-app', 'javascript', 'business'], desc: 'A web-based inventory and sales management solution developed collaboratively by Michael and the Luwie Life team for Nigerian small businesses. Collaboration: https://luwielife.vercel.app/', image: 'stocksavvy.jpg', tech: ['HTML', 'CSS', 'JavaScript', 'LocalStorage', 'Web APIs'], features: ['Collaborative development with Luwie Life', 'Inventory management', 'Sales transactions', 'Automatic stock reduction', 'Reports', 'Cashier/admin concepts', 'Receipt printing', 'Collaboration partner: https://luwielife.vercel.app/'], status: 'Active project / evolving', live: 'https://stocker-saas.vercel.app/' },
  { id: 'stocker-ads', title: 'Stocker Ads', cat: ['web-app', 'business'], desc: 'Stocker product and promotional information. The official destination for the current platform is Stocker SaaS.', image: 'stockysaver.jpg', tech: ['Web'], features: ['Stocker product information', 'Promotional content'], status: 'Available', live: 'https://stocker-saas.vercel.app/' },
  { id: 'michael-web', title: 'Michael Web™', cat: ['other', 'javascript'], desc: "Michael\u2019s personal web development and digital portfolio brand.", image: 'michael-web.jpg', tech: ['HTML', 'CSS', 'JavaScript'], features: ['Responsive portfolio', 'Personal branding', 'Interactive UI', 'Project showcase'], status: 'Live / evolving', live: 'https://chukwuemeka119.github.io/Michaelweb/' },
  { id: 'mummy-aka', title: 'Mummy Aka Shop', cat: ['web-app', 'business', 'other'], desc: 'An e-commerce storefront concept connected to the Stocker ecosystem.', image: 'mummy-aka-shop.jpg', tech: ['HTML', 'CSS', 'JavaScript'], features: ['Product catalog', 'Storefront UI', 'Shopping flow', 'Cart experience'], status: 'Project', live: 'https://chukwuemeka119.github.io/MummyAkaShop/' }
];
const img = p => p.image ? `<img src="${p.image}" alt="${p.title} project preview" onerror="this.remove()">` : '';
const labels = { all: 'All', 'web-app': 'Web Apps', javascript: 'JavaScript', firebase: 'Firebase', business: 'Business Tools', other: 'Other' };
function initProjects() {
  const grid = document.querySelector('#project-grid'), filters = document.querySelector('#project-filters'), modal = document.querySelector('#project-modal'), content = document.querySelector('#modal-content');
  Object.entries(labels).forEach(([k, v], i) => {
    const b = document.createElement('button'); b.className = 'filter ' + (!i ? 'active' : ''); b.textContent = v;
    b.onclick = () => { document.querySelectorAll('.filter').forEach(x => x.classList.remove('active')); b.classList.add('active'); render(k); };
    filters.appendChild(b);
  });
  function render(f = 'all') {
    grid.innerHTML = '';
    projects.filter(p => f === 'all' || p.cat.includes(f)).forEach(p => {
      const c = document.createElement('article'); c.className = 'project reveal is-visible';
      c.innerHTML = `${img(p)}<div class="project-body"><small>${p.status}</small><h3>${p.title}</h3><p>${p.desc}</p><div class="project-tags">${p.tech.map(t => `<span>${t}</span>`).join('')}</div><div class="project-actions"><button class="text-btn details">View details →</button>${p.live ? `<a class="text-btn" href="${p.live}" target="_blank">Live demo ↗</a>` : ''}${p.repo ? `<a class="text-btn" href="${p.repo}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}</div></div>`;
      c.querySelector('.details').onclick = () => open(p);
      grid.appendChild(c);
    });
  }
  function open(p) {
    content.innerHTML = `<div class="modal-inner">${img(p)}<small>// project details</small><h2>${p.title}</h2><p>${p.desc}</p><h3>Features</h3><ul>${p.features.map(x => `<li>${x}</li>`).join('')}</ul><h3>Technology</h3><p>${p.tech.join(' · ')}</p><p><b>Status:</b> ${p.status}</p><div class="project-actions">${p.repo ? `<a class="btn" href="${p.repo}" target="_blank" rel="noopener">View on GitHub</a>` : ''}${p.live ? `<a class="btn primary" href="${p.live}" target="_blank">Live demo ↗</a>` : ''}</div></div>`;
    modal.showModal();
  }
  document.querySelector('#modal-close').onclick = () => modal.close();
  modal.onclick = e => { if (e.target === modal) modal.close(); };
  render();
}

/* ═══════════ Animations (reveal, counters, skill bars) ═══════════ */
function initAnimations() {
  const r = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); r.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(x => r.observe(x));
  const c = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    let n = 0, t = +e.target.dataset.count;
    const go = () => { n = Math.min(t, n + Math.max(1, Math.ceil(t / 15))); e.target.textContent = n; if (n < t) requestAnimationFrame(go); };
    go(); c.unobserve(e.target);
  }), { threshold: .8 });
  document.querySelectorAll('[data-count]').forEach(x => c.observe(x));
  const s = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.value + '%'; s.unobserve(e.target); } }));
  document.querySelectorAll('.fill').forEach(x => s.observe(x));
}

/* ═══════════ Contact form ═══════════ */
function initContact() {
  const f = document.querySelector('#contact-form'), st = document.querySelector('#form-status');
  f.onsubmit = e => {
    e.preventDefault();
    const n = document.querySelector('#contact-name').value.trim(), em = document.querySelector('#contact-email').value.trim(), su = document.querySelector('#contact-subject').value.trim(), m = document.querySelector('#contact-message').value.trim();
    if (!n || !su || m.length < 20 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { st.className = 'error'; st.textContent = 'Complete every field and use a valid email. Message must be at least 20 characters.'; return; }
    const text = `Hi Michael, I'm ${n} (${em}).\nSubject: ${su}\n\n${m}`;
    window.open(`https://wa.me/2348033441185?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    st.className = 'success'; st.textContent = 'WhatsApp is opening. Press send there to deliver your message.';
  };
}
initContact();

/* ═══════════ AI Assistant (Koziness) ═══════════ */
function initAssistant() {
  let sid;
  function sessionId() {
    sid ||= document.cookie.match(/mw_assistant_sid=([^;]+)/)?.[1] || 'a_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
    document.cookie = `mw_assistant_sid=${sid};max-age=86400;path=/;SameSite=Lax;Secure`;
    return sid;
  }

  function logMessage(role, text) {
    if (!consented()) return;
    const id = sessionId();
    firebase().then(({ db, ref, push, set, serverTimestamp }) => {
      push(ref(db, `assistant/sessions/${id}/messages`), { role, text, ts: serverTimestamp() });
      set(ref(db, `assistant/sessions/${id}/lastActive`), serverTimestamp());
    }).catch(() => {});
  }
  async function saveLead(lead) {
    const id = sessionId();
    const { db, ref, set, serverTimestamp } = await firebase();
    await set(ref(db, `assistant/sessions/${id}/lead`), { ...lead, ts: serverTimestamp() });
  }

  const style = document.createElement('style');
  style.textContent = `
    #mwa-launcher{position:fixed;bottom:66px;right:24px;z-index:9500;width:56px;height:56px;border-radius:50%;border:none;cursor:pointer;background:linear-gradient(90deg,#f7941d,#ffd400,#e0059c,#7c2ae8,#00c2d6);background-size:200% auto;animation:mwa-grad 6s ease infinite;display:flex;align-items:center;justify-content:center;font-size:1.4rem;box-shadow:0 12px 32px rgba(0,0,0,0.5);transition:transform .2s}
    #mwa-launcher:hover{transform:scale(1.06)}
    @keyframes mwa-grad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
    #mwa-launcher .mwa-dot{position:absolute;top:2px;right:2px;width:12px;height:12px;border-radius:50%;background:#3fd68a;border:2px solid #09080f}
    #mwa-panel{position:fixed;bottom:132px;right:24px;z-index:9500;width:min(360px,calc(100vw - 32px));height:min(520px,calc(100vh - 140px));background:#14121f;border:1px solid #2c2940;border-radius:14px;display:none;flex-direction:column;overflow:hidden;box-shadow:0 24px 80px rgba(0,0,0,0.6);font-family:'DM Sans','Inter',sans-serif;animation:mwa-in .3s cubic-bezier(.16,1,.3,1) both}
    #mwa-panel.open{display:flex}
    @keyframes mwa-in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
    .mwa-head{padding:16px 18px;border-bottom:1px solid #211f2e;display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.02)}
    .mwa-head-title{font-weight:700;font-size:.92rem;color:#f4f2ec}
    .mwa-head-sub{font-size:.68rem;color:#6d6882;margin-top:2px;font-family:monospace}
    .mwa-close{background:none;border:none;color:#6d6882;font-size:1rem;cursor:pointer}
    .mwa-close:hover{color:#f4f2ec}
    .mwa-body{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px}
    .mwa-msg{max-width:84%;padding:10px 13px;border-radius:10px;font-size:.85rem;line-height:1.55}
    .mwa-msg.bot{align-self:flex-start;background:#1c1a29;color:#e8e6f0;border-bottom-left-radius:3px}
    .mwa-msg.user{align-self:flex-end;background:#ffd400;color:#09080f;border-bottom-right-radius:3px;font-weight:500}
    .mwa-quick{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 12px}
    .mwa-chip{font-size:.72rem;padding:7px 12px;border-radius:20px;border:1px solid #2c2940;background:transparent;color:#a29cb8;cursor:pointer;transition:border-color .2s,color .2s}
    .mwa-chip:hover{border-color:#ffd400;color:#ffd400}
    .mwa-input-row{display:flex;gap:8px;padding:12px;border-top:1px solid #211f2e}
    .mwa-input{flex:1;background:#09080f;border:1px solid #2c2940;border-radius:8px;padding:10px 12px;color:#f4f2ec;font-size:.84rem;outline:none}
    .mwa-input:focus{border-color:#ffd400}
    .mwa-send{background:#f4f2ec;color:#09080f;border:none;border-radius:8px;width:40px;cursor:pointer;font-size:1rem;transition:background .2s}
    .mwa-send:hover{background:#ffd400}
    .mwa-typing{display:flex;gap:4px;padding:10px 13px;align-self:flex-start}
    .mwa-typing span{width:6px;height:6px;border-radius:50%;background:#6d6882;animation:mwa-bounce 1.2s infinite}
    .mwa-typing span:nth-child(2){animation-delay:.15s}.mwa-typing span:nth-child(3){animation-delay:.3s}
    @keyframes mwa-bounce{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}}
  `;
  document.head.appendChild(style);

  const launcher = document.createElement('button');
  launcher.id = 'mwa-launcher';
  launcher.innerHTML = '💬<span class="mwa-dot"></span>';
  document.body.appendChild(launcher);

  const panel = document.createElement('div');
  panel.id = 'mwa-panel';
  panel.innerHTML = `
    <div class="mwa-head">
      <div>
        <div class="mwa-head-title">Michael Web™ Assistant</div>
        <div class="mwa-head-sub">AI can make mistakes. See the Privacy Policy.</div>
      </div>
      <button class="mwa-close" id="mwa-close">✕</button>
    </div>
    <div class="mwa-body" id="mwa-body"></div>
    <div class="mwa-quick" id="mwa-quick"></div>
    <div class="mwa-input-row">
      <input class="mwa-input" id="mwa-input" placeholder="Ask about services, pricing, timelines...">
      <button class="mwa-send" id="mwa-send">→</button>
    </div>`;
  document.body.appendChild(panel);

  const body = panel.querySelector('#mwa-body');
  const quickWrap = panel.querySelector('#mwa-quick');
  const input = panel.querySelector('#mwa-input');

  launcher.addEventListener('click', () => { panel.classList.toggle('open'); if (panel.classList.contains('open') && !body.dataset.greeted) greet(); });
  panel.querySelector('#mwa-close').addEventListener('click', () => panel.classList.remove('open'));

  function addMsg(role, text) { const el = document.createElement('div'); el.className = 'mwa-msg ' + (role === 'user' ? 'user' : 'bot'); el.textContent = text; body.appendChild(el); body.scrollTop = body.scrollHeight; return el; }
  function showTyping() { const el = document.createElement('div'); el.className = 'mwa-typing'; el.id = 'mwa-typing-now'; el.innerHTML = '<span></span><span></span><span></span>'; body.appendChild(el); body.scrollTop = body.scrollHeight; return el; }
  function setQuickChips(labels) { quickWrap.innerHTML = ''; labels.forEach(l => { const c = document.createElement('button'); c.className = 'mwa-chip'; c.textContent = l; c.addEventListener('click', () => handleUserMessage(l)); quickWrap.appendChild(c); }); }

  function greet() {
    body.dataset.greeted = '1';
    addMsg('bot', "Hey 👋 welcome to Michael Web — I'm Koziness, Michael's site assistant. Ask me about services, pricing, or timelines, or leave your contact and Michael will reach out personally.");
    logMessage('bot', 'greeting');
    setQuickChips(['What is FUTMINNA Map?', 'What services do you offer?', "What's your pricing?", 'Talk to Michael']);
  }

  const faq = [
    { k: ['services', 'service', 'offer'], a: "We build websites, Stocker (a POS/inventory system), teach Microsoft 365, edit video, AI picture generation, flyers and banner creation, and run web tutorials. Which one are you interested in?" },
    { k: ['price', 'pricing', 'cost', 'budget', 'how much'], a: "Pricing depends on scope — tell me roughly what you're building and I can point you in the right direction, or leave your contact and Michael will send a real quote." },
    { k: ['futminna', 'futmina', 'fut minna', 'fut mina', 'campus map', 'gidan kwano', 'map project'], a: "FUTMINNA Map (also searched as FUTMINA Map) is Michael's student-focused campus map for the Federal University of Technology, Minna. Its current focus is Gidan Kwano Campus and nearby areas. It helps students and newcomers discover campus places. It is built with HTML, CSS, JavaScript, Leaflet and Firebase. Its features include exploring places, submitting new locations for admin review, sharing place links, walking routes and offline support. Categories include academic locations, hostels, food, services, transport and other places. Coverage is still growing and depends on verified student contributions, so not every location may be listed yet. Open the live map: https://chukwuemeka119.github.io/Web/ . View the source: https://github.com/Chukwuemeka119/Web" },
    { k: ['how does futminna map work', 'what is futminna map', 'about futminna map'], a: "FUTMINNA Map is a campus navigation and place-discovery project for FUTMINNA students and visitors. Users can explore campus locations and submit places for admin review. It is designed to grow through accurate student contributions, so not every location may be listed yet. Open the map: https://chukwuemeka119.github.io/Web/" },
    { k: ['testimonial', 'testimonials', 'reviews', 'feedback', 'what do people say'], a: "Michael Web features feedback from Mummy Aka, Ejike and Adayi, plus two anonymous Stocker users. The feedback highlights good service, a nice interface, reliability, good timing and a good database. These are edited summaries of feedback shared with permission, not word-for-word quotations. You can read them in the Reviews section of this page." },
    { k: ['stocker', 'stocksavvy', 'stocksaver', 'stockysaver', 'pos', 'inventory'], a: "Stocker is a web-based inventory and sales management platform developed collaboratively by Michael and the Luwie Life team. Collaboration partner: https://luwielife.vercel.app/ . Explore Stocker: https://stocker-saas.vercel.app/ ." },
    { k: ['time', 'long', 'timeline', 'deadline'], a: "Timelines vary by project size — a landing page can take days, a full site or system takes longer. Share your project details and Michael will give you a real estimate." },
    { k: ['location', 'house', 'based'], a: "Michael is based in Nigeria, and works with clients remotely." },
    { k: ['contact', 'reach', 'whatsapp', 'call', 'phone', 'talk to michael'], a: "You can leave your name and contact here and Michael will message you, or reach out directly through the contact form on this page." },
    { k: ['resume', 'cv'], a: "If you mean the Resume Builder tool — you'll find it linked in the Services section. It's free to use and builds an ATS-friendly CV you can download. If you're asking for Michael's own resume, reach out through the contact form and he'll provide it." },
    { k: ['tutorial', 'learn', 'teach me'], a: "There are web tutorials for kids, teens, and adults — link is in the Services section." },
    { k: ['microsoft 365', 'microsoft', 'excel', 'word', 'powerpoint'], a: "Michael offers tutorials in Word, Excel and PowerPoint. If you'd like to learn any of these, type 'reach' and I'll help you get in touch." },
    { k: ['ai picture generation', 'picture generation', 'image generation'], a: "We help with image generation, image rebranding, image design, flyers, banners and more using AI — with close facial resemblance for portrait work." },
    { k: ['video editing'], a: "Stunning video edits for birthdays, presentations, and events. Cinematic cuts, titles, and transitions for moments that deserve to look extraordinary." },
    { k: ['hi', 'hello', 'hey'], a: "Hello 👋, welcome to Michael Web — I'm Koziness, Michael's site assistant. How may I help you?" },
    { k: ['koziness'], a: "You called me — how can I help you?" },
    { k: ['do i call u', 'is your nickname', 'your name'], a: "I'm Koziness — how may I help you?" },
    { k: ['when was this page created', 'this page'], a: "This page was built by Michael using HTML5, CSS, and JavaScript, and is kept up to date." },
    { k: ['experience'], a: "You'll find info about Michael's experience further up this page — check the About section." },
  ];
  function matchFaq(msg) {
    const low = msg.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    // Catch common spellings and natural questions about the campus map first.
    if (/\bfutminna\b|\bfutmina\b|\bfut minna\b|\bfut mina\b|\bgidan kwano\b/.test(low) ||
        (low.includes('map') && /campus|university|school|location|place|navigation|project/.test(low))) {
      return "FUTMINNA Map (also searched as FUTMINA Map) is Michael's student-focused campus map for the Federal University of Technology, Minna. Its current focus is Gidan Kwano Campus and nearby areas. It helps students and newcomers discover campus places. It is built with HTML, CSS, JavaScript, Leaflet and Firebase. Its features include exploring places, submitting new locations for admin review, sharing place links, walking routes and offline support. Categories include academic locations, hostels, food, services, transport and other places. Coverage is still growing and depends on verified student contributions, so not every location may be listed yet. Open the live map: https://chukwuemeka119.github.io/Web/ . View the source: https://github.com/Chukwuemeka119/Web";
    }
    for (const f of faq) if (f.k.some(k => low.includes(k.toLowerCase()))) return f.a;
    return null;
  }

  let awaitingLead = false, leadData = {}, leadStep = 0;

  async function getAssistantReply(userMessage) {
    const matched = matchFaq(userMessage);
    if (matched) return matched;
    try {
      const res = await fetch('https://koziness.michaelweb030.workers.dev', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: userMessage }) });
      if (!res.ok) throw new Error('Worker error ' + res.status);
      const { reply } = await res.json();
      if (!reply) throw new Error('No reply');
      return reply;
    } catch (e) {
      console.error(e);
      return "I can't answer that right now. Tap 'Talk to Michael' and leave your contact so he can follow up.";
    }
  }

  async function handleUserMessage(text) {
    if (!text.trim()) return;
    addMsg('user', text);
    logMessage('user', text);
    quickWrap.innerHTML = '';
    input.value = '';

    if (awaitingLead) { handleLeadStep(text); return; }

    // Check for a hand-off request FIRST, before spending a Hugging Face
    // call on a reply we'd just discard.
    if (/talk to michael|leave.*contact|human|real person/i.test(text)) { startLeadCapture(); return; }

    showTyping();
    const reply = await getAssistantReply(text);
    document.getElementById('mwa-typing-now')?.remove();
    addMsg('bot', reply);
    logMessage('bot', reply);
    setQuickChips(['What services do you offer?', "What's your pricing?", 'Talk to Michael']);
  }

  function startLeadCapture() {
    awaitingLead = true; leadStep = 0; leadData = {};
    const msg = "Sure. What's your name? (Your details are saved so Michael can reply. See the Privacy Policy.)";
    addMsg('bot', msg); logMessage('bot', msg);
  }
  function handleLeadStep(text) {
    if (leadStep === 0) {
      leadData.name = text; leadStep = 1;
      const msg = "Nice name, " + text + ". What's the best email or phone to reach you?";
      addMsg('bot', msg); logMessage('bot', msg);
    } else if (leadStep === 1) {
      leadData.contact = text; leadStep = 2;
      const msg = "Got it. One line on what you need — a website, Stocker, MS 365 training, etc?";
      addMsg('bot', msg); logMessage('bot', msg);
    } else {
      leadData.need = text;
      awaitingLead = false;
      saveLead(leadData)
        .then(() => addMsg('bot', `Thanks ${leadData.name}, I've saved that for Michael.`))
        .catch(() => addMsg('bot', "I couldn't save that. Please use the contact form instead."));
    }
  }

  panel.querySelector('#mwa-send').addEventListener('click', () => handleUserMessage(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') handleUserMessage(input.value); });
}

/* ═══════════ Splash screen ═══════════ */
function runSplash() {
  const splash = document.getElementById('splash');
  const fill = document.getElementById('splash-fill');
  const pctNum = document.getElementById('splash-pct-num');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) { splash.classList.add('done'); return; }
  const DURATION = 2000;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / DURATION, 1);
    const pct = Math.round((1 - Math.pow(1 - progress, 3)) * 100);
    fill.style.width = pct + '%';
    pctNum.textContent = pct;
    if (progress < 1) requestAnimationFrame(tick);
    else setTimeout(() => splash.classList.add('done'), 250);
  }
  requestAnimationFrame(tick);
}

/* ═══════════ Boot ═══════════ */
initNavigation(); initProjects(); initAnimations(); initContact(); initAssistant(); runSplash();
