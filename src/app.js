
"use strict";
var QUESTIONS = [
 {id:"q1",cat:"Product Sense",diff:"Medium",mins:25,q:"Design a product that helps remote teams run better weekly meetings.",hint:["Clarify goal, users and constraints before solutions.","Segment users (organiser, contributor, exec) and pick one painful job.","List pain points, prioritise by frequency × severity.","Propose 2–3 solutions, pick one MVP, define success metrics and risks."]},
 {id:"q2",cat:"Product Sense",diff:"Hard",mins:30,q:"How would you improve a food-delivery app for users in small towns?",hint:["Define the small-town context: supply, logistics, price sensitivity, language.","Map the funnel: discovery → order → delivery → repeat.","Prioritise one segment and one bottleneck with data you would check.","Ship an MVP, guardrail metrics, and a rollout plan."]},
 {id:"q3",cat:"Execution",diff:"Medium",mins:20,q:"Daily active users dropped 15% week over week. How do you investigate?",hint:["Confirm the drop is real (tracking, releases, seasonality, outages).","Segment by platform, geography, cohort, version and acquisition channel.","Form hypotheses, rank by impact × likelihood, test fastest first.","Communicate findings, fix, and add monitoring/alerts."]},
 {id:"q4",cat:"Execution",diff:"Hard",mins:25,q:"Your engineering team can ship only one of three features this quarter. How do you decide?",hint:["State the product goal and the metric each feature moves.","Estimate impact, confidence, effort and risk for each.","Surface dependencies, tech debt and opportunity cost.","Recommend one, name what you are explicitly not doing, and set a review point."]},
 {id:"q5",cat:"Strategy",diff:"Hard",mins:30,q:"Should a music-streaming company launch a podcast business?",hint:["Market size, growth and who captures value today.","Fit with current users, catalogue, ads and subscription economics.","Build vs buy vs partner; differentiation and moat.","Risks, cannibalisation, and a staged entry with kill criteria."]},
 {id:"q6",cat:"Strategy",diff:"Medium",mins:25,q:"A competitor just launched your roadmap's headline feature for free. What do you do?",hint:["Verify what shipped and for whom; avoid knee-jerk copying.","Assess impact on your segment, pricing and differentiation.","Options: accelerate, differentiate, partner, reposition, or ignore — with trade-offs.","Decide, align stakeholders, and set signals that would change your mind."]},
 {id:"q7",cat:"Estimation",diff:"Medium",mins:15,q:"Estimate the number of chai cups sold in India per day.",hint:["Top-down: population → tea drinkers → cups per day, split home vs outside.","Sanity-check bottom-up with stalls × cups per stall.","State assumptions clearly and give a range, not false precision.","Close with what data would tighten the estimate."]},
 {id:"q8",cat:"Estimation",diff:"Easy",mins:10,q:"How many petrol pumps are there in your city?",hint:["Population → vehicles → fuel stops per week → throughput per pump.","Cross-check with area and road density.","Show sensitivity: which assumption moves the answer most."]},
 {id:"q9",cat:"AI Product",diff:"Hard",mins:30,q:"Design an AI copilot for customer-support agents. How do you measure if it works?",hint:["Define the job: draft replies, summarise, retrieve policy — pick one first.","Data, grounding/retrieval, human-in-the-loop and failure modes.","Eval plan: offline quality, online A/B, latency and cost per resolution.","Guardrails: hallucination, privacy, escalation, and rollback criteria."]},
 {id:"q10",cat:"AI Product",diff:"Medium",mins:20,q:"Your AI feature is accurate 90% of the time but users don't trust it. What do you do?",hint:["Diagnose: which errors, how visible, how costly, for which users.","UX trust levers: confidence display, citations, undo, human review.","Improve the worst failure class first; measure trust via adoption and override rate.","Decide acceptable error thresholds per use case, not one global number."]},
 {id:"q11",cat:"Behavioural",diff:"Easy",mins:10,q:"Tell me about a time you disagreed with an engineer or designer. What happened?",hint:["Use STAR: Situation, Task, Action, Result — keep it under 3 minutes.","Show curiosity about their view before defending yours.","Name the decision principle you used (data, user evidence, reversible test).","End with the outcome and what you changed afterwards."]},
 {id:"q12",cat:"Behavioural",diff:"Medium",mins:15,q:"Tell me about a product decision you got wrong. What did you learn?",hint:["Pick a real miss with measurable impact; own your part plainly.","Explain the signal you missed and why.","Describe the process change you made, with a later example.","Avoid blaming others or picking a disguised success."]}
];
var FRAMEWORKS = [
 {name:"Product Sense (CIRCLES-style)",desc:"For design/improve-a-product questions.",steps:["Comprehend the goal & constraints","Identify users, pick one segment","Report needs & pain points","Cut by prioritising one pain","List solutions, choose an MVP","Evaluate with metrics & trade-offs","Summarise with a recommendation"]},
 {name:"Root-Cause / Metrics Drop",desc:"For “metric X fell — why?” questions.",steps:["Verify data & tracking first","Segment: who, where, when, version","Internal vs external causes","Hypothesise, rank, test fast","Fix, monitor, prevent recurrence"]},
 {name:"Prioritisation (Impact × Effort)",desc:"For roadmap trade-off questions.",steps:["Anchor on goal & north-star metric","Score impact, confidence, effort","Name dependencies & opportunity cost","Decide, state what you won't do","Set a review/kill checkpoint"]},
 {name:"Estimation (Top-down + Check)",desc:"For market-size Fermi questions.",steps:["Structure before numbers","State every assumption aloud","Compute in round numbers","Bottom-up sanity check","Give a range + sensitivity"]},
 {name:"AI Product & Evals",desc:"For AI feature design questions.",steps:["One job, one user, one workflow","Data, retrieval, human-in-the-loop","Offline evals + online A/B","Cost, latency, failure modes","Guardrails & rollback criteria"]},
 {name:"Behavioural (STAR)",desc:"For leadership & conflict stories.",steps:["Situation in 2 sentences","Your task & stakes","Actions YOU took","Result with numbers","Reflection: what changed"]}
];
var CATS = ["All","Product Sense","Execution","Strategy","Estimation","AI Product","Behavioural"];
function clampNumber(value,min,max){
  if(min===undefined)min=0; if(max===undefined)max=1000000;
  var n=Number(value); if(!Number.isFinite(n))return min;
  return Math.min(max,Math.max(min,n));
}
// Self-scores clamped through 0..1,000,000, then to the 1..5 scale.
// Stored scores for unknown questions, or non-numeric values, are dropped.
function sanitizeScores(input){
  var out={};
  if(!input||typeof input!=="object"||Array.isArray(input))return out;
  QUESTIONS.forEach(function(q){
    var v=input[q.id];
    if(v===null||v===undefined||v===""||!Number.isFinite(Number(v)))return;
    var s=Math.min(5,Math.floor(clampNumber(v)));
    if(s>=1)out[q.id]=s;
  });
  return out;
}
// Timer seconds clamped through 0..1,000,000, then to a 2-hour ceiling.
function sanitizeTimerSeconds(value){
  return Math.min(7200,Math.floor(clampNumber(value)));
}
function capText(v,max){return typeof v==="string"?v.slice(0,max):"";}
if(typeof module!=="undefined"&&module.exports){module.exports={QUESTIONS:QUESTIONS,clampNumber:clampNumber,sanitizeScores:sanitizeScores,sanitizeTimerSeconds:sanitizeTimerSeconds};}
if(typeof document!=="undefined"){
var state = {cat:"All", scores:{}};
try { state.scores = sanitizeScores(JSON.parse(localStorage.getItem("pmips-scores") || "{}")); } catch(e){ state.scores = {}; }

/* Theme: theme.js set data-theme before paint. */
function applyTheme(t){ document.documentElement.setAttribute("data-theme",t);
  document.documentElement.style.colorScheme=t;
  var b=document.getElementById("themeBtn");
  b.textContent = t==="dark" ? "Light theme" : "Dark theme";
  b.setAttribute("aria-pressed", t==="dark" ? "true" : "false");
  b.setAttribute("aria-label", t==="dark" ? "Switch to light theme" : "Switch to dark theme");
  try{ localStorage.setItem("pm-interview-prep-studio:theme",t); }catch(e){} }
applyTheme(document.documentElement.getAttribute("data-theme")==="light" ? "light" : "dark");
document.getElementById("themeBtn").addEventListener("click",function(){
  applyTheme(document.documentElement.getAttribute("data-theme")==="dark" ? "light" : "dark");
});

function toast(msg){ var t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show");
  setTimeout(function(){ t.classList.remove("show"); },2600); }
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }

/* Category chips */
var catBar = document.getElementById("catBar");
CATS.forEach(function(c){
  var b=document.createElement("button"); b.type="button"; b.className="chip"+(c==="All"?" active":""); b.textContent=c;
  b.addEventListener("click",function(){ state.cat=c;
    catBar.querySelectorAll(".chip").forEach(function(x){x.classList.remove("active");});
    b.classList.add("active"); render(); });
  catBar.appendChild(b);
});

function saveScores(){ try{ localStorage.setItem("pmips-scores",JSON.stringify(state.scores)); }catch(e){} }
function updateProgress(){
  var done = QUESTIONS.filter(function(q){ return state.scores[q.id]; }).length;
  document.getElementById("progressLabel").textContent = done+" / "+QUESTIONS.length+" scored";
  document.getElementById("progressBar").style.width = (done/QUESTIONS.length*100)+"%";
  document.getElementById("statDone").textContent = done;
  document.getElementById("statFree").textContent = QUESTIONS.length;
}

function render(){
  var term = capText(document.getElementById("searchBox").value,200).trim().toLowerCase();
  var diff = document.getElementById("diffFilter").value;
  var grid = document.getElementById("questionGrid"); grid.innerHTML="";
  var list = QUESTIONS.filter(function(q){
    return (state.cat==="All"||q.cat===state.cat) && (diff==="all"||q.diff===diff) &&
      (!term || q.q.toLowerCase().indexOf(term)>-1 || q.cat.toLowerCase().indexOf(term)>-1);
  });
  document.getElementById("emptyMsg").hidden = list.length > 0;
  list.forEach(function(q){
    var card=document.createElement("article"); card.className="card q-card"; card.id="card-"+q.id;
    var scoreBtns="";
    for(var i=1;i<=5;i++){ scoreBtns += '<button type="button" class="score-btn'+(state.scores[q.id]===i?" sel":"")+'" data-q="'+q.id+'" data-score="'+i+'" aria-label="Score '+i+' of 5">'+i+'</button>'; }
    card.innerHTML =
      '<div class="q-meta"><span class="pill cat">'+esc(q.cat)+'</span><span class="pill">'+esc(q.diff)+'</span><span class="pill">⏱ '+q.mins+' min</span>'+
      (state.scores[q.id] ? '<span class="done-tag">✓ scored '+state.scores[q.id]+'/5</span>' : '')+'</div>'+
      '<h3>'+esc(q.q)+'</h3>'+
      '<div class="hint" id="hint-'+q.id+'"><strong>Framework hint</strong><ol>'+
        q.hint.map(function(h){return "<li>"+esc(h)+"</li>";}).join("")+'</ol></div>'+
      '<div class="q-actions"><button type="button" class="btn" data-hint="'+q.id+'">Reveal framework</button>'+
      '<button type="button" class="btn" data-timer="'+q.mins+'">Set '+q.mins+'-min timer</button></div>'+
      '<div class="score-row"><span>Self-score:</span>'+scoreBtns+'</div>';
    grid.appendChild(card);
  });
  grid.querySelectorAll("[data-hint]").forEach(function(b){
    b.addEventListener("click",function(){
      var h=document.getElementById("hint-"+b.getAttribute("data-hint"));
      var open=h.classList.toggle("open"); b.textContent=open?"Hide framework":"Reveal framework";
    });
  });
  grid.querySelectorAll("[data-timer]").forEach(function(b){
    b.addEventListener("click",function(){ setTimer(parseInt(b.getAttribute("data-timer"),10)*60); toast("Timer set — press Start when ready."); window.scrollTo({top:document.getElementById("practice").offsetTop-70,behavior:"smooth"}); });
  });
  grid.querySelectorAll(".score-btn").forEach(function(b){
    b.addEventListener("click",function(){
      state.scores[b.getAttribute("data-q")] = Math.min(5,Math.max(1,Math.floor(clampNumber(parseInt(b.getAttribute("data-score"),10)))));
      saveScores(); updateProgress(); render();
    });
  });
  updateProgress();
}
document.getElementById("searchBox").addEventListener("input",render);
document.getElementById("diffFilter").addEventListener("change",render);
document.getElementById("randomBtn").addEventListener("click",function(){
  var q = QUESTIONS[Math.floor(Math.random()*QUESTIONS.length)];
  state.cat="All"; document.getElementById("searchBox").value=""; document.getElementById("diffFilter").value="all";
  catBar.querySelectorAll(".chip").forEach(function(x){ x.classList.toggle("active", x.textContent==="All"); });
  render();
  var el=document.getElementById("card-"+q.id);
  if(el){ el.scrollIntoView({behavior:"smooth",block:"center"}); el.style.borderColor="var(--accent2)"; }
  toast("Random pick: "+q.cat+" · "+q.diff);
});
document.getElementById("resetProgress").addEventListener("click",function(){
  state.scores={}; saveScores(); render(); toast("Your scores on this device were cleared.");
});

