import gsap from 'gsap';
import {ScrollTrigger as ST} from 'gsap/ScrollTrigger';
import './more.css';
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion:reduce)').matches;

// HELPERS: sec() builds a section, pin() pins it while it plays, near() picks which step is active
const sec = (id, label, html, curve) => {
  const s = document.createElement('section');
  s.id = id;
  s.innerHTML = (curve?`<svg class="curve" viewBox="0 0 100 26" preserveAspectRatio="none"><path d="M0 26Q50-26 100 26Z"/></svg>`:'')+`<div class="pinned-stage"><div class="pinned-content"><p class="label">${label}</p>${html}</div></div>`;
  $('#contact').before(s);
  return s
};
const pin = (id, screens, fn) => !still&&ST.create({trigger:`#${id} .pinned-stage`, start:'top top', end:`+=${screens*100}%`, pin:true, scrub:true, onUpdate:s => fn(s.progress)});
const map = (a, f) => a.map(f).join(''), pad = n => String(n).padStart(2, '0'), near = (p, n) => Math.min(n-1, Math.floor(p*n));

// WORK: your films. Each row = [kind, title, one line, video number (public/m/N.mp4)]
const W = [['AI delivery agent', 'NDR Rescue', 'Helps rescue failed cash-on-delivery orders over chat.', 4], ['Vendor compliance', 'SpecShield AI', 'Checks vendor submissions against buyer specifications.', 2], ['Prediction interface', 'Telecom Churn Prediction', 'Customer details in, churn prediction out.', 1], ['Web application', 'Movie Explorer', 'Browse and explore movie data.', 3]];
// WORK DETAILS: shown when someone clicks "View project". One entry per film, in the same order as W above.
// Leave a field out (or make it empty) and that block is not shown.
const workDetails = [
  {
    // NDR Rescue
    idea: 'Failed cash-on-delivery orders often end up returned to the seller. I built NDR Rescue to follow up with customers over chat and record what they want to happen next.',
    whatItDoes: [
      'Opens the conversation according to why the delivery failed.',
      'Chats in English, Hinglish, Hindi or Tamil on a simulated WhatsApp.',
      'Reschedules, updates an address, switches to prepaid or cancels, after the customer confirms.',
      'Sends at most one reminder and stops when a customer types STOP.',
      'Gives the ops team a live queue, human takeover and an audit timeline for each shipment.',
      'Lets ops set each brand\'s tone, allowed actions and languages.',
      'Offers a simulated voice call if chat goes unanswered.'
    ],
    howItWorks: [
      'Python rules handle opt-outs, mask phone numbers and flat numbers before text reaches the model, and block refund or discount promises.',
      'Gemini reads the customer\'s intent and writes replies.',
      'Pincodes are checked before an address is updated.',
      'Confirmed changes are written back to a mock transport management system.',
      'Calls to that system are rate-limited and retried, with keys that prevent duplicate bookings.'
    ],
    techStack: ['Python', 'FastAPI', 'Gemini API', 'SQLite', 'HTML5', 'JavaScript', 'Tailwind CSS', 'Pytest', 'Vercel'],
    myRole: 'Designed and built it end to end.',
    githubLink: 'https://github.com/Ayushi4206/dellivery-ndr-rescue',
    liveLink: 'https://dellivery-ndr-rescue-nu-coral.vercel.app/'
  },
  {
    // 1. SpecShield AI (text taken from the project's README)
    idea: 'Buyers write product specifications (an RFQ) and vendors reply with offers or datasheets. Checking every requirement by hand is slow and easy to get wrong. SpecShield reads both documents, matches each requirement to the vendor\'s claims and produces a scored compliance report.',
    whatItDoes: [
      'Takes a buyer specification and a vendor offer or datasheet. Upload files or paste the text.',
      'Extracts requirements: numeric limits with units, dimensions, ranges, IP ratings and standards such as ISO, IEC, CE, RoHS and MIL-STD.',
      'Marks every requirement as PASS, PARTIAL, FAIL or MISSING and gives an overall compliance score and verdict.',
      'The report has a score ring, counts, a gap list, a searchable and filterable table, a confidence value per row and the extra claims the vendor made that were not asked for.',
      'Exports the report as CSV, JSON or print.'
    ],
    howItWorks: [
      'extract-buyer: splits the buyer document into requirement clauses.',
      'extract-vendor: reads the vendor document into measurable claims using the same rules.',
      'align: matches requirements to claims by parameter (voltage, memory, warranty and so on), then by word similarity, with a fuzzy fallback.',
      'score: compares each pair (at least, at most, equal, ranges, size limits, IP codes) and calculates the score.',
      'Reads TXT, MD, CSV, JSON, PDF and DOCX files directly in the browser, so nothing leaves the computer.',
      'Strictness can be set to strict (0% tolerance), normal (2%) or lenient (5%), and standards can be checked automatically.',
      'An optional backend API can replace the built-in engine. If it fails, the app falls back to the local engine.'
    ],
    techStack: ['JavaScript (ES modules)', 'HTML5', 'CSS3', 'Node.js (local server)', 'REST API (optional engine)'],
    myRole: 'Built the compliance analysis pipeline and the application.',
    githubLink: 'https://github.com/ayushdixit1-av/specshield'
  },
  {
    // 2. Telecom Churn Prediction (text taken from the project's README)
    idea: 'Telecom companies lose customers who leave for another provider. If the customers most likely to leave can be spotted early, the company can reach out before they go.',
    whatItDoes: [
      'Predicts a telecom customer\'s chance of churning in real time from their profile.',
      'KPI cards show the churn probability, the risk level (LOW, MEDIUM or HIGH), the model confidence and the estimated annual revenue at risk.',
      'A radar chart shows risk across tenure, monthly charges, total charges, service usage, contract type and support availability.',
      'A feature breakdown explains why this customer is likely or unlikely to leave.',
      'A customer journey funnel highlights the retention stage: Active, At Risk, Likely to Churn or Churned.'
    ],
    howItWorks: [
      'The user fills in the customer profile form (customer_churn.html).',
      'customer_churn.js sends the details to a Flask REST API at /predict.',
      'A scikit-learn pipeline scales the numbers (StandardScaler), encodes the categories (OneHotEncoder) and feeds a RandomForestClassifier.',
      'The model was built on the Telco Customer Churn dataset (7,043 records), explored first in a Jupyter notebook.',
      'The API returns the prediction, and Chart.js draws the radar chart and dashboard.',
      'Hosted on Vercel serverless functions, so the first prediction can take a few seconds to warm up.'
    ],
    techStack: ['Python', 'Flask', 'scikit-learn', 'Pandas', 'NumPy', 'HTML5', 'CSS3', 'JavaScript', 'Chart.js', 'Jupyter', 'Vercel'],
    myRole: 'Built the web interface: the profile form, input handling, loading states and the dashboard that shows the results.',
    githubLink: 'https://github.com/tyagishubh-collab/Churn-Prediction1',
    liveLink: 'https://churnprediction-drab.vercel.app'
  },
  {
    // 3. Movie Explorer
    idea: 'An interactive application for browsing and exploring movie data.',
    whatItDoes: [
      'Shows movies as a grid of poster cards with the title, rating and release date.',
      'Lets you open a movie to read more about it, such as its overview, genre and rating.'
    ],
    howItWorks: [],  // add: how the data is loaded and how the pages work
    techStack: ['React', 'Vite', 'JavaScript']
    // myRole and githubLink can be added here later
  }
];

