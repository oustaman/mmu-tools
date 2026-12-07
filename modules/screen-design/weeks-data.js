/* Eleven weeks, as students read them.
 *
 *   SHOWN     what the lecture hour shows: a title, a link and one takeaway. How to run it in
 *             the room is not written here (deleted 23 Oct 2026, with the tutors' panel).
 *   WORKSHOP  what to make (out.sec, ticked against the Checklist), the steps in one or two
 *             sentences each, one line for before next week, and the questions people ask.
 *
 *  Each fact lives on one page of the site; a step links to its owner rather than restating it.
 *  Weeks 1 and 2 keep their number of steps: the staff marking sheets pair a note with each.
 *  Still here only for other pages, until they are reworked: makes, three, aim (the Overview)
 *  and mistake (the week 1 staff sheet). Nothing on the week page shows them.
 */
/* Mike's own deck, built live in the lecture from week 7 (link given 23 Nov 2026). One place: the weeks below use it. */
const MIKE_DECK = 'https://stummuac-my.sharepoint.com/:p:/g/personal/55140857_ad_mmu_ac_uk/IQDV27v9jjmrSq7u8_kTYVsZAfB4l9mmfby6VRKfrCvY_6s?e=v5qbZz';
/* The Elternfreund prototype PDF (Lars Jensen), for students on Moodle, behind the MMU login: it has no licence that
   allows a public copy, so this site links to it and never hosts it (23 Nov 2026). Also typed in examples.html; here, not sd-common.js, because the marking sheets load this file alone. */
