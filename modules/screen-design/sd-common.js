/* Dates and the hand-in list, in one place, used by all three pages.
 *
 *  ── CHANGE THESE TWO LINES AND EVERYTHING FOLLOWS ────────────────────────
 *  WEEK1_MONDAY  the Monday teaching week 1 begins
 *  DEADLINE      submission, local time
 *  ─────────────────────────────────────────────────────────────────────────
 *
 *  Everything else — which week it is, what is due, how far behind a student
 *  is, the countdown — is computed from those two. Nothing is typed twice.
 */
const TERM = {
  /* First class, and it is a Tuesday — the whole module runs on one day.
     Eleven consecutive Tuesdays, 6 Oct to 15 Dec 2026, no reading week. */
  WEEK1: '2026-10-06',
  DEADLINE: '2027-01-08T21:00',
  WEEKS: 11,
  DAY: 'Tuesday'
};

/* The official assessment brief. It is the university's document and is linked
   exactly as issued — never edited here, even where the site words things
   differently. One constant so the deck and the handout cannot disagree about
   which file it is. */
const OFFICIAL_BRIEF = { file: 'Screen_Design_Assessment_Brief_CAF_2026-27.docx',
                         label: 'Official assessment brief', kind: 'Word', size: '20 KB' };

/* The Google Form students use to send their marks for an example. Empty until
   the form exists; the materials page says "posted in class" until then. Paste
   the form's share link here and nothing else needs to change. */
const MARKING_FORM = { council: '' };
/* The feedback forms: the optional check-in in week 7 and the second round in week 9. Paste each
   form's share link here; until then the pages say the link comes in class. */
const FEEDBACK_FORM = { w7: 'https://forms.cloud.microsoft/e/FkCJKpKu2d', w9: 'https://forms.cloud.microsoft/e/tSchWyEaBF' };
/* How to reach Mike outside class: office hours and private meetings, online, on a Wednesday or Thursday.
   The homepage and the Confused? page both draw this card (SD.officeCard). */
const CONTACT = { email: 'm.oustamanolakis@mmu.ac.uk', days: 'Wednesday or Thursday', until: 'Thursday 10 December' };
/* Week 11, the drop-in, and the last feedback before the break. Set `where` to 'both' (on campus, Teams as the alternative), 'room' or 'online'
   and every page follows: the homepage, week 11, and the announcement on week 10's page and slides. Paste
   the Teams meeting link into `teams` when it exists; until then the card says it is coming. */
const DROPIN = { where: 'both', teams: 'https://teams.microsoft.com/meet/3320663550917846?p=jiaf8nZCYyfOIu9dQa',
                 meetingId: '332 066 355 091 784 6', passcode: 'Q4nx9v4s', from: '11:00', to: '',
                 feedbackBy: 'Thursday 17 December', quiet: 'Friday 18 December', reply: 'Monday 21 or Tuesday 22 December' };


/* The day itself. The lecture, then two workshops with your group: one group starts each an hour later
   (11:00 and 15:00), so the workshops say both times. `time` is what every page shows. */
const SESSIONS = [
  { k:'lecture',  n:'Lecture theatre',  time:'09:00–10:00', hrs:1,
    who:'Everyone · 100+', where:'GM LT7', building:'Geoffrey Manton',
    led:'Mike', you:'Watch Mike build his own deck' },
  { k:'workshop', n:'Workshop 1', time:'10:00 or 11:00, by group', hrs:2,
    who:'3 groups · 30–35 each', where:'Breakout rooms', building:'Room allocation TBC',
    led:'Your group tutor', you:'Make this week’s part of your hand-in' },
  { k:'support',  n:'Workshop 2',  time:'14:00 or 15:00, by group', hrs:2,
    who:'Your group', where:'Same rooms', building:'After the lunch break',
    led:'Drop-in and office hours', you:'Work on your deck · ask · get feedback' }
];

/* The hand-in, with the week each item is produced in.
 *
 *  `dw` is the due week and it is what makes the progress bar move on its own:
 *  by the end of week N a student should have every item whose dw is N or less.
 *  It is the same number as the workshop that produces the item, because every
 *  workshop ends with something going into the folder — that is the whole
 *  design of the module and this field is where it is written down.
 */