// Builds a titled block of the details panel. Returns '' when the list is empty so the block is skipped.
const detailBlock = (heading, items, asChips = false) => {
  if(!items || !items.length)return '';
  const listItems = items.map(item => `<li>${item}</li>`).join('');
  return `<h4 class="label">${heading}</h4><ul class="${asChips ? 'chips' : 'detail-list'}">${listItems}</ul>`;
};

// Opens the details panel for one work (index = position in W)
const openProjectDetails = index => {
  const [kind, title, , videoNumber] = W[index];
  const details = workDetails[index];
  const panel = document.createElement('dialog');
  panel.className = 'project-dialog';
  panel.setAttribute('data-lenis-prevent', '');  // lets the panel scroll on its own while Lenis smooth-scrolls the page
  panel.innerHTML = `
    <button class="close-button">Close ✕</button>
    <div class="project-dialog-body">
      <div class="project-dialog-text">
        <span class="label">${kind}</span>
        <h2>${title}</h2>
        <p class="project-idea">${details.idea}</p>
        ${detailBlock('What it does', details.whatItDoes)}
        ${detailBlock('How it works', details.howItWorks)}
        ${detailBlock('Tech stack', details.techStack, true)}
        ${details.myRole ? `<h4 class="label">My role</h4><p>${details.myRole}</p>` : ''}
        <div class="detail-links">
          ${details.liveLink ? `<a class="pill" href="${details.liveLink}" target="_blank">Live demo <span class="pill-arrow">↗</span></a>` : ''}
          ${details.githubLink ? `<a class="pill" href="${details.githubLink}" target="_blank">View on GitHub <span class="pill-arrow">→</span></a>` : ''}
        </div>
      </div>
      <video src="/m/${videoNumber}.mp4" controls muted loop autoplay></video>
    </div>`;
  document.body.append(panel);
  panel.querySelector('.close-button').onclick = () => panel.close();
  panel.onclick = event => { if(event.target === panel)panel.close(); };  // click outside to close
  panel.onclose = () => panel.remove();
  panel.showModal();
};