/* Frameworks */
var fw=document.getElementById("fwGrid");
FRAMEWORKS.forEach(function(f){
  var d=document.createElement("div"); d.className="card fw-card";
  d.innerHTML="<h3>"+esc(f.name)+"</h3><p>"+esc(f.desc)+"</p><ol>"+
    f.steps.map(function(s){return "<li>"+esc(s)+"</li>";}).join("")+"</ol>";
  fw.appendChild(d);
});

/* Timer */
var remaining=25*60, ticking=null;
function fmt(s){ var m=Math.floor(s/60), r=s%60; return (m<10?"0":"")+m+":"+(r<10?"0":"")+r; }
function paintTimer(){ document.getElementById("timerDisplay").textContent=fmt(remaining); }
function setTimer(sec){ remaining=sanitizeTimerSeconds(sec); clearInterval(ticking); ticking=null; paintTimer(); }
document.getElementById("timerStart").addEventListener("click",function(){
  if(ticking) return;
  ticking=setInterval(function(){ if(remaining>0){ remaining--; paintTimer(); }
    if(remaining<=0){ clearInterval(ticking); ticking=null; toast("Time up — reveal the framework and score yourself."); } },1000);
});
document.getElementById("timerPause").addEventListener("click",function(){ clearInterval(ticking); ticking=null; });
document.getElementById("timerReset").addEventListener("click",function(){ setTimer(25*60); });
document.querySelectorAll("[data-mins]").forEach(function(b){
  b.addEventListener("click",function(){ setTimer(parseInt(b.getAttribute("data-mins"),10)*60); });
});
paintTimer(); render();