/* The hand-in — one slide deck, filled in across the term.
 *
 *  Nothing is submitted weekly. A student copies the skeleton in week 1, pastes
 *  it into one deck — a section per slide — shares it, and fills a section at a time. `dw` is the
 *  week the section gets filled, which is the workshop that produces it.
 *
 *  This array generates three things and is the only place any of them is
 *  written: the copyable skeleton, the tick-list, and each week's "fill in this
 *  section". An earlier version had a filename per week and a separate outline,
 *  and the two disagreed within a day.
 *
 *  `f` is the fill-in lines for the skeleton. An empty string is a blank line.
 */
const PARTS = [
 {id:"A", name:"Design spec sheet", tag:"fill-in fields",
  desc:"Fill-in fields, not writing. Every one comes out of a workshop.",
  items:[
   {sec:"A1", t:"Theme & audience", dw:2, d:"Both fields filled",
    h:"Who is it for, and what do they need.",
    f:["Theme:","Audience:"]},
   {sec:"A2", t:"The journey, before and after", dw:7, d:"A goal, and both lists counted",
    h:"One goal a person has. How people reach it now — even if that is a WhatsApp group — and the screens of your version. Count both.",
    f:["Goal:","","BEFORE — how people do it now","1.  step  —  tool or screen","2.","3.","4.","5.","6.","Steps before:","","AFTER — your screens","1.  screen  —  job","2.","3.","4.","Screens after:"]},
   {sec:"A3", t:"Layout", dw:3, d:"Every field has a number",
    h:"Columns, gutter, margin, max width and a spacing scale \u2014 plus a breakpoint for each other screen size you design, if you design any. Ready-made ones are in the <a href=\"gallery.html#grids\">Gallery</a>.",
    f:["Columns:","Gutter:","Margin:","Max width:","Spacing scale:","Breakpoints (only for the other sizes you design):"]},
   {sec:"A4", t:"Typography", dw:4, d:"Every field has a number",
    h:"Families and roles, sizes, line heights, scale ratio, measure. Ready-made ones are in the <a href=\"gallery.html#type\">Gallery</a>.",
    f:["Heading family:","Body family:","Base size:","Scale ratio:","Sizes and their roles:","Line height:","Measure (characters per line):"]},
   {sec:"A5", t:"Colour + contrast table", dw:4, d:"No pair below 4.5:1 unlisted",
    h:"Hex codes with roles, and a contrast ratio for every text/background pair: at least 4.5:1 for ordinary text, 3:1 for large text and icons. <a href=\"gallery.html#contrast\">What a ratio means</a>.",
    f:["Background:  #","Surface:     #","Body text:   #","Quiet text:  #","Accent:      #","",
       "CONTRAST — every text on every background it sits on","  body on background   =      :1","  quiet on background  =      :1","  body on surface      =      :1","  accent on background =      :1"]},
   {sec:"A6", t:"Designing for everyone", dw:7, d:"Three people in hard situations, one decision each",
    h:"Three people in hard situations, and what your design does for each, on which screen. Start from the cards in <a href=\"inclusive.html\">Design for everyone</a>, copy them, and change the words to fit your service. One line each: in week 9, C5 picks one of them and says why it matters.",
    f:["Who, and in what situation:","What makes it hard:","What my design does, and on which screen:","","Who, and in what situation:","What makes it hard:","What my design does, and on which screen:","","Who, and in what situation:","What makes it hard:","What my design does, and on which screen:"]},
   {sec:"A7", t:"AI use log", dw:6, d:"Every AI use has a line",
    h:"One bullet for every time you use AI, as you go: which tool, what for, and what it gave you. You judge it later, in C8. Not using AI? One line: No AI used. <a href=\"toolkit.html#ai\">Using AI in this module</a>.",
    f:["One bullet for every time you use AI: which tool, what for, and what it gave you.","","•  e.g. ChatGPT, to suggest colour palettes for a bakery: three palettes. I kept none, but took the idea of warm neutrals.","•","•","","Not using AI? One line: No AI used."]}
  ]},
 {id:"B", name:"The work", tag:"images, with a caption each",
  desc:"Everything visual. Paste images straight into the deck as you make them. Screens get one slide each.",
  items:[
   {sec:"B1", t:"Concept sketches", dw:3, d:"Photo in the deck",
    h:"One screen, drawn eight different ways, quick and rough on paper, so you can pick the idea you would build. Wireframes (B5) are the same kind of drawing with a different job: every screen, drawn once, the way you chose. The sketch you circle here can become that screen’s wireframe. Your eight concept sketches from week 2 go here.",
    f:["[ paste photos of your layouts ]","Caption (it must fit on the slide):"]},
   {sec:"B2", t:"Mood board", dw:6, d:"One page, with sources and a date",
    h:"As many images as you need on one page, at least five or six: the feeling your design is aiming for. Generated images or your own photos, each with its source and a date, like November 2026.", f:["[ paste mood board ]","Caption (it must fit on the slide):"]},
   {sec:"B3", t:"Style tile", dw:6, d:"One page",
    h:"Type, colour and spacing with sample components. Build it in the <a href=\"gallery.html#tile\">Gallery</a>, or make your own.", f:["[ paste style tile ]","Caption (it must fit on the slide):"]},
   {sec:"B4", t:"Flow diagram", dw:7, d:"Before and after, mapped",
    h:"The journey as boxes and arrows: how people do it now (week 5), and your screens beside it (week 7). The Flow maker draws both and counts them; <a href=\"https://app.diagrams.net/\" target=\"_blank\" rel=\"noopener\">draw.io</a> or a photo of paper is just as good.", f:["[ paste flow diagram ]","Caption (it must fit on the slide):"]},
   {sec:"B5", t:"Wireframe set", dw:8, d:"One per screen in A2",
    h:"Every screen of your journey, drawn once, the way you chose, with real words: plain boxes and labels, or as detailed as you like. The concept sketch you circled in B1 can be the first one, redrawn with real words. Use any tool you like: paper, Canva, Figma, PowerPoint, Google Slides, the <a href=\"screen-maker.html\">Screen maker</a> or <a href=\"https://app.diagrams.net/\" target=\"_blank\" rel=\"noopener\">draw.io</a>. The tool is not marked; a complete set is.", f:["[ paste wireframes ]","Caption (it must fit on the slide):"]},
   {sec:"B6", t:"The finished screens", dw:9, d:"Every screen of the journey",
    h:"Every screen of your journey, one per slide, with wording and content as real as you can make them: real words, names and numbers, no filler text. Fidelity is your choice, from mid-fidelity wireframes to polished screens with your grid, type and colours from A3\u2013A5. Link them, button by button, to the slide each one leads to, and these screens are your prototype. Make them in PowerPoint, Google Slides, Figma or anything you like.", f:["[ paste screens ]","Caption (it must fit on the slide):"]},
   {sec:"B7", t:"Other screen sizes (optional)", dw:9, d:"Only if your project needs them", opt:true,
    h:"Optional. If your journey is used on more than one size of screen, show your key screens at those sizes \u2014 adapted, not shrunk. Improving the flow matters more than making more screens.", f:["[ paste screens at other sizes, if you made any ]","Caption (it must fit on the slide):"]},
   {sec:"B8", t:"Click-through (only if needed)", dw:10, d:"Only for a prototype in Figma or Canva", opt:true,
    h:"<b>Only if your prototype is in Figma, Canva or another tool, not your linked B6 slides.</b> Put the link here, shared so anyone with the link can view it. Then list your screens and what each button links to, so the marker can check every link without guessing. If your B6 slides are linked in your deck, skip this, or write one line saying so. The journey your prototype clicks through, step by step, is <code>D2</code>. How to link B6 in PowerPoint: <a href=\"weeks.html?w=10#workshop\">week 10</a>.",
    f:["Only if your prototype is outside this deck (Figma, Canva\u2026)","Link:","Start on:","","Screen  \u2192  what you click  \u2192  where it goes","1. Home  \u2192  \u201cBook an open day\u201d  \u2192  Choose a day","2.","3.","","Linked your B6 slides instead? One line: \u201cMy prototype is my linked B6 screens. Start on slide __.\u201d"]}
  ]},
 {id:"C", name:"Rationale", tag:"short written answers",
  desc:"The written part, about 500–700 words in all: about 70–90 words for each of C1–C8, drafted in the week that made each decision. C1–C5 each quote something from Part A; C6–C8 each name one decision on your screens.",
  items:[
   {sec:"C1", t:"Theme & audience", dw:10, d:"Quoting A1",
    h:"Who it is for, what they need, why this topic.",
    f:["(About 70–90 words — quote something from A1)"]},
   {sec:"C2", t:"Layout & hierarchy", dw:10, d:"Quoting A3",
    h:"What you wanted read first, and the grid that made it happen.",
    f:["(About 70–90 words — quote a number from A3)"]},
   {sec:"C3", t:"Typography", dw:10, d:"Quoting A4",
    h:"Why this pairing, this scale, this measure.",
    f:["(About 70–90 words — quote a size or the scale from A4)"]},
   {sec:"C4", t:"Colour", dw:10, d:"Quoting A5",
    h:"Why these colours, and what the contrast figures changed.",
    f:["(About 70–90 words — quote a contrast ratio from A5)"]},
   {sec:"C5", t:"User needs & accessibility", dw:9, d:"Quoting a decision from A6",
    h:"About 70–90 words, written in week 9, once your screens are finished. A6 lists what you decided; C5 argues for one of those decisions. Pick the one that helps the most people, say who it helps and why, and name the finished screen it is on. Your before-and-after counts can back it up. Required by the brief. Do not test your design with people outside class: that needs ethics approval this assessment does not have. A classmate looking at your work in class is practice, not evidence.",
    f:["(About 70–90 words — quote one decision from A6)","","The brief asks for this one by name."]},
   {sec:"C6", t:"Ethics or sustainability", dw:10, d:"One dimension named",
    h:"One environmental, ethical or social dimension of your design, and one decision on your screens that answers it. Required by the brief.",
    f:["(About 70–90 words — name one decision on your screens)","","Pick ONE and be concrete. Data you chose not to collect. A dark pattern you",
       "refused. Image weight and what it costs to load. Something you made work",
       "without an account."]},
   {sec:"C7", t:"A cross-cultural consideration", dw:7, d:"One consideration named",
    h:"One cross-cultural communication point relevant to your design, and the decision on your screens that answers it. Required by the brief. Eight are on <a href=\"inclusive.html#c7\">Design for everyone</a>, each with a paragraph to copy and edit: names, dates, addresses, colour, icons, translation, money, titles.",
    f:["(About 70–90 words — name one decision on your screens)","","Pick ONE: colour symbolism · reading direction · icon universality ·",
       "cultural specificity of the imagery you used."]},
   {sec:"C8", t:"Your AI use", dw:6, d:"Your use judged, or a reason for not using any",
    h:"Which tools, for what, and how you evaluated or changed the output. Or why you chose not to use any, and what you did instead: that counts the same. Required by the brief. <a href=\"toolkit.html#no-ai\">If you choose not to use AI</a>.",
    f:["(About 70–90 words)","","Not the same as the A7 log. A7 is the record; this is what you make of it —",
       "was the output any good, whose work is it, what did you change and why."]},
   {sec:"C9", t:"References", dw:11, d:"Everything you cited, listed",
    h:"<a href=\"http://libguides.mmu.ac.uk/refguide\">Cite Them Right Harvard</a>: cite in the text, and list everything here. The list does not count toward the 500\u2013700 words; in-text citations do.",
    f:["Cite Them Right Harvard · libguides.mmu.ac.uk/refguide","",
       "Author, A. (Year) Title. Place: Publisher.","",
       "1.","2.","3."]}
  ]},
 /* Appendices. Added in week 1 of the 2026-27 run (October 2026), after
    students asked how to show an improvement. The brief allows it: one PDF,
    assessed holistically, and only the rationale has a strict word limit. They
    go at the end of the deck so nothing students built in week 1 renumbers.
    They belong to no week (October 2026): a student can capture the before as
    soon as the goal is set, and finishes all three by the deadline, so dw is
    the last week and no workshop lists them in out.sec. Week 2 invites D1. */
 {id:"D", name:"Appendices", tag:"before and after \u2014 no word count",
  desc:"The evidence that your version is better: the process as it is now, what happened to each step, and two screens side by side. Then your AI statement. Anything else that helps your case is welcome here too \u2014 competitors, news stories, screenshots from review sites \u2014 if it has no better place in the deck.",
  items:[
   {sec:"D1", t:"The process before", dw:11, d:"Every step, captured and numbered",
    h:"How people reach the goal now \u2014 screenshots, a photo of the paper form, the WhatsApp chat. One image per step, numbered to match A2, with the wireframe you stripped back from your worst step beside its screenshot. It is evidence, not design: nobody marks how it looks.",
    f:["[ one image per step, numbered to match A2 ]","1.","2.","3.","4.","","Steps before (from A2):"]},
   {sec:"D2", t:"Before \u2192 after, mapped", dw:11, d:"What happened to every step",
    h:"Each step before, and what happened to it: kept, merged, moved or removed \u2014 with a reason. A step the law or a policy requires can move or merge, never disappear.",
    f:["BEFORE STEP  \u2192  AFTER  \u2014  what happened, and why","1.","2.","3.","4.","5.","6.","","Steps before:        Screens after:"]},
   {sec:"D3", t:"Side by side", dw:11, d:"Two key screens, before and after",
    h:"The two places your change matters most: before on the left, after on the right, and one line under each pair saying what changed.",
    f:["[ before ]   [ after ]","What changed:","","[ before ]   [ after ]","What changed:"]},
   {sec:"D4", t:"AI statement", dw:11, d:"Used or not, said plainly",
    h:"Whether you used AI, said plainly. If you did, point to your log in A7 and say where in the deck it shows. If you did not, one line: No AI used. <a href=\"toolkit.html#ai\">Using AI in this module</a>.",
    f:["AI used:  yes / no","","If yes: every use is logged in A7. It shows in these sections:","","If no:  No AI used."]}
  ]}
];