sec('work', 'Selected work', `<div class="work-heading"><span class="label">Now screening</span><span class="counter">01 / ${pad(W.length)}</span></div><div class="reel">${map(W,w=>`<video src="/m/${w[3]}${innerWidth<760?'s':''}.mp4" muted loop playsinline preload="none" ${still?'controls':''}></video>`)}</div><div class="caption"></div>`);
const films = all('.reel video');
let cur = -1;
const reel = p => {
  const x = p*(W.length-1);
  films.forEach((v, i) => {
    const d = i-x;
    if(!still)v.style.transform = `translateX(calc(-50% + ${d*108}%)) rotateY(${Math.max(-1,Math.min(1,d))*-40}deg) scale(${1-Math.min(Math.abs(d),1)*.15})`
  });
  const i = Math.round(x);
  if(i!==cur){
    cur = i;
    const w = W[i];
    $('#work .counter').textContent = `${pad(i+1)} / ${pad(W.length)}`;
    $('.caption').innerHTML = `<span class="label">${w[0]}</span><h3>${w[1]}</h3><p>${w[2]}</p><button>View project ↗</button>`;
    $('.caption button').onclick = () => openProjectDetails(i);
  }
};
reel(0);
pin('work', 2.4, reel);
ST.create({trigger:'#work', start:'top bottom', end:() => '+='+innerHeight*4.3, onToggle:s => films.forEach(v => s.isActive&&!still?v.play().catch(() => {}):v.pause())});

