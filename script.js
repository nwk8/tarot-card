
const major = [
["The Fool","🦋","New beginnings, freedom and taking a leap of faith.","Hesitation, recklessness and fear of the unknown."],
["The Magician","🪄","Manifestation, personal power and taking action.","Manipulation, scattered energy and untapped potential."],
["The High Priestess","🌙","Intuition, secrets and inner wisdom.","Ignoring intuition or hidden information."],
["The Empress","🌿","Abundance, nurturing, creativity and growth.","Neglecting yourself or overgiving."],
["The Emperor","👑","Structure, stability and leadership.","Control, rigidity and power struggles."],
["The Hierophant","🗝️","Tradition, spiritual guidance and shared values.","Questioning traditions or resisting expectations."],
["The Lovers","💞","Connection, alignment and meaningful choices.","Disharmony, imbalance and conflicting priorities."],
["The Chariot","🏁","Determination, movement and victory.","Lack of direction or feeling stuck."],
["Strength","🦁","Courage, patience and emotional resilience.","Self-doubt and insecurity."],
["The Hermit","🕯️","Reflection, solitude and inner searching.","Isolation or avoiding necessary conversations."],
["Wheel of Fortune","☸️","Change, destiny and turning points.","Delays or resistance to change."],
["Justice","⚖️","Truth, accountability and fairness.","Unfairness or avoiding responsibility."],
["The Hanged Man","🪢","A pause, surrender and a new perspective.","Stagnation and resistance."],
["Death","🦋","Transformation, endings and new beginnings.","Fear of change and holding on."],
["Temperance","🍶","Balance, healing and patience.","Imbalance and impatience."],
["The Devil","⛓️","Attachment, temptation and unhealthy patterns.","Breaking free from limitations."],
["The Tower","⚡","Sudden change, revelations and disruption.","Avoiding change or fearing upheaval."],
["The Star","⭐","Hope, healing and renewed faith.","Discouragement and disconnection."],
["The Moon","🌘","Uncertainty, dreams and hidden emotions.","Confusion clearing and truth emerging."],
["The Sun","☀️","Happiness, clarity and success.","Temporary setbacks or low confidence."],
["Judgement","📯","Awakening, reflection and second chances.","Self-doubt and avoiding a decision."],
["The World","🌍","Completion, fulfillment and achievement.","Unfinished business and delayed closure."]
];

const suits = {
Wands: ["🔥","inspiration, passion and action","creative blocks or scattered energy"],
Cups: ["💧","emotions, love and relationships","emotional confusion or blocked feelings"],
Swords: ["🗡️","thoughts, communication and conflict","overthinking or miscommunication"],
Pentacles: ["🌱","money, stability and practical matters","insecurity or practical delays"]
};

const ranks = ["Ace","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Page","Knight","Queen","King"];

const uprightRank = [
"a new beginning and an opportunity",
"balance and decisions",
"growth and expansion",
"stability and celebration",
"challenges and conflict",
"recognition and progress",
"standing your ground",
"movement and momentum",
"resilience and persistence",
"responsibility and completion",
"curiosity and new ideas",
"action and determination",
"confidence and independence",
"maturity and leadership"
];

const reversedRank = [
"delayed beginnings or blocked opportunities",
"imbalance or indecision",
"delays and limited progress",
"instability or tension",
"conflict or difficulty",
"lack of recognition",
"feeling overwhelmed",
"delays or crossed signals",
"exhaustion or defensiveness",
"overburdening yourself",
"immaturity or scattered plans",
"impulsiveness or inconsistency",
"insecurity or overgiving",
"rigidity or poor judgment"
];

const deck = major.map((c,i) => ({
 name:c[0], symbol:c[1], number:roman(i),
 upright:c[2], reversed:c[3]
}));

suits && Object.entries(suits).forEach(([suit, data]) => {
 ranks.forEach((rank,i) => {
   deck.push({
     name:`${rank} of ${suit}`,
     symbol:data[0],
     number:roman(i),
     upright:`This card represents ${uprightRank[i]} in the area of ${data[1]}.`,
     reversed:`This card represents ${reversedRank[i]} in the area of ${data[2]}.`
   });
 });
});