/* Enquiry note */
var currentNote="";
document.getElementById("genBtn").addEventListener("click",function(){
  var name=capText(document.getElementById("fName").value,100).trim();
  var email=capText(document.getElementById("fEmail").value,254).trim();
  var err=document.getElementById("formError");
  if(!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){
    err.textContent="Please add your name and a valid delivery email first."; err.style.display="block"; return;
  }
  err.style.display="none";
  var ref="PM999-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
  var extra=capText(document.getElementById("fNote").value,2000).trim();
  currentNote="PM Interview Prep Studio — Full pack + mock enquiry\n"+
    "Reference: "+ref+"\nName: "+name+"\nDelivery email: "+email+"\n"+
    "Target level: "+document.getElementById("fLevel").value+"\n"+
    "Mock focus: "+document.getElementById("fFocus").value+"\n"+
    (extra ? "Notes: "+extra+"\n" : "")+
    "Package: ₹999 full pack + one mock session — enquiry only, payments paused; do not pay yet. Enquire: ronee@productbyronee.me / LinkedIn / productbyronee.me\n"+
    "I understand activation/delivery happens after enquiry confirmation (payments paused; do not pay yet) and there is no job guarantee.";
  document.getElementById("noteBox").textContent=currentNote;
  toast("Enquiry note generated: "+ref);
});
document.getElementById("copyBtn").addEventListener("click",function(){
  if(!currentNote){ toast("Generate your enquiry note first."); return; }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(currentNote).then(function(){ toast("Note copied — paste it into your enquiry email about ₹999. Do not pay yet."); },
      function(){ toast("Copy failed — select the note text manually."); });
  } else { toast("Select the note text and copy it manually."); }
});

document.querySelectorAll("[data-cat-jump]").forEach(function(b){
  b.addEventListener("click",function(){
    state.cat=b.getAttribute("data-cat-jump");
    catBar.querySelectorAll(".chip").forEach(function(x){ x.classList.toggle("active", x.textContent===state.cat); });
    render();
    document.getElementById("practice").scrollIntoView({behavior:"smooth"});
  });
});

}