// CORE PROJECTS: each row = [kind, name, hook, problem, what I built, result, tech stack, GitHub link]
const P = [['Project', 'NDR Rescue', 'Failed deliveries, back on track.', 'Calling every customer after a failed delivery is slow.', 'A multilingual chat agent and ops console with FastAPI, Gemini and SQLite.', 'A working prototype where customers confirm delivery changes and each step is logged.', 'Python · FastAPI · Gemini · SQLite · Tailwind CSS', 'https://github.com/Ayushi4206/dellivery-ndr-rescue'], ['AI compliance platform', 'SpecShield AI', 'Every requirement, checked.', 'Vendor submissions have to be compared with project specifications.', 'A React and FastAPI app with a pipeline for text processing, entity extraction and deviation analysis.', 'Dashboards show compliance scores, flagged issues and structured recommendations.', 'React · FastAPI · REST API · AI/ML · SQL', 'https://github.com/ayushdixit1-av/specshield'],
['Prediction system', 'Telecom Churn', 'From customer details to insight.', 'Churn predictions need a simple way to enter customer information.', 'A web interface with form handling, numerical input processing and loading states.', 'Users see prediction results and related insights on the page.', 'HTML · CSS · JavaScript · Python · AI/ML', 'https://github.com/tyagishubh-collab/Churn-Prediction1'],
['Internship build, FlyRank.ai', 'Streaming Chat AI', 'Answers that arrive as they form.', 'AI replies need to stay readable across turns and become usable results.', 'Chat and Generative UI apps with multi-turn state, progressive rendering and structured tool-output parsing.', 'Output becomes decision scores, findings and recommendations.', 'React · Node.js · Express', 'https://github.com/Ayushi4206/Flyrank-AI']];
const mock = [['Failed delivery', 'Customer chat', 'Delivery updated'], ['Specification.pdf', 'Extracting entities', 'Compliance score'], ['Customer details', 'Processing inputs', 'Prediction result'], ['Your question', 'Streaming reply', 'Score, findings, next steps']];
sec('projects', 'Core projects', `<span class="counter">01 / ${pad(P.length)}</span>${map(P,(p,i)=>`<article><div><span class="label">${p[0]}</span><h2>${p[1]}</h2><em>${p[2]}</em>${map(['The problem','What I built','The result'],(t,j)=>`<div class="story-beat"><span class="label">${t}</span><p>${p[3+j]}</p></div>`)}<div class="dots"><span></span><span></span><span></span></div><small class="label">${p[6]}</small><a class="pill" href="${p[7]}">View on GitHub <span class="pill-arrow">→</span></a></div><figure class="browser-window"><header>● ● ● <span>${p[1]}</span></header>${map(mock[i],(m,j)=>`<div class="mock-step mock-step-${j}"><span class="label">${m}</span><span class="skeleton-line"></span><span class="skeleton-line"></span><span class="skeleton-line"></span></div>`)}</figure></article>`)}<div class="tabs">${map(P,(p,i)=>`<button><span class="tab-number">${pad(i+1)}</span> ${p[1]}</button>`)}</div>`, true);
const arts = all('article');
const show = p => {
  const i = near(p, P.length), j = near(p*P.length-i, 3);
  arts.forEach((a, k) => {
    a.className = k===i?'on':k<i?'up':'';
    ['.story-beat', '.dots span', '.mock-step'].forEach(q => a.querySelectorAll(q).forEach((e, x) => e.classList.toggle('on', x===j)))
  });
  $('#projects .counter').textContent = `${pad(i+1)} / ${pad(P.length)}`;
  all('.tabs button').forEach((b, k) => b.classList.toggle('on', k===i))
};
show(0);
const pp = pin('projects', 3.5, show);
all('.tabs button').forEach((b, i) => b.onclick = () => pp&&scrollTo(0, pp.start+(pp.end-pp.start)*(i/P.length+.01)));