function roman(n) {
 const nums = ["0","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];
 return nums[n] || String(n);
}

const spreads = {
 general: ["Your current energy","What needs attention","What comes next"],
 both: [
  "Your current energy",
  "Their current energy",
  "Your feelings",
  "Their feelings",
  "What connects you",
  "What separates you",
  "What you want",
  "What they may want",
  "The next development",
  "Potential direction"
 ],
 next: [
  "Where you are now",
  "What is approaching",
  "An unexpected development",
  "Communication",
  "The challenge",
  "The next significant event",
  "Potential outcome"
 ],
 dates: [
  "Immediate energy",
  "First timing window",
  "Second timing window",
  "A significant turning point",
  "Unexpected development",
  "End of the period",
  "Guidance"
 ],
 love: [
  "Your relationship energy",
  "Their relationship energy",
  "Mutual connection",
  "The obstacle",
  "What develops next"
 ],
 contact: [
  "Current communication energy",
  "What is blocking communication",
  "What needs to change",
  "Potential next development",
  "Advice for you"
 ],
 week: [
  "Day 1–2",
  "Day 3–4",
  "Day 5",
  "Day 6",
  "Day 7",
  "Overall weekly energy"
 ],
 fortnight: [
  "Days 1–2",
  "Days 3–4",
  "Days 5–6",
  "Days 7–8",
  "Days 9–10",
  "Days 11–12",
  "Days 13–14",
  "Overall direction"
 ]
};

let currentReading = [];
let currentType = "general";

const $ = id => document.getElementById(id);

function shuffle(array) {
 const result = [...array];
 for(let i=result.length-1;i>0;i--) {
   const j=Math.floor(Math.random()*(i+1));
   [result[i],result[j]]=[result[j],result[i]];
 }
 return result;
}

function drawCards(type) {
 const positions = spreads[type];
 return shuffle(deck).slice(0,positions.length).map((card,i) => {
   const reversed = Math.random()<0.5;
   return {
     ...card,
     reversed,
     meaning: reversed ? card.reversed : card.upright,
     position: positions[i]
   };
 });
}

function makeCard(card,index) {
 const article=document.createElement("article");
 article.className="tarot-card";

 const art=document.createElement("div");
 art.className=`card-art${card.reversed?" reversed":""}`;

 const number=document.createElement("span");
 number.className="card-number";
 number.textContent=card.number;

 const symbol=document.createElement("span");
 symbol.className="symbol";
 symbol.textContent=card.symbol;

 const title=document.createElement("span");
 title.className="card-title";
 title.textContent=card.name;

 art.append(number,symbol,title);

 const position=document.createElement("p");
 position.className="position";
 position.textContent=`${index+1} · ${card.position}`;

 const name=document.createElement("h3");
 name.textContent=card.name;

 const orientation=document.createElement("p");
 orientation.className="orientation";
 orientation.textContent=card.reversed?"Reversed":"Upright";

 const meaning=document.createElement("p");
 meaning.className="meaning";
 meaning.textContent=card.meaning;

 article.append(art,position,name,orientation,meaning);
 return article;
}

function generateOverview(cards,type) {
 const upright=cards.filter(c=>!c.reversed).length;
 const reversed=cards.length-upright;

 let balance = upright>reversed
  ? "The spread leans toward upright energy, suggesting themes that may be ready to move outward."
  : reversed>upright
  ? "The spread leans toward reversed energy, highlighting reflection, inner work or delays."
  : "The spread balances upright and reversed energies, suggesting both action and reflection.";

 let context = {
  both:"Compare the two sides of this spread without assuming you can know another person's private thoughts. Pay attention to reciprocity, boundaries and what their observable actions communicate.",
  next:"The cards describe possible developments and themes, not guaranteed events. Focus on what is within your control and stay open to changing circumstances.",
  dates:"The cards offer symbolic timing windows rather than exact calendar predictions. Treat these as prompts for reflection, not appointments or promises.",
  contact:"This spread cannot confirm whether or when someone will contact you. It can help you reflect on communication patterns, your needs and the boundaries that protect you.",
  love:"Healthy connection involves mutual effort, respect and clear communication. Notice whether the reading reflects the relationship you want to build.",
  week:"Use this reading as a reflective guide for the week. Daily events remain influenced by your choices and circumstances.",
  fortnight:"Use the sequence to reflect on changing themes over two weeks rather than expecting each card to predict a fixed event.",
  general:"Consider how the cards work together and which messages resonate most strongly with your current circumstances."
 }[type] || "";

 return `${balance} ${context}`;
}

function generateTiming(cards,type) {
 const timingCards = ["Wheel of Fortune","Eight of Wands","Knight of Pentacles","The Moon","The Sun","The Chariot","Temperance","The Hanged Man","Death","Judgement"];
 const found = cards.filter(c=>timingCards.includes(c.name));

 if(type==="dates") {
   return found.length
    ? `Timing-related cards in this spread: ${found.map(c=>c.name).join(", ")}. These can symbolize shifts, momentum, patience or turning points. They do not establish exact dates.`
    : "No particularly timing-associated cards appeared. Consider the spread's sequence as a symbolic progression rather than assigning calendar dates.";
 }

 return found.length
  ? `Timing themes include ${found.map(c=>c.name).join(", ")}. These cards can suggest momentum, patience, change or a turning point. No exact date can be reliably established from a tarot draw.`
  : "The spread emphasizes the themes of its individual cards more than a specific timing signal. Let developments unfold without forcing a deadline.";
}

function drawReading() {
 currentType=$("readingType").value;
 currentReading=drawCards(currentType);

 $("cards").replaceChildren();
 currentReading.forEach((card,i)=>$("cards").append(makeCard(card,i)));

 const question=$("question").value.trim();
 $("readingQuestion").textContent=question?`Your intention: ${question}`:"Your cards, your reflection.";

 $("overview").textContent=generateOverview(currentReading,currentType);
 $("timing").textContent=generateTiming(currentReading,currentType);

 $("results").classList.remove("hidden");
 $("clarifierArea").classList.remove("hidden");
 $("clarifierResult").replaceChildren();

 $("clarifierSelect").replaceChildren();
 currentReading.forEach((card,i)=>{
   const option=document.createElement("option");
   option.value=i;
   option.textContent=card.position+" — "+card.name;
   $("clarifierSelect").append(option);
 });

 $("results").scrollIntoView({behavior:"smooth"});
}

function pullClarifier() {
 const selected=Number($("clarifierSelect").value);
 const used=new Set(currentReading.map(c=>c.name));
 const available=deck.filter(c=>!used.has(c.name));
 const card=shuffle(available)[0];
 const reversed=Math.random()<0.5;
 const meaning=reversed?card.reversed:card.upright;

 const box=document.createElement("div");
 box.className="history-entry";

 const heading=document.createElement("h3");
 heading.textContent=`Clarifier for ${currentReading[selected].name}: ${card.name}`;

 const orientation=document.createElement("p");
 orientation.textContent=reversed?"Reversed":"Upright";

 const text=document.createElement("p");
 text.textContent=meaning;

 box.append(heading,orientation,text);
 $("clarifierResult").append(box);
}

function readingText() {
 const question=$("question").value.trim();
 return [
  "THE MODERN WITCH — TAROT READING",
  `Reading: ${currentType}`,
  question?`Question: ${question}`:"",
  ...currentReading.map((c,i)=>
    `${i+1}. ${c.position}: ${c.name} (${c.reversed?"Reversed":"Upright"})\n${c.meaning}`
  ),
  `Overview: ${generateOverview(currentReading,currentType)}`,
  `Timing: ${generateTiming(currentReading,currentType)}`,
  "Tarot is reflective, not a guaranteed prediction."
 ].filter(Boolean).join("\n\n");
}

function saveReading() {
 if(!currentReading.length)return;

 const history=JSON.parse(localStorage.getItem("tarotHistory")||"[]");
 history.unshift({
  date:new Date().toLocaleString(),
  type:currentType,
  question:$("question").value.trim(),
  cards:currentReading
 });

 localStorage.setItem("tarotHistory",JSON.stringify(history.slice(0,30)));
 showHistory();
 alert("Your reading has been saved.");
}

function showHistory() {
 const history=JSON.parse(localStorage.getItem("tarotHistory")||"[]");
 $("historyList").replaceChildren();

 if(!history.length) {
   $("historyList").textContent="No saved readings yet.";
 } else {
   history.forEach(item=>{
     const entry=document.createElement("div");
     entry.className="history-entry";
     const title=document.createElement("strong");
     title.textContent=item.type+" — "+item.date;
     const question=document.createElement("p");
     question.textContent=item.question||"No question entered";
     const names=document.createElement("p");
     names.textContent=item.cards.map(c=>c.name+(c.reversed?" (Reversed)":"")).join(" · ");
     entry.append(title,question,names);
     $("historyList").append(entry);
   });
 }
 $("history").classList.toggle("hidden");
}

$("drawButton").addEventListener("click",drawReading);
$("againButton").addEventListener("click",drawReading);
$("clarifierButton").addEventListener("click",pullClarifier);
$("saveButton").addEventListener("click",saveReading);
$("historyToggle").addEventListener("click",showHistory);

$("copyButton").addEventListener("click",async()=>{
 try {
   await navigator.clipboard.writeText(readingText());
   alert("Reading copied!");
 } catch {
   alert("Clipboard access is unavailable in this browser.");
 }
});

$("clearHistory").addEventListener("click",()=>{
 if(confirm("Delete all saved readings?")) {
   localStorage.removeItem("tarotHistory");
   $("historyList").textContent="No saved readings yet.";
 }
});