/* ---- derived, never typed ---------------------------------------------- */
const SD = (() => {
  const start = new Date(TERM.WEEK1 + 'T00:00');
  const dead  = new Date(TERM.DEADLINE);
  const DAY   = 86400000;
  const midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());

  const all = PARTS.flatMap((p, pi) => p.items.map((it, i) => ({...it, key:`sd-${p.id}-${i}`, part:p.id})));

  /** Teaching week number, or 0 before term, or WEEKS+1 after it. */
  /* A teaching week runs Monday to Sunday. The term starts on session day (a
     Tuesday), and counting weeks from there left every Monday showing last
     week — the homepage said week 1 on the day before week 2's class. Weeks
     are counted from the Monday of the first week; session dates are still
     the Tuesday (dateOf). */
  const weekStart = new Date(start); weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
  function week(now = new Date()){
    /* Rounded, not floored, for the same DST reason: a whole number of days
       apart can measure 23 or 25 hours across a clock change. */
    const days = Math.round((midnight(now) - midnight(weekStart)) / DAY);
    if (days < 0) return 0;
    return Math.min(TERM.WEEKS + 1, Math.floor(days / 7) + 1);
  }
  /* setDate, not milliseconds. The clocks go back on 25 October 2026, so
     start + n×7×86400000 lands an hour early and every week after it printed a
     day out. Calendar arithmetic has no such hour. */
  function dateOf(w){ const d = new Date(start); d.setDate(d.getDate() + (w - 1) * 7); return d; }
  const mondayOf = dateOf;   /* old name, still used by a page or two */
  function daysToDeadline(now = new Date()){
    return Math.ceil((dead - now) / DAY);
  }
  /** Items a student should have finished by the END of week w. */
  function expectedBy(w){ return all.filter(i => i.dw <= w).length; }
  /** Items produced in week w — the "this week, do this" list. */
  function dueIn(w){ return all.filter(i => i.dw === w); }
  /** The last week a part is worked on — its soft deadline. Derived, so moving
   *  a section between weeks moves the target with it. */
  function partDeadlines(){
    return PARTS.map(p => {
      const w = Math.max(...p.items.map(i => i.dw));
      return { id:p.id, name:p.name, week:w, date:dateOf(w), n:p.items.length };
    });
  }

  function read(){ try { return JSON.parse(localStorage.getItem('sd-check') || '{}'); } catch(e){ return {}; } }
  function write(s){ try { localStorage.setItem('sd-check', JSON.stringify(s)); } catch(e){} }
  function doneCount(){ const s = read(); return all.filter(i => s[i.key]).length; }
  function isDone(k){ return !!read()[k]; }

  /** The document, as plain text, ready to paste into PowerPoint or Google Slides.
   *  Generated from PARTS so it can never drift from the tick-list. */
  /** One slide's worth of text: the students build the deck a slide at a time,
   *  so each section is copied on its own. Same PARTS source as everything else. */
  function slideText(sec){
    if (sec === 'cover') return ['SCREEN DESIGN — PORTFOLIO', 'Student ID:',
      '(do not put your name anywhere in this deck)'].join('\n');
    const p = PARTS.find(g => g.items.some(i => i.sec === sec));
    const it = p.items.find(i => i.sec === sec);
    const L = [`${it.sec} · ${it.t}`, `Part ${p.id} — ${p.name}`];
    L.push('');
    it.f.forEach(line => L.push(line));
    return L.join('\n').replace(/\n+$/, '');
  }

  function skeleton(){
    const L = [];
    L.push('SCREEN DESIGN — PORTFOLIO');
    L.push('Student ID:');
    L.push('(do not put your name anywhere in this document)');
    L.push('');
    L.push('ONE RULE FOR ALL TEXT: no caption, answer or paragraph runs past one slide.');
    L.push('');
    PARTS.forEach(p => {
      L.push('='.repeat(58));
      L.push(`PART ${p.id} — ${p.name.toUpperCase()}`);
      if (p.id === 'C') L.push('500–700 words in all — the brief\'s one strict limit. Every section quotes a number from Part A.');
      if (p.id === 'D') L.push('Appendices do not count toward the word budget.');
      L.push('='.repeat(58));
      L.push('');
      p.items.forEach(it => {
        L.push(`${it.sec}.  ${it.t.toUpperCase()}`);
        it.f.forEach(line => L.push(line ? '     ' + line : ''));
        L.push('');
      });
    });
    return L.join('\n');
  }

  const fmt = d => d.toLocaleDateString('en-GB', {day:'numeric', month:'long', year:'numeric'});
  const fmtFull = d => d.toLocaleDateString('en-GB',
    {weekday:'long', day:'numeric', month:'long', year:'numeric'}) + ', ' +
    d.toLocaleTimeString('en-GB', {hour:'2-digit', minute:'2-digit'});
  const fmtShort = d => d.toLocaleDateString('en-GB', {day:'numeric', month:'short'});

  /** The feedback form running now, or null: the week 7 form in weeks 7 and 8, the week 9 form in weeks 9
   *  and 10. The bar's "Feedback form" link uses the same dates (navfix bakes them in). */
  function feedback(now = new Date()){
    const w = week(now), k = (w === 7 || w === 8) ? 'w7' : (w === 9 || w === 10) ? 'w9' : null;
    return k && FEEDBACK_FORM[k] ? { k, u: FEEDBACK_FORM[k] } : null;
  }
  /** Office hours and private meetings: one card, the same words wherever it appears. */
  function officeCard(){
    if (!document.getElementById('ofcss')) { const st = document.createElement('style'); st.id = 'ofcss'; st.textContent =
      '.ofc{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--lec);border-radius:0 14px 14px 0;padding:16px 20px;margin:18px 0;max-width:820px}' +
      '.ofc h3{margin:0 0 4px;font-size:1.12rem;color:var(--ink)}.ofc p{margin:0 0 12px;color:var(--ink-2);line-height:1.5}' +
      '.ofc .ofa{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}' +
      '.ofc a.ofb{display:inline-flex;align-items:center;min-height:44px;padding:8px 18px;border-radius:10px;background:var(--lec);color:#fff;font-weight:700;text-decoration:none}' +
      '.ofc a.ofb:hover{filter:brightness(1.1)}.ofc a.ofb:focus-visible{outline:3px solid var(--ink);outline-offset:2px}html[data-theme="dark"] .ofc a.ofb{color:#151314}' +
      '.ofc code{font-size:0.92rem;color:var(--ink)}';
      document.head.appendChild(st); }
    const body = 'Hello Mike,\n\nI would like to meet online about:\n\nTimes that suit me (' + CONTACT.days + '):\n\n';
    const href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Screen Design: meeting request')}&body=${encodeURIComponent(body)}`;
    return `<div class="ofc"><h3>Office hours and private meetings</h3><p>Want to talk something through, one to one? Contact Mike directly. We can meet online, any ${CONTACT.days}, before ${CONTACT.until}.</p><div class="ofa"><a class="ofb" href="${href}">Email Mike to arrange a meeting</a><span>or write to <code>${CONTACT.email}</code></span></div></div>`;
  }

  /** Week 11's drop-in and the last feedback before the break: one card, the same words on the homepage,
   *  the week 10 and 11 pages and the week 10 slides. Everything in it comes from DROPIN. */
  function dropinCard(){
    if (!document.getElementById('dicss')) { const st = document.createElement('style'); st.id = 'dicss'; st.textContent =
      '.dic{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--lec);border-radius:0 14px 14px 0;padding:16px 20px;margin:18px 0;max-width:820px}' +
      '.dic h3{margin:0 0 4px;font-size:1.12rem;color:var(--ink)}.dic p{margin:0 0 12px;color:var(--ink-2);line-height:1.5}.dic p b{color:var(--ink)}' +
      '.dic .dia{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 0 16px}.dic .dia:last-child{margin-bottom:0}' +
      '.dic a.dib{display:inline-flex;align-items:center;min-height:44px;padding:8px 18px;border-radius:10px;background:var(--lec);color:#fff;font-weight:700;text-decoration:none}' +
      '.dic a.dib:hover{filter:brightness(1.1)}.dic a.dib:focus-visible{outline:3px solid var(--ink);outline-offset:2px}html[data-theme="dark"] .dic a.dib{color:#151314}' +
      '.dic .dsoon{color:var(--ink-3);font-style:italic}';
      document.head.appendChild(st); }
    const day = dateOf(TERM.WEEKS).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const W = DROPIN.where, time = DROPIN.from + (DROPIN.to ? '\u2013' + DROPIN.to : '');
    const head = W === 'online' ? `drop-in on Teams, ${day}, from ${time}` : `no class, only the workshop \u00b7 ${day}`;
    const say = W === 'room' ? 'Mike is on campus for the workshop, to look at your work and help anyone who comes.'
      : W === 'online' ? `Mike is on Teams from ${time} to look at your work and help anyone who joins. <b>Message Mike on Teams and he clocks you in.</b>`
      : `Mike is on campus. Prefer to work from home? <b>Drop in on Teams at ${time}</b>: Mike clocks you in, and gives feedback over Teams if you need it.`;
    const join = W === 'room' ? '' : DROPIN.teams
      ? `<div class="dia"><a class="dib" href="${DROPIN.teams}" target="_blank" rel="noopener">Join the drop-in on Teams</a>${DROPIN.meetingId ? `<span>Meeting ID <code>${DROPIN.meetingId}</code> \u00b7 passcode <code>${DROPIN.passcode}</code></span>` : ''}</div>`
      : '<div class="dia"><span class="dsoon">The Teams link appears here before the session.</span></div>';
    const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Screen Design: feedback')}`;
    return `<div class="dic"><h3>Week ${TERM.WEEKS}: ${head}</h3>
      <p>${say}</p>${join}
      <h3>Last chance for feedback: ${DROPIN.feedbackBy}</h3>
      <p>Email Mike for feedback any time from now until ${DROPIN.feedbackBy}. Not heard back by ${DROPIN.quiet}? Probably too many emails: you will hear back on ${DROPIN.reply}. No feedback over the break.</p>
      <div class="dia"><a class="dib" href="${mail}">Email Mike for feedback</a><span>or write to <code>${CONTACT.email}</code></span></div></div>`;
  }

  return { start, dead, all, total: all.length, week, dateOf, mondayOf, daysToDeadline, feedback, officeCard, dropinCard, DROPIN, CONTACT,
           SESSIONS, DAY: TERM.DAY, PARTS, skeleton, slideText,
           expectedBy, dueIn, partDeadlines, read, write, doneCount, isDone, fmt, fmtFull, fmtShort, WEEKS: TERM.WEEKS };
})();