// SKILLS: black = languages/core, b = web, w = data/tools. Edit the comma-separated names
const S = [['black', 'Java,C,JavaScript,SQL,OOP,DSA,Problem Solving,Python'], ['blue', 'HTML5,CSS3,React.js,Node.js,Express.js,REST APIs,API Integration,FastAPI,Tailwind CSS,Gemini API'], ['white', 'MySQL,Git,GitHub,VS Code,Vite,npm,SQLite,Pytest,Vercel']];
sec('skills', 'Skills', `<h2>The stack, <em>in your hands</em></h2><p><span class="label">Black: languages and core. Blue: web. White: data and tools.</span></p><p>Push them around, or pick one up</p><div class="skill-pit">${map(S,g=>map(g[1].split(','),n=>`<div class="ball ${g[0]}">${n}</div>`))}</div>`, true);
const pit = $('.skill-pit'), els = all('.ball');
let B = [], R, W2, H, held, mx = -999, my = -999, acc = 0, last = [0, 0];
const drop = () => {
  W2 = pit.clientWidth;
  H = pit.clientHeight;
  R = Math.sqrt(.5*W2*H/(els.length*Math.PI));
  B = els.map((e, i) => {
    e.style.width = e.style.height = R*2+'px';
    e.style.fontSize = Math.max(9, R/3.6)+'px';
    return{e, x:R+Math.random()*(W2-2*R), y:-i*R, vx:0, vy:0}
  })
};
const step = () => {
  for(const b of B){
    if(b===held)continue;
    b.vy+=.5;
    b.vx*=.99;
    b.x+=b.vx;
    b.y+=b.vy;
    const dx = b.x-mx, dy = b.y-my, d = Math.hypot(dx, dy)||1;
    if(d<R+20){
      b.vx+=dx/d*2;
      b.vy+=dy/d*2
    }
  }
  for(let n = 0;n<6;n++)for(let i = 0;i<B.length;i++){
    const a = B[i];
    for(let j = i+1;j<B.length;j++){
      const b = B[j], dx = b.x-a.x, dy = b.y-a.y, d = Math.hypot(dx, dy)||.1, o = 2*R-d;
      if(o>0){
        const x = dx/d*o/2, y = dy/d*o/2;
        a.x-=x;
        a.y-=y;
        b.x+=x;
        b.y+=y;
        a.vx-=x*.2;
        a.vy-=y*.2;
        b.vx+=x*.2;
        b.vy+=y*.2
      }
    }
    if(a.x<R||a.x>W2-R){
      a.x = Math.max(R, Math.min(W2-R, a.x));
      a.vx*=-.5
    }
    if(a.y>H-R){
      a.y = H-R;
      a.vy*=-.3;
      a.vx*=.95
    }
  }
};
const phys = (t, dt) => {
  acc+=Math.min(dt, 100);
  for(;acc>16.67;acc-=16.67)step();
  for(const b of B)b.e.style.transform = `translate(${b.x-R}px,${b.y-R}px)`
};
if(!still){
  pin('skills', .6, () => {});
  ST.create({trigger:'#skills', start:'top 40%', end:() => '+='+innerHeight*1.6, onToggle:s => {
    gsap.ticker.remove(phys);
    if(s.isActive){
      if(!B.length)drop();
      gsap.ticker.add(phys)
    }
  }});
  const at = e => {
    const r = pit.getBoundingClientRect();
    mx = e.clientX-r.left;
    my = e.clientY-r.top;
    if(held){
      held.vx = mx-last[0];
      held.vy = my-last[1];
      held.x = mx;
      held.y = my
    }
    last = [mx, my]
  };
  pit.onpointerdown = e => {
    at(e);
    held = B.find(b => b.e===e.target);
    if(held)e.target.setPointerCapture(e.pointerId)
  };
  pit.onpointermove = at;
  pit.onpointerup = pit.onpointercancel = pit.onpointerleave = () => {
    held = null;
    mx = my = -999
  };
  addEventListener('resize', () => B.length&&drop())
}

// JOURNEY: each row = [period, label, title, place, one line]. ang = dial angle for each row
const J = [['2025', 'Research', 'ECC on Xilinx FPGAs', 'IEEE Xplore', 'Compared ECC implementations across four FPGA families.'], ['April 2026', 'Research', 'AES on Xilinx FPGAs', 'INDIACom, IEEE Xplore', 'Studied efficiency and power across four FPGA families.'], ['July to September 2026', 'Internship', 'Front-end AI Engineering', 'FlyRank.ai, remote', 'Built streaming chat and Generative UI applications.'], ['2028', 'What’s next', 'B.Tech in Computer Science', 'PSIT Kanpur', 'Expected graduation. CGPA so far: 7.56 / 10.']];
sec('journey', 'Journey', `<h2>Education and <em>experience</em></h2><div class="dial"><svg viewBox="-60 -60 120 120"><circle r="46" class="ring"/><circle r="46" class="arc" pathLength="360" transform="rotate(-90)"/>${map([...Array(12).keys()],i=>`<path d="M0-44v-4" transform="rotate(${i*30})"/>`)}<path class="hand" d="M0 0V-42"/>${map([2025,2026,2027,2028],(y,i)=>`<text x="${[0,55,0,-55][i]}" y="${[-52,2,56,2][i]}">${y}</text>`)}</svg><span class="dial-year"></span></div><div class="milestones">${map(J,m=>`<div><span class="label">${m[0]} · ${m[1]}</span><h3>${m[2]}</h3><p>${m[3]}</p><p>${m[4]}</p></div>`)}</div>`, true);
const ms = all('.milestones>div'), ang = [0, 112, 135, 270];
const turn = p => {
  const i = near(p, 4), a = ang[i];
  $('.hand').style.transform = `rotate(${a}deg)`;
  $('.arc').style.strokeDashoffset = 360-a;
  $('.dial-year').textContent = J[i][0].slice(-4);
  ms.forEach((m, k) => m.classList.toggle('on', k===i))
};
turn(0);
pin('journey', 1.8, turn);