const ELTERN_PDF = 'https://moodle.mmu.ac.uk/pluginfile.php/8970752/mod_resource/content/1/prototyp-elternfreund-140403153421-phpapp01.pdf';
const WEEKS = [
{
 n:1, title:"Why screens look the way they do",
 makes:["3 teardowns","3 theme ideas"],
 shown:[
  {core:true, s:"The assessment brief", u:"index.html#brief", take:"The whole assessment is one document, and every section of it is listed on the hand-in page. Everything you are told this term is already in that brief."},
  {core:true, slides:"Teardowns", s:"Three live teardowns", u:"teardowns.html", take:"Learn to say what you read first and which of five devices did it: scale, weight, colour, space, position. That vocabulary is what C2 is written in."},
 ],
 three:[
  {t:"Your shared folder and deck", d:"On OneDrive, shared with us, a slide for every section."},
  {t:"A mark you had to defend", d:"You marked the fake submission, and heard how we mark it."},
  {t:"Three possible themes", d:"Bring them to week 2 — one becomes your project.", open:true},
 ],
 workshop:{
  aim:"Set up your deck, then mark somebody else's.",
  out:{"sec": ["—"]},
  run:[
   {s:"Make your folder and share it", d:"Follow <a href=\"assessment.html#setup\">Set up your deck</a> on the Checklist: a OneDrive folder called <code>Screen Design</code>, shared with your tutors and the teaching staff."},
   {s:"Set up the one deck", d:"Then the deck inside it, with a slide for every section, as <a href=\"assessment.html#setup\">Set up your deck</a> shows. That is your whole assessment, empty."},
   {s:"Read the rubric, in fours", d:"In groups of four, open <a href=\"rubric.html\">the blank rubric</a> and write one sentence per criterion: what would a marker have to see to give a good mark?"},
   {s:"Mark the example portfolio", d:"Same groups. Mark <a href=\"example.html\">the example portfolio</a> on the rubric: a band and a mark for each criterion, and one sentence of evidence for every number."},
   {s:"Compare the marks", d:"Every group’s marks go up on the board, then ours. Where you disagree, find the page that settles it."},
   {s:"The one thing to take away", d:"Everything the brief asked for is there, and almost none of it is evidenced. That gap is what this module is about."},
  ],
  between:"Choose three possible themes. Week 2 settles on one.",
  mistake:"Marking on how it looks. Two groups in three give the visual criterion the highest number and cannot say why.",
  stuck:[
   ["I can’t find OneDrive", "office.com, sign in with your university account, then OneDrive in the launcher. Not a personal Microsoft account."],
   ["Is this a real student?", "No. We wrote it. Nothing in it comes from anybody’s submission."],
  ]
 }
},
{
 n:2, title:"Composition and visual hierarchy",
 makes:["Example 2 marked","Theme locked","8 concept sketches"],
 shown:[
  {core:true, s:"Scale, weight, space — live", take:"Changing one thing — size, weight, spacing — changes what gets read first. That is the whole of hierarchy."},
  {core:true, s:"One app, four layouts", take:"A layout decides whose job comes first, and every other job waits. Say which job your screen puts first, and what it makes wait."},
 ],
 three:[
  {t:"Example 2, marked", d:"A band, a mark and a line of evidence for each criterion — sent through the form."},
  {t:"Your theme, locked", d:"Part A §1 filled in: theme, audience and your goal. Need longer? Week 3 — the later you change it, the more you redo."},
  {t:"A first piece of work in your deck", d:"Eight concept sketches of one screen: quick, rough drawings on paper, photographed onto B1’s slide. Pick the one you would build before week 3.", open:true},
 ],
 workshop:{
  aim:"Mark the complete example, lock your theme, and put a first piece of work in your deck.",
  out:{"sec": ["A1", "B1", "C1"]},
  maybe:["D1"],   /* worth starting now if the goal is clear; no week owns the appendices */
  bring:"A4 paper and a thick marker · your three possible themes",
  run:[
   {s:"Mark Example 2, alone first", d:"Open <a href=\"example-council.html\">the complete example</a> and <a href=\"rubric.html\">the blank rubric</a>. Alone: a band, a mark and one sentence of evidence for each criterion, then one overall mark."},
   {s:"Send your marks", d:"Through the form on <a href=\"examples.html#portfolios\">Examples</a>. The class average goes up beside our marks after the workshop; nobody sees whose is whose."},
   {s:"Compare in fours", d:"Read your marks aloud. Wherever you are more than a band apart, find the slide that settles it."},
   {s:"What makes it complete, and what stops it being a First", d:"As a room: what does it have that the week 1 portfolio did not? And why is it not a First?"},
   {s:"Choose your theme", d:"Fill in <code>A1</code>: your theme, your audience, and your goal, the one thing a person is trying to get done. Then <code>C1</code>, while the decision is fresh; and if you can, start <code>D1</code> with screenshots of how people do it today."},
   {s:"Eight concept sketches", d:"Draw the one screen your goal needs most, eight ways, markers only. Photograph all eight onto <code>B1</code>’s slide today."},
  ],
  between:"Pick the concept sketch you would build. Not sure of your theme yet? <a href=\"ideas.html\">Theme ideas</a>.",
  mistake:"Marking on looks. This one is well designed: the marks turn on what it evidences, and on where it stops.",
  stuck:[
   ["It looks finished. Isn’t it a First?", "Look at C5 and C6: strong design, its claims asserted rather than measured, and its hardest question answered in a sentence."],
   ["My mark is far from the others", "Good, that is the exercise. Find the slide that would change your mind, or theirs."],
   ["Out of ideas at four sketches", "Normal. Move one thing and redraw."],
   ["Can I use Figma?", "Not for concept sketches: on paper you get eight in the time Figma gets you one."],
  ]
 }
},
{
 n:3, title:"The grid",
 makes:["Layout spec → Part A §3","C2 drafted"],
 shown:[
  {core:true, s:"One menu, four grids", take:"A grid decides how much fits. Choose the grid for your content, not for the look."},
  {core:true, s:"One website, every grid", take:"Twelve columns divide by two, three, four and six; sixteen will not take a row of three. Choose a count that divides the way your content does."},
 ],
 three:[
  {t:"Your theme, locked", d:"If it was not already: A1 filled in, and the goal at the top of A2."},
  {t:"Your six numbers", d:"Part A §3 filled in from the grid deck’s last slide. Nothing says “about” or “roughly”."},
  {t:"C2 started", d:"Once your numbers are set: what you want read first, quoting three of them.", open:true},
 ],
 workshop:{
  aim:"Know what each layout number means. Then, if you have a theme, set your own; if you do not, find one.",
  out:{"sec": ["A1", "A3", "C2"]},
  run:[
   {s:"Play with the grid deck", d:"Open <a href=\"grid-numbers.html\">A grid in six numbers</a> and push every slider to its extremes. One slide per number, using Example 2’s A3."},
   {s:"Got a theme? Measure a real site’s grid", d:"Pick a website from your theme and measure its max width, margin and breakpoints, then count the columns at each breakpoint: <a href=\"toolkit.html#measure\">Toolkit › Measure a website</a> shows how. Set your own numbers on <a href=\"grid-numbers.html#s9\">the deck’s last slide</a>, copy them into A3, and say what you kept from the site and why."},
   {s:"No theme yet? Find one", d:"Press the button on <a href=\"ideas.html\">Theme ideas</a> until one is something you would use, change one thing so it is yours, and copy it into A1. Then start A3 from Example 2’s numbers."},
   {s:"Write C2, if your numbers are set", d:"One slide: what you want read first on your main screen, and the grid that makes it happen. Quote three numbers from <code>A3</code>."},
  ],
  between:"Fill in every box of <code>A3</code>.",
  mistake:"Copying Example 2’s numbers without asking whether they suit your screens. Start from them; then change them.",
  stuck:[
   ["What are the six numbers?", "The first slide of <a href=\"grid-numbers.html\">the grid deck</a> lists them, one slide each after that."],
   ["How many columns?", "Four on a phone is common. On a bigger screen, a number your content divides into: 8 or 12."],
   ["Does it have to be 8px?", "No. Consistent, and written down."],
  ]
 }
},
{
 n:4, title:"Type, colour and the grid: one visual system",
 makes:["Layout, type and colour → Part A §3–5","A first style tile","C3 and C4 drafted"],
 shown:[
  {core:true, slides:"Colour and type", s:"Colour and type speak first", u:"type-colour.html", take:"Here red reads as stop and blue as trust; the same words read as a threat or a welcome, depending on the typeface. Choose colours and type for what they say to your audience."},
  {core:true, s:"Gallery: grids, type and colour", u:"gallery.html", take:"Choose one of each, write them down, use them everywhere, and say why."},
  {core:true, s:"One example: the bakery, for type, colour and grid", u:"case-bakery.html#s16", take:"Every number in a spec has a reason, and the reason names a person: who reads it, where, on what. That is what C3 and C4 are made of."},
 ],
 three:[
  {t:"Part A §3–5 filled in", d:"Every row a number. A5 has a ratio for every text pair, none under 4.5:1."},
  {t:"A first style tile", d:"Your three screens from the style kit, in your own words, pasted into B3."},
  {t:"C3 and C4 drafted", d:"Why this type and why these colours, quoting the numbers.", open:true},
 ],
 workshop:{
  aim:"See how three redesigns decided their type, colour and grid — then decide yours, write them into Part A §3–5, and see them on your own screens.",
  out:{"sec": ["A4", "A5", "C3", "C4"]},
  run:[
   {s:"Study one or more cases", d:"Open <a href=\"case-missed-bin.html#s16\">the missed bin</a>, <a href=\"case-railcard.html#s16\">the Railcard</a> or <a href=\"case-short-course.html#s16\">the Welsh course</a>, and answer <a href=\"examples.html#questions\">the six questions</a>. Each link opens the case on the slide that answers most of them, <i>The redesign’s A3, A4 and A5</i>. Time left? Take another."},
   {s:"Play with the Style kit", d:"Open the <a href=\"style-kit.html\">Style kit</a> and press <b>Show all three wrong</b>. Then try grids, typefaces and palettes on the three screens, with your own service’s words in the boxes."},
   {s:"Pick your type and colour", d:"Choose a typeface for <code>A4</code> and a palette for <code>A5</code>, in the <a href=\"gallery.html\">Gallery</a> or the Style kit, and copy them in with their sources (C9). Then one slide each for <code>C3</code> and <code>C4</code>:<br>• <b>Who</b> reads it, where, and on what?<br>• <b>Why</b> this typeface and these colours, for them? Name one you rejected.<br>• <b>One number</b> from A4 or A5: a size, a ratio."},
   {s:"Check-in: your tutor comes round", d:"One question: <b>you made your A5 pick. Why those colours? What is the rationale?</b>"},
  ],
  between:"If any text pair in A5 fails, fix it and copy A5 again.",
  mistake:"Choosing by look alone. Choose for your audience, then check the numbers.",
  stuck:[
   ["Which case should I study?", "Any of them. One studied properly beats three skimmed."],
   ["I missed week 3", "Start here. The Gallery gives you a complete A3, A4 and A5 in one sitting, with sources."],
   ["Do I have to use the Gallery?", "No. Your own choices and any tool are fine; the Gallery shows what a complete answer looks like."],
   ["My brand colour fails", "Darken it until it passes, or keep it for large text and decoration only."],
   ["Where do I cite the fonts and grid?", "C9. The Gallery and the Style kit write the references for you."],
  ]
 }
},
{
 n:5, title:"The journey, and your first wireframes",
 makes:["The journey before → Part A §2","The journey, mapped → B4","The before, captured → D1","First wireframe → B5"],
 shown:[
  {core:true, s:"Before and after: the painful one", u:"case-bakery.html", take:"The before is evidence, even when it is a message thread. Count it — channels, messages, days — and every count becomes a line in C5 and D2."},
  {core:true, slides:"Drawing a flow", s:"Drawing a flow", u:"flow-grammar.html", take:"A flow has six marks to learn. The ✗ marks show the problems your design has to fix."},
  {core:true, slides:"Thinking in wireframes", s:"Thinking in wireframes: one whole journey", u:"wireframes.html", take:"Decide what goes on the screen, in what order and in what words. Fonts and colours can wait."},
 ],
 three:[
  {t:"Your journey before, counted and mapped", d:"Part A §2: the goal and every step people take now, with the count — and the same steps drawn as a flow in B4."},
  {t:"The before, captured", d:"D1: one screenshot or photo per step, numbered to match A2, and your worst screen stripped back to a wireframe beside its screenshot."},
  {t:"Your first wireframe", d:"One screen that fixes your worst ✗, in B5.", open:true},
 ],
 workshop:{
  aim:"Map how it works today, strip the worst screen back to a wireframe to show what goes wrong, then fix that one screen.",
  out:{"sec": ["A2", "B4", "D1", "B5"]},
  bring:"Access to the service you are improving · paper and a marker, if you draw on paper",
  run:[
   {s:"Take a flow apart", d:"Copy this code, open the <a href=\"flow.html\">Flow maker</a>, press <b>Save</b>, paste it under <b>Carrying on?</b> and press <b>Bring it back</b>. Click each box to see how it’s set up, then change things, add a branch, and break it: Undo puts it right. When you’re ready for your own, press <b>More</b>, then <b>Start again</b>. Already started yours? Press Save and keep that text first.", code:"FLOW1zrZTPatwwEIdfRQz0FAW83j9JdAkltLfSQltKCXuQrbEtIkuOJHtrFkOfpg_WJym25cTBLWzY3mzZzPdpfhodITdcAYO3pDC1Q3Io0CLBBm1rNBLnayHRkaxWinhZ9iumciRBqXOSSKVQAIUEM2MR2P2eAs88WmD3R5ACGPDVZXmI8qttuQEKHhh8Rm7TAigcgAFQeAAGqIcyXADLuHJIQRuP4_fMmnIsXQE7QgosomCBRV1HJ0gcIFU9QTy3PjC4UsNGUHt3G4DOY3UCMQUGiaoRnuGrBXwd4K4M8HehfbcvN_l4ApBrN_SuL9Oi6wua_p-e1q9pMy3xmxF7nTbQ7SmYLAPmbY3PqvFCdRNUGwyq301tSWFKnHolhEXnyAWp0FQKz27XeuGwDQ7tLjh8ssZkgS8wVdxyL40mF8SN5-I8g83CYDca7KIfweBbIdPizLTqShkuFoHVWjZonfTtU3CrKCTXRP9KbnRezZyvgvP6MTh_nXi9c4rWy0ym3L8ysb-w1wv2dWDv5NMI62m4LGZoUadI7r5c_v756_Vx5RZRL_KKZ_zZSR_5H32BlgjpUlNr74JKvH1DnNS5QlKhdUafqDPrQWKnp-WtEy_6Mg8yhDJPewjG6Eza0v0Hj_HwvMhiUttOansKh6IFduwoNBKHiR7uYwqeJ7M3hXk_W-w4TguDDy1xaZ9ErzpGwuC91NIVKKCjIOLJtPsD"},
   {s:"Map how it works today", d:"Into <code>A2</code>: your goal, then every step people take now, with the count: steps, taps, fields, messages, days waiting. Then draw the same steps in the <a href=\"flow.html\">Flow maker</a> with the six marks from <a href=\"flow-grammar.html\">Drawing a flow</a>, mark each ✗ where people get stuck, and <b>copy the slide into B4</b>. Paper, photographed, is just as good. More detail, with a test: <a href=\"flow-guide.html#now\">How flows work</a>."},
   {s:"Capture it", d:"Screenshot or photograph every step into <code>D1</code>, numbered to match A2. No app or website? Capture whatever people use now: the message thread, the paper form, the diary. Chats need the owner’s permission, with everyone else’s name and number blurred."},
   {s:"Strip back your worst ✗", d:"Which ✗ costs people the most? Wireframe that screen just as it is, on paper or in the <a href=\"screen-maker.html\">Screen maker</a>: boxes, labels, real words. Leave the fixing for later. The last slides of <a href=\"wireframes.html\">Thinking in wireframes</a> show what you’re aiming for."},
   {s:"Number what goes wrong", d:"Press <b>Annotate</b> in the Screen maker, or number your paper wireframe, and say what goes wrong at each number. Put it beside the screenshot in <code>D1</code>."},
   {s:"Fix it", d:"Duplicate your wireframe, clear the numbers, and change it until the ✗ has gone. That’s your first screen for <code>B5</code>. Show a partner the before and the fix: can they say which number it solved?"},
  ],
  between:"Finish your fixed screen if you ran out of time, and finish <code>D1</code> while you can still reach the before.",
  mistake:"Fixing the screen while you strip it back. Draw what’s there first.",
  stuck:[
   ["There is no website for my idea", "Then the before is how people manage now, so strip back the thread, form or diary they use: <a href=\"toolkit.html#no-service\">When there’s no service yet</a>. The bakery case is exactly that."],
   ["There’s nothing to capture at all", "Ask someone how they manage today, and recreate what they use with made-up names, saying so in the caption."],
   ["My worst ✗ is a phone call", "It stays on your flow as a step. For the wireframe, pick the worst ✗ that has something to draw."],
   ["Does the stripped-back wireframe go in B5?", "No. It shows the before, so it goes in <code>D1</code> beside its screenshot. The fixed copy goes in <code>B5</code>."],
   ["Can I screenshot a real service?", "Yes, for your appendix, credited. Blur anyone’s personal details."],
   ["What counts as a step?", "Anything the person has to do or wait for: a page, a tap, a call, a reply. <a href=\"flow-guide.html#step\">How flows work</a> has more."],
   ["Should I draw on paper or use the Screen maker?", "Either: both count for B5. Paper is quicker for trying ideas; the Screen maker is tidier once you know what you want."],
   ["My project is a website for big screens", "Use the Desktop setting in the Screen maker, or draw it wide on paper."],
  ]
 }
},
{
 n:6, title:"Contemporary tools, and working with AI",
 makes:["Style tile","Mood board","AI log → Part A §7"],
 shown:[
  {core:true, s:"Tools and AI: what they make, and what stays yours", u:"lecture.html", take:"A generator makes something competent in a minute. It does not decide anything, and the deciding is what is marked."},
 ],
 three:[
  {t:"Mood board and style tile", d:"B2 and B3, built only from numbers you already declared."},
  {t:"Your AI log open", d:"A7 started and C8 drafted — one line per use, from today on."},
  {t:"The style tile finished", d:"Everything you build in week 8 comes out of it.", open:true},
 ],
 workshop:{
  slides:true,
  aim:"A style tile that obeys your own numbers, and your AI log opened.",
  out:{"sec": ["A7", "B2", "B3", "C8"]},
  bring:"Whatever AI tools you use",
  run:[
   {s:"Mood board", d:"In <code>B2</code>: as many images as you need on one page, at least five or six, so it feels the way your design should feel. Generated images or your own photos, each with its source and a date, like November 2026. Buttons, stickies, colours: anything that helps the feel. You can’t go wrong."},
   {s:"Style tile", d:"Build it in the <a href=\"gallery.html#tile\">Gallery</a>: pick a typeface and colours, then change anything on the tile until you like it, and copy it into <code>B3</code>."},
   {s:"Open the AI log", d:"Start <code>A7</code> today: one bullet for every time you use AI. Which tool, for what, and what did it give you? Not using AI? One line, <i>No AI used</i>, and say why in C8. What is allowed, and what to do if you would rather not: <a href=\"toolkit.html#ai\">Using AI</a>."},
   {s:"Next week: an optional check-in", d:"In week 7 you can share your deck with Mike and fill in a short form, and he leaves feedback right in your deck. It is optional. If you want it, make sure your deck is in your shared folder."},
   {s:"Write C8", d:"About 70–90 words. Used AI? Was it any good, whose work is it, what did you change? Chose not to? Why, and what you did instead."},
  ],
  between:"Finish your style tile: week 8 builds from it.",
  mistake:"Leaving the log until January.",
  stuck:[
   ["What goes on a style tile?", "Type scale, colours with roles, spacing, three components. One page."],
   ["The AI made something better than mine", "Good. Log it, then make it obey your numbers."],
   ["Does asking for feedback change my mark?", "No. It is optional, and nothing about it is marked."],
  ]
 }
},
{
 n:7, title:"Your version, and designing for everyone",
 makes:["Your screens → A2","Your flow, after → B4","Designing for everyone → A6","A cross-cultural point → C7"],
 shown:[
  {s:"Mike works on his own deck, live", slides:"Mike’s deck", u:MIKE_DECK, ul:"Mike’s deck (SharePoint)", take:"The same deck you are making, built in front of you. Open it any time to see where his is up to."},
 ],
 three:[
  {t:"The journey, both ways", d:"A2: the goal, the steps people take now, and the screens of your version, counted."},
  {t:"Your flow, after", d:"Your version drawn next to week 5’s map in B4."},
  {t:"Designing for everyone", d:"A6: three people in hard situations, and what your design does for each, on which screen. C7: one cross-cultural point, and the decision that answers it.", open:true},
 ],
 workshop:{
  form:'w7',
  slides:true,
  aim:"The screens of your version, a flow somebody else can follow, and three decisions that make it work for people in hard situations.",
  out:{"sec": ["A2", "B4", "A6", "C7"]},
  bring:"Your flow from week 5, saved as text if you can",
  run:[
   {s:"Your screens", d:"Open <code>A2</code>: the goal and the before are there. Now list the screens of your version, each with a job in under ten words, starting with a verb. Two screens with the same job are one screen."},
   {s:"Your flow, after", d:"In the <a href=\"flow.html\">Flow maker</a> press <b>Start from my “now”</b>, change it into your version, and copy <b>Both</b> into <code>B4</code> and the <b>What happened</b> table into <code>D2</code>. Rather draw it yourself? <a href=\"https://app.diagrams.net/\" target=\"_blank\" rel=\"noopener\">draw.io</a> or paper both count. <a href=\"flow-guide.html#after\">How flows work</a>, Part 2, has the detail."},
   {s:"Swap flows", d:"Can your partner get from the start to the goal without asking you? If not, an arrow is missing. This is practice, not user testing: don’t quote it as evidence."},
   {s:"Designing for everyone", d:"Open <a href=\"inclusive.html\">Design for everyone</a>. Pick three people whose situation fits your service. For each, find the screen where it would be hard, and make one decision there."},
   {s:"Fill in A6", d:"Copy each card’s lines into <code>A6</code> and change the words to fit your service: who, what makes it hard, and what your design does, on which screen."},
   {s:"Write C7", d:"On the same page, <a href=\"inclusive.html#c7\">Different cultures, different habits</a>: pick the one that is real for your service (names, dates, addresses, colour, icons, translation, money or titles), make the decision on your screens, then copy the paragraph into <code>C7</code> and change the words in brackets."},
   {s:"Optional: ask for feedback", d:"Want feedback on your deck? Share it with Mike and fill in [[form7]]. He leaves feedback right in your deck."},
  ],
  between:"Finish <code>A6</code> and <code>C7</code> if you ran out of time. Bring your concept sketches from week 2: next week the one you circled becomes your first wireframe.",
  mistake:"Designing for “everyone” in general. Pick real people in real situations, and one decision each.",
  stuck:[
   ["What counts as a hard situation?", "Anything that makes the screen harder, for good, for a while or for a minute: bright sun, one hand free, a second language, worry, a slow connection. <a href=\"inclusive.html\">Design for everyone</a> has nine."],
   ["Do I need to test it with real people?", "No. You show the decision on your screen and say who it helps. Testing with people outside class needs ethics approval this assessment does not have."],
   ["Isn’t this just contrast again?", "Contrast is one decision. Most of the others are about words, size, order, and what happens when something goes wrong."],
   ["I only have four screens", "Add the states: what each screen looks like empty, loading, and when something fails. Week 8 starts there."],
  ]
 }
},
{
 n:8, title:"Wireframe to screen",
 makes:["A wireframe for every screen → B5","Your first finished screens → B6"],
 shown:[
  {s:"Mike works on his own deck, live", slides:"Mike’s deck", u:MIKE_DECK, ul:"Mike’s deck (SharePoint)", take:"The same deck you are making, built in front of you. Open it any time to see where his is up to."},
  {core:true, s:"Where this is going: a prototype that is one PDF", u:ELTERN_PDF, ul:"Prototyp Elternfreund (PDF, on Moodle)", take:"A whole app, 91 screens, linked page to page inside one PDF. Mid fidelity, and it clicks through like an app. Any set of screens becomes a prototype once it is linked, even sketches: in week 10, a blank box over each button, linked to the slide it leads to, makes yours one (B8)."},
  {s:"A wireframe kit, if you work in PowerPoint", u:"Wireframe-kit.pptx", ul:"Wireframe kit (PowerPoint)", take:"Every Screen maker piece as PowerPoint shapes, phone and desktop, with blank screens to start from. Copy a piece, paste it on your slide, change the words."},
 ],
 three:[
  {t:"A wireframe for every screen", d:"B5: every screen in A2, drawn once, states included. Your circled concept sketch can be the first."},
  {t:"Your first finished screens", d:"The first screens of B6: wording and content as real as you can make them, at the fidelity you choose."},
  {t:"Keep going", d:"Carry on finishing screens before week 9, which is set aside for the rest.", open:true},
 ],
 workshop:{
  slides:true,
  aim:"Every screen of your journey as a wireframe, states included, and your first screens finished for real.",
  out:{"sec": ["B5", "B6"]},
  bring:"Your list of screens from A2 · paper and markers, or a laptop",
  run:[
   {s:"The states check", d:"For each screen on your list: what does it look like empty, loading, and when something fails? This usually adds one or two screens."},
   {s:"Finish the wireframes", d:"Any screen without a wireframe yet, do it now, in whatever you are quickest in: paper, Canva, Figma, PowerPoint (there is a <a href=\"Wireframe-kit.pptx\" download>wireframe kit</a> to copy from), the <a href=\"screen-maker.html\">Screen maker</a> or <a href=\"https://app.diagrams.net/\" target=\"_blank\" rel=\"noopener\">draw.io</a>. Real words, at whatever level of detail you like: boxes and labels are enough. Start from the concept sketch you circled in <code>B1</code>."},
   {s:"The blind test", d:"Cover your labels and hand the set to a partner. Any screen whose job they can’t name, redraw. Practice, not user testing."},
   {s:"Into the deck", d:"Photograph paper wireframes; from an app, copy or export each screen as a picture (in the Screen maker, <b>Copy as a picture</b>) and paste it in: <code>B5</code> complete."},
   {s:"Your first finished screens", d:"Take your most important wireframes further: wording and content as real as you can make them, at the fidelity you choose (going polished? use your grid, type and colours from A3–A5). One slide each in <code>B6</code>."},
  ],
  between:"Finish as many screens as you can for <code>B6</code>. Week 9 is set aside for the rest.",
  mistake:"Leaving screens out. Every screen in A2 needs a wireframe; how detailed it is, is up to you.",
  stuck:[
   ["Isn’t a wireframe just a concept sketch?", "The same kind of drawing, with a different job. Concept sketches (B1): one screen, eight ways, to find the idea. Wireframes (B5): every screen, once, the way you chose. The sketch you circled can be that screen’s wireframe, redrawn with real words."],
   ["How detailed is a wireframe?", "As detailed as you like: plain boxes and labels, or colour and your fonts. What counts is every screen, with real words."],
   ["What does “finished” mean?", "Wording and content as real as you can make them: real words, names and numbers, no filler text, one screen per slide. Fidelity is your choice. Add links and they become your prototype. It doesn’t need to be perfect."],
   ["My grid doesn’t fit", "Then fix the grid and update <code>A3</code>. That is allowed, and honest."],
   ["How do my wireframes become a prototype?", "Any set of screens becomes one once it is linked, at any fidelity, even sketches. In week 10, draw a blank box over each button, link it to the slide that button leads to, and the deck clicks through: that is <code>B8</code>. A whole app made this way: <a href=\"examples.html#pdf-prototype\">a prototype that is one PDF</a>."],
   ["Which tool should I use?", "Any you like: paper, Canva, Figma, PowerPoint, Google Slides, the Screen maker or draw.io. The tool is not marked; the set is: every screen, once, with real words. Pick the one you are quickest in, because you need a whole set. In PowerPoint, start from the <a href=\"Wireframe-kit.pptx\" download>wireframe kit</a>."],
   ["Does the Screen maker use my grid?", "It uses its own rows and columns, and that is fine for B5. Your A3 numbers come back when you finish the screens in B6."],
  ]
 }
},
{
 n:9, title:"Finished screens",
 makes:["Every screen finished → B6","C5 and C6 drafted","Other sizes, if you need them → B7"],
 shown:[
  {s:"Mike works on his own deck, live", slides:"Mike’s deck", u:MIKE_DECK, ul:"Mike’s deck (SharePoint)", take:"The same deck you are making, built in front of you. Open it any time to see where his is up to."},
 ],
 three:[
  {t:"Every screen finished", d:"B6: every screen of your journey, one per slide."},
  {t:"Two short texts", d:"C5: the A6 decision that helps the most people, on its finished screen. C6: one ethics or sustainability decision. About 70–90 words each."},
  {t:"Other sizes, only if you need them", d:"B7 is optional. A better flow is worth more than more screens.", open:true},
 ],
 workshop:{
  form:'w9',
  slides:true,
  aim:"Every screen of your journey finished, and two short texts: why your best A6 decision matters (C5), and one ethics or sustainability decision (C6).",
  out:{"sec": ["B6", "C5", "C6", "B7"]},
  bring:"Your wireframes and the screens you have finished so far",
  run:[
   {s:"Screens out", d:"Every finished screen in front of you, with the wireframes for the rest."},
   {s:"Finish the rest", d:"One screen per slide in <code>B6</code>. As each one is done, check your three decisions from <code>A6</code> are really on it."},
   {s:"Write C5", d:"About 70–90 words. Pick the decision from <code>A6</code> that helps the most people, now on a finished screen. Say who it helps and why, and name the screen. Every card on <a href=\"inclusive.html\">Design for everyone</a> has a C5 paragraph to copy and edit. A6 says what you decided; C5 says why it matters."},
   {s:"Write C6", d:"About 70–90 words on one dimension, ethics or sustainability, naming one decision on your screens: something you chose not to ask for, a trick you refused, a heavy picture you left out."},
   {s:"Other sizes, only if you need them", d:"Only if your journey is used on more than one size of screen (<code>B7</code>). At the smaller size, decide what to remove, not what to shrink."},
   {s:"Optional: a second round of feedback", d:"Want Mike to look again? Fill in [[form9]] this week, and check your deck is still shared with him."},
  ],
  between:"Finish any screen still missing. Week 10 links them into your prototype.",
  mistake:"Shrinking a screen for a smaller size instead of deciding what to remove.",
  stuck:[
   ["I haven’t finished every screen", "Finish the screens on your main journey first. Your prototype can link whatever you have, at any fidelity, as long as it clicks through."],
   ["Isn’t C5 the same as A6?", "No. A6 lists three decisions, one line each. C5 picks the one that helps the most people and argues for it, pointing at the finished screen. A6 is what; C5 is why."],
   ["What goes in C6?", "One decision and who it affects: data you chose not to ask for, a trick you refused, a heavy picture you left out."],
   ["Everything fits, I just made it smaller", "What would you remove? If nothing, the big one is too full."],
  ]
 }
},
{
 n:10, title:"Link it, and check it",
 makes:["Prototype: your B6 screens, linked","Click-through, mapped → D2, D3"],
 shown:[
  {s:"Mike works on his own deck, live", slides:"Mike’s deck", u:MIKE_DECK, ul:"Mike’s deck (SharePoint)", take:"The same deck you are making, built in front of you. Open it any time to see where his is up to."},
 ],
 three:[
  {t:"A prototype that works", d:"Link every button on your B6 screens to the slide it leads to, and check it in the PDF. B8 only if your prototype is outside your deck, in Figma for example."},
  {t:"Before and after", d:"D2, every step with a reason, and D3, your two most changed screens side by side."},
  {t:"One read-through of Part C", d:"Before week 11: C1–C5 quote Part A, C6–C8 name a decision, about 70–90 words each.", open:true},
 ],
 workshop:{
  slides:true,
  aim:"A prototype that clicks through in the PDF, the before and after shown side by side, and Part C read through once.",
  out:{"sec": ["B6", "D2", "D3"]},
  maybe:["B8", "C9", "D4"],
  run:[
   {s:"Link your screens: your prototype", d:"The links go on your <code>B6</code> slides, and that is your prototype. (<code>B8</code> is only for a prototype outside your deck, in Figma for example: the link goes there.) In PowerPoint: <b>1</b> one screen per slide. <b>2</b> Insert › Shapes › Rectangle, drawn over a button. <b>3</b> Shape Format › Shape Fill › <b>No Fill</b>, and Shape Outline › <b>No Outline</b>. <b>4</b> With the rectangle selected, Insert › Link › <b>Place in This Document</b> (on a Mac, <b>This Document</b>), and pick the slide that button leads to. <b>5</b> Every button: Continue, Back, and a way out such as the logo going home. Copy the Back rectangle onto every slide and change where it goes. <b>6</b> Transitions › untick <b>On Mouse Click</b> on every slide, so only the buttons move you on. Google Slides: the same, with Insert › Link › <b>Slides in this presentation</b>. A whole app made this way: <a href=\"examples.html#pdf-prototype\">a prototype that is one PDF</a>."},
   {s:"Export a test PDF, and click it", d:"Export the deck as a PDF, open it in a browser, and click every link. A link that works in the editor can vanish in the export, and the PDF is what is marked."},
   {s:"Before and after", d:"<code>D2</code> is a slide you write: every step of the old journey, what happened to it (kept, merged, moved or removed), and why. It is your click-through, mapped: the journey your linked <code>B6</code> screens walk through, step by step. Check every step in <code>D2</code> has a reason, then fill <code>D3</code>: your two most changed screens, before beside after."},
   {s:"Read two sections aloud", d:"Read two of your C sections to a partner: does each one describe, or defend? Fix the one that describes by naming what you rejected, and why."},
   {s:"Start the last two, if you can", d:"<code>C9</code>: list every source you cited, in Cite Them Right Harvard. Your Gallery choices and mood board already have theirs. <code>D4</code>: your AI statement, from your log in <code>A7</code>; no AI used is one line. Week 11 has no class, so start them here."},
  ],
  between:"Read all of Part C once more: C1–C5 each quote something from Part A, C6–C8 each name a decision on your screens, about 70–90 words each. Had feedback? Go through it point by point.",
  mistake:"Describing what you made instead of saying why. Name what you rejected, and the reason.",
  stuck:[
   ["I don’t know what to cite", "Open your Part A and read your own numbers. The evidence is already there."],
   ["My answer won’t fit", "Cut the description. Keep the decision and the reason."],
  ]
 }
},
{
 n:11, title:"Drop-in session", dead:true,
 makes:["References → Part C §9","Submit"],
 shown:[
 ],
 three:[
 ],
 workshop:{
  /* online or in the room: DROPIN in sd-common.js decides (example sheets load this file without it) */
  aim: ({ online: "No class this week. Mike is on Teams from " + (typeof DROPIN === 'object' ? DROPIN.from : '') + " to help anyone who joins: polish, check and submit. Message him on Teams and he clocks you in.",
          both: "No class, only the workshop. Mike is on campus to help: polish, check and submit. Working from home? Drop in on Teams at " + (typeof DROPIN === 'object' ? DROPIN.from : '') + " and he clocks you in." }
        )[typeof DROPIN === 'object' ? DROPIN.where : 'room'] || "No class this week. Mike is in the room to help anyone who comes: polish, check and submit.",
  when: ({ online: "No class · drop-in on Teams from " + (typeof DROPIN === 'object' ? DROPIN.from : '') + ", and Mike will help",
           both: "No class, only the workshop · on campus, or on Teams at " + (typeof DROPIN === 'object' ? DROPIN.from : '') }
        )[typeof DROPIN === 'object' ? DROPIN.where : 'room'] || "No class · drop in at the usual time, and Mike will help",
  out:{"sec": ["C9", "D4"]},
  bring:"Your PDF",
  run:[
   {s:"C9, the reference list", d:"List everything you cited in <code>C9</code>. It is the easiest section in Part C, and the one most often missing."},
   {s:"D4, your AI statement", d:"Say whether you used AI. If you did: which tools, for what, where in the deck, and why. If you did, point to your log in A7. If not, one line: No AI used. <a href=\"toolkit.html#ai\">Using AI in this module</a>."},
   {s:"Assemble the PDF", d:"Export, open the PDF, and click every link one last time. Then <a href=\"assessment.html#handin\">hand it in</a>."},
   {s:"Drop in, if you need to", d:"No teaching: export problems, Moodle, last read-throughs. Where and when, and the last day for feedback, are in the card at the top of this page. If your work is done, submit and go."},
  ],
  between:"Submit, if you have not.",
  mistake:"Leaving the export to the last hour. It is always bigger than you think.",
  stuck:[
   ["My PDF is 400MB", "Export at 150dpi."],
   ["Moodle rejected it", "Size limit. Same fix."],
  ]
 }
}
];