// RECOGNITION: N = big numbers [value, suffix, caption, sub-line], C = certificates [name, issuer, Coursera verify id]
const N = [[2, '', 'IEEE Xplore papers', 'ECC and AES'], [5, '★', 'HackerRank Problem Solving', 'Gold badge'], [50, '+', 'LeetCode days', '2026 badge'], [7.56, '', 'CGPA out of 10', 'PSIT Kanpur'], [6, '', 'Years of Kathak', 'Allahabad Board']], C = [['Python Programming Fundamentals', 'Microsoft', 'GXHAVDYNO3F3'], ['AI Infrastructure: Deployment Types', 'Google Cloud', 'W7L05CX4JCDQ'], ['Prompt Engineering for Generative AI', 'IBM', 'Y1IVOB27RBY6'], ['AI Fluency: Framework & Foundations', 'Anthropic'], ['Claude 101', 'Anthropic'], ['AI Fluency for Small Businesses', 'PayPal and Anthropic'], ['Alpha (DSA with Java)', 'Apna College'], ['Nestlé E-learning: Resilience', 'Nestlé']];
sec('recognition', 'Recognition', `<h2>The numbers, and the <em>paper</em></h2><div class="recognition-columns"><div class="featured"><span class="featured-number"></span><p class="featured-title"></p><span class="label featured-sub"></span><span class="progress-bar"></span></div><div><span class="label certificate-count"></span><ol>${map(C,c=>`<li>${c[2]?`<a href="https://coursera.org/verify/${c[2]}">${c[0]} ↗</a>`:c[0]}<span class="label">${c[1]}</span></li>`)}</ol></div></div>`, true);
const num = {v:0};
let ni = -1;
const rec = p => {
  const i = near(p, 5), n = near(p, 8)+1;
  all('.recognition-columns li').forEach((l, k) => {
    l.classList.toggle('on', k<n);
    l.classList.toggle('new', k===n-1)
  });
  $('.certificate-count').textContent = `${n} / 8 certificates`;
  $('.progress-bar').style.width = p*100+'%';
  if(i===ni)return;
  ni = i;
  const [v, s, c, m] = N[i];
  $('.featured-title').textContent = c;
  $('.featured-sub').textContent = `${pad(i+1)} / 05 · ${m}`;
  num.v = 0;
  gsap.fromTo('.featured-number', {yPercent:40, opacity:0}, {yPercent:0, opacity:1});
  gsap.to(num, {v, duration:still?0:.8, overwrite:true, onUpdate:() => $('.featured-number').textContent = num.v.toFixed(v%1?2:0)+s})
};
rec(still?1:0);
pin('recognition', 2, rec);

// SINK EFFECT: the section underneath shrinks and fades as the next one rises

// sink the section underneath
if(!still)['projects', 'skills', 'journey', 'recognition', 'contact'].forEach(id => {
  const prev = $('#'+id).previousElementSibling.querySelector('.pinned-content');
  gsap.to(prev, {scale:.94, opacity:.4, ease:'none', immediateRender:false, scrollTrigger:{trigger:'#'+id, start:'top bottom', end:'top top', scrub:true}})
});
ST.refresh();
