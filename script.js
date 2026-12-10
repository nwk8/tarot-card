const tarotDeck = [
  {
    "name": "The Fool",
    "symbol": "🦋",
    "number": "0",
    "upright": "A new beginning, openness, spontaneity and the courage to take a first step.",
    "reversed": "Pause before leaping; uncertainty may be asking for more care."
  },
  {
    "name": "The Magician",
    "symbol": "🪄",
    "number": "1",
    "upright": "You have useful tools, skills and agency. Focus your energy and make something happen.",
    "reversed": "Scattered energy, self-doubt or a situation that is not as it appears."
  },
  {
    "name": "The High Priestess",
    "symbol": "🌙",
    "number": "2",
    "upright": "Listen inward. Some answers need quiet, patience and trust in your intuition.",
    "reversed": "Ignoring your inner voice, hidden information or emotional disconnection."
  },
  {
    "name": "The Empress",
    "symbol": "🌿",
    "number": "3",
    "upright": "Nurture what matters. Creativity, care, abundance and receiving support are highlighted.",
    "reversed": "Overgiving, neglecting yourself or trying to force growth."
  },
  {
    "name": "The Emperor",
    "symbol": "👑",
    "number": "4",
    "upright": "Structure, boundaries and steady leadership can create security.",
    "reversed": "Rigidity, control struggles or a need to rethink the rules."
  },
  {
    "name": "The Hierophant",
    "symbol": "🗝️",
    "number": "5",
    "upright": "Tradition, learning, shared values or guidance from a trusted source may help.",
    "reversed": "Question inherited expectations and choose beliefs that genuinely fit."
  },
  {
    "name": "The Lovers",
    "symbol": "💞",
    "number": "6",
    "upright": "Connection, alignment and a meaningful choice rooted in your values.",
    "reversed": "Disharmony, mixed priorities or a choice that needs honest attention."
  },
  {
    "name": "The Chariot",
    "symbol": "🏁",
    "number": "7",
    "upright": "Move with intention. Discipline and a clear direction can help you progress.",
    "reversed": "Feeling pulled in different directions; regain focus before pushing ahead."
  },
  {
    "name": "Strength",
    "symbol": "🦁",
    "number": "8",
    "upright": "Gentleness, patience and quiet courage are more powerful than force.",
    "reversed": "Self-doubt, frustration or pushing yourself past your limits."
  },
  {
    "name": "The Hermit",
    "symbol": "🕯️",
    "number": "9",
    "upright": "Step back and seek clarity through reflection, solitude or inner guidance.",
    "reversed": "Isolation, avoidance or staying withdrawn longer than is helpful."
  },
  {
    "name": "Wheel of Fortune",
    "symbol": "☸️",
    "number": "X",
    "upright": "A cycle is turning. Stay flexible and notice opportunities as circumstances shift.",
    "reversed": "Resistance to change or feeling caught in a repeating pattern."
  },
  {
    "name": "Justice",
    "symbol": "⚖️",
    "number": "XI",
    "upright": "Honesty, accountability and balanced decisions matter now.",
    "reversed": "Avoiding consequences, unfairness or needing to examine your own part."
  },
  {
    "name": "The Hanged Man",
    "symbol": "🪢",
    "number": "XII",
    "upright": "A pause can offer a new perspective. Let go of the need to force an answer.",
    "reversed": "Stagnation, martyrdom or refusing to see another point of view."
  },
  {
    "name": "Death",
    "symbol": "🦋",
    "number": "XIII",
    "upright": "An ending makes room for transformation. Release what has completed its chapter.",
    "reversed": "Clinging to an old chapter or resisting a change already underway."
  },
  {
    "name": "Temperance",
    "symbol": "🍶",
    "number": "XIV",
    "upright": "Healing comes through balance, patience and small adjustments.",
    "reversed": "Extremes, impatience or difficulty finding a workable middle ground."
  },
  {
    "name": "The Devil",
    "symbol": "⛓️",
    "number": "XV",
    "upright": "Notice attachments, habits or fears that may be limiting your freedom.",
    "reversed": "A chance to loosen an unhealthy pattern and reclaim your choices."
  },
  {
    "name": "The Tower",
    "symbol": "⚡",
    "number": "XVI",
    "upright": "A truth or disruption can clear away something unstable and make rebuilding possible.",
    "reversed": "Avoiding a necessary truth or fearing change before it arrives."
  },
  {
    "name": "The Star",
    "symbol": "⭐",
    "number": "XVII",
    "upright": "Renewed hope, inspiration and gentle faith in the future are available.",
    "reversed": "Discouragement or difficulty believing that healing is possible."
  },
  {
    "name": "The Moon",
    "symbol": "🌘",
    "number": "XVIII",
    "upright": "Move slowly through uncertainty. Dreams and feelings are vivid, but facts matter too.",
    "reversed": "Confusion may be lifting; check assumptions and seek clarity."
  },
  {
    "name": "The Sun",
    "symbol": "☀️",
    "number": "XIX",
    "upright": "Warmth, confidence, joy and clear understanding are coming into focus.",
    "reversed": "Low energy, temporary clouds or trouble letting yourself enjoy a good moment."
  },
  {
    "name": "Judgement",
    "symbol": "📯",
    "number": "XX",
    "upright": "A wake-up call invites reflection, forgiveness and a more conscious next chapter.",
    "reversed": "Harsh self-judgment or postponing a decision you know deserves attention."
  },
  {
    "name": "The World",
    "symbol": "🌍",
    "number": "XXI",
    "upright": "Completion, integration and the satisfaction of reaching an important milestone.",
    "reversed": "An unfinished loop, delayed closure or a need to recognize your progress."
  },
  {
    "name": "Ace of Wands",
    "symbol": "🔥",
    "number": "ACE",
    "upright": "A spark of inspiration, boldness and the beginning of an exciting idea.",
    "reversed": "A delayed spark, low motivation or a need to reconnect with what excites you."
  },
  {
    "name": "Two of Wands",
    "symbol": "🧭",
    "number": "TWO",
    "upright": "You are looking ahead and considering which direction to take.",
    "reversed": "Playing small, uncertainty or planning without committing."
  },
  {
    "name": "Three of Wands",
    "symbol": "🌅",
    "number": "THREE",
    "upright": "Your efforts are beginning to open possibilities; look toward expansion.",
    "reversed": "Delays, limited vision or needing to adjust expectations."
  },
  {
    "name": "Four of Wands",
    "symbol": "🏡",
    "number": "FOUR",
    "upright": "Celebrate stability, belonging and a moment of shared happiness.",
    "reversed": "Tension at home, a postponed celebration or feeling unsettled."
  },
  {
    "name": "Five of Wands",
    "symbol": "⚔️",
    "number": "FIVE",
    "upright": "Different opinions or competition can reveal what needs to be addressed.",
    "reversed": "Conflict avoidance, inner tension or choosing cooperation."
  },
  {
    "name": "Six of Wands",
    "symbol": "🏆",
    "number": "SIX",
    "upright": "Recognition, progress and encouragement are within reach.",
    "reversed": "Seeking approval, overlooked effort or a quieter kind of success."
  },
  {
    "name": "Seven of Wands",
    "symbol": "🛡️",
    "number": "SEVEN",
    "upright": "Stand by your values while remaining thoughtful about your boundaries.",
    "reversed": "Feeling overwhelmed, defensive or unsure what is worth protecting."
  },
  {
    "name": "Eight of Wands",
    "symbol": "💨",
    "number": "EIGHT",
    "upright": "Momentum, movement and news can develop quickly.",
    "reversed": "Delays, crossed signals or rushing before details are clear."
  },
  {
    "name": "Nine of Wands",
    "symbol": "🧱",
    "number": "NINE",
    "upright": "Resilience and experience help you protect what you have built.",
    "reversed": "Exhaustion, guardedness or carrying too much alone."
  },
  {
    "name": "Ten of Wands",
    "symbol": "🎒",
    "number": "TEN",
    "upright": "A heavy workload or responsibility needs to be shared or simplified.",
    "reversed": "Burnout, refusing help or realizing a burden can be put down."
  },
  {
    "name": "Page of Wands",
    "symbol": "🦎",
    "number": "PAGE",
    "upright": "Curiosity, creative exploration and a playful new possibility.",
    "reversed": "Restlessness, scattered plans or enthusiasm without follow-through."
  },
  {
    "name": "Knight of Wands",
    "symbol": "🐎",
    "number": "KNIGHT",
    "upright": "Passion and initiative encourage you to pursue what matters.",
    "reversed": "Impulsiveness, inconsistency or acting before considering the impact."
  },
  {
    "name": "Queen of Wands",
    "symbol": "🌻",
    "number": "QUEEN",
    "upright": "Confidence, warmth and creative independence draw others toward you.",
    "reversed": "Self-comparison, insecurity or giving away your energy."
  },
  {
    "name": "King of Wands",
    "symbol": "🦁",
    "number": "KING",
    "upright": "Vision and mature leadership help turn inspiration into action.",
    "reversed": "Domineering energy, impatience or ambition without a grounded plan."
  },
  {
    "name": "Ace of Cups",
    "symbol": "💧",
    "number": "ACE",
    "upright": "An emotional opening, compassion or a fresh chance to connect.",
    "reversed": "Emotional reserve, blocked feelings or a need for self-compassion."
  },
  {
    "name": "Two of Cups",
    "symbol": "🥂",
    "number": "TWO",
    "upright": "Mutual respect, partnership and an honest meeting of hearts.",
    "reversed": "Imbalance, disconnection or a conversation that needs care."
  },
  {
    "name": "Three of Cups",
    "symbol": "🍒",
    "number": "THREE",
    "upright": "Friendship, community and joyful support deserve to be celebrated.",
    "reversed": "Social strain, gossip or feeling outside the circle."
  },
  {
    "name": "Four of Cups",
    "symbol": "☁️",
    "number": "FOUR",
    "upright": "Pause and notice whether you are overlooking an available opportunity.",
    "reversed": "Disengagement may be easing; become open to a new perspective."
  },
  {
    "name": "Five of Cups",
    "symbol": "🌧️",
    "number": "FIVE",
    "upright": "Grief or disappointment deserves acknowledgment, but it is not the whole story.",
    "reversed": "Acceptance, emotional recovery and noticing what remains."
  },
  {
    "name": "Six of Cups",
    "symbol": "🌼",
    "number": "SIX",
    "upright": "Nostalgia, kindness and memories can offer comfort or perspective.",
    "reversed": "Living in the past, idealizing a memory or needing to grow beyond it."
  },
  {
    "name": "Seven of Cups",
    "symbol": "🪞",
    "number": "SEVEN",
    "upright": "Many possibilities are present; separate genuine desire from fantasy.",
    "reversed": "Confusion is clearing; choose based on what is real and sustainable."
  },
  {
    "name": "Eight of Cups",
    "symbol": "🚶",
    "number": "EIGHT",
    "upright": "Leaving an unfulfilling pattern can be an act of self-respect.",
    "reversed": "Fear of moving on or returning to something without resolving it."
  },
  {
    "name": "Nine of Cups",
    "symbol": "🍇",
    "number": "NINE",
    "upright": "Contentment, gratitude and emotional satisfaction are highlighted.",
    "reversed": "Overindulgence, an unfulfilled wish or relying on outside validation."
  },
  {
    "name": "Ten of Cups",
    "symbol": "🌈",
    "number": "TEN",
    "upright": "Emotional security, shared joy and a sense of belonging are possible.",
    "reversed": "Tension in a group or redefining what happiness means to you."
  },
  {
    "name": "Page of Cups",
    "symbol": "🐚",
    "number": "PAGE",
    "upright": "A tender message, creative feeling or emotional curiosity may emerge.",
    "reversed": "Emotional immaturity, shyness or difficulty expressing what you feel."
  },
  {
    "name": "Knight of Cups",
    "symbol": "🕊️",
    "number": "KNIGHT",
    "upright": "Romance, an invitation or following your heart with sincerity.",
    "reversed": "Mixed signals, idealization or promises that lack consistency."
  },
  {
    "name": "Queen of Cups",
    "symbol": "🧜",
    "number": "QUEEN",
    "upright": "Compassion, emotional wisdom and intuitive understanding are strengths.",
    "reversed": "Emotional overwhelm, blurred boundaries or absorbing others' feelings."
  },
  {
    "name": "King of Cups",
    "symbol": "🐬",
    "number": "KING",
    "upright": "Emotional steadiness, kindness and thoughtful communication guide you.",
    "reversed": "Suppressed feelings, moodiness or avoiding an honest conversation."
  },
  {
    "name": "Ace of Swords",
    "symbol": "🗡️",
    "number": "ACE",
    "upright": "A clear insight, honest conversation or decisive new way of thinking.",
    "reversed": "Confusion, miscommunication or a truth that needs more examination."
  },
  {
    "name": "Two of Swords",
    "symbol": "⚔️",
    "number": "TWO",
    "upright": "A decision is waiting; make room for facts and your own needs.",
    "reversed": "Indecision is becoming harder to maintain; face what you have avoided."
  },
  {
    "name": "Three of Swords",
    "symbol": "💔",
    "number": "THREE",
    "upright": "Heartache deserves tenderness, honesty and time to process.",
    "reversed": "Gradual healing, forgiveness or beginning to release old pain."
  },
  {
    "name": "Four of Swords",
    "symbol": "🛏️",
    "number": "FOUR",
    "upright": "Rest and mental space are essential; give yourself permission to pause.",
    "reversed": "Restlessness, returning energy or difficulty truly switching off."
  },
  {
    "name": "Five of Swords",
    "symbol": "🦊",
    "number": "FIVE",
    "upright": "Consider whether being right is worth the cost of the conflict.",
    "reversed": "Making amends, stepping away from a fight or releasing resentment."
  },
  {
    "name": "Six of Swords",
    "symbol": "⛵",
    "number": "SIX",
    "upright": "A gradual transition can take you toward calmer waters.",
    "reversed": "Lingering in the past or finding change emotionally difficult."
  },
  {
    "name": "Seven of Swords",
    "symbol": "🦝",
    "number": "SEVEN",
    "upright": "Be strategic and discerning; consider what is being left unsaid.",
    "reversed": "Avoidance, secrecy coming to light or a need for greater honesty."
  },
  {
    "name": "Eight of Swords",
    "symbol": "🕸️",
    "number": "EIGHT",
    "upright": "A limiting belief may be making your options seem smaller than they are.",
    "reversed": "A new sense of agency; question the story that keeps you stuck."
  },
  {
    "name": "Nine of Swords",
    "symbol": "🌑",
    "number": "NINE",
    "upright": "Anxiety can magnify uncertainty; seek grounding and support.",
    "reversed": "A difficult period may be easing; practice self-forgiveness and rest."
  },
  {
    "name": "Ten of Swords",
    "symbol": "🌅",
    "number": "TEN",
    "upright": "A painful chapter is reaching its limit; recovery can begin after an ending.",
    "reversed": "Slow recovery, fear of another ending or difficulty releasing the past."
  },
  {
    "name": "Page of Swords",
    "symbol": "📖",
    "number": "PAGE",
    "upright": "Curiosity, observation and a thoughtful question can reveal useful information.",
    "reversed": "Overthinking, gossip or reacting to incomplete information."
  },
  {
    "name": "Knight of Swords",
    "symbol": "🌬️",
    "number": "KNIGHT",
    "upright": "Direct communication and decisive action can cut through uncertainty.",
    "reversed": "Hasty words, aggression or moving too quickly without listening."
  },
  {
    "name": "Queen of Swords",
    "symbol": "🦉",
    "number": "QUEEN",
    "upright": "Clear boundaries, discernment and honest thinking serve you well.",
    "reversed": "Harshness, bitterness or using distance to avoid vulnerability."
  },
  {
    "name": "King of Swords",
    "symbol": "👁️",
    "number": "KING",
    "upright": "Fair judgment, logic and clear communication support a sound decision.",
    "reversed": "Coldness, inflexibility or using logic to dismiss emotional realities."
  },
  {
    "name": "Ace of Pentacles",
    "symbol": "🌱",
    "number": "ACE",
    "upright": "A practical opportunity can grow through patience and consistent effort.",
    "reversed": "A missed opening, shaky planning or needing to reassess resources."
  },
  {
    "name": "Two of Pentacles",
    "symbol": "🪙",
    "number": "TWO",
    "upright": "Flexibility helps you balance priorities and adapt to changing demands.",
    "reversed": "Overcommitment, disorganization or an unsustainable juggling act."
  },
  {
    "name": "Three of Pentacles",
    "symbol": "🛠️",
    "number": "THREE",
    "upright": "Collaboration, practice and craftsmanship create meaningful progress.",
    "reversed": "Poor coordination, lack of recognition or needing to strengthen fundamentals."
  },
  {
    "name": "Four of Pentacles",
    "symbol": "🏦",
    "number": "FOUR",
    "upright": "Protect your resources while staying open to healthy generosity.",
    "reversed": "Scarcity fears, possessiveness or holding on too tightly."
  },
  {
    "name": "Five of Pentacles",
    "symbol": "❄️",
    "number": "FIVE",
    "upright": "A difficult patch calls for practical support and remembering you are not alone.",
    "reversed": "Support may be available; begin rebuilding security one step at a time."
  },
  {
    "name": "Six of Pentacles",
    "symbol": "🤲",
    "number": "SIX",
    "upright": "Generosity, reciprocity and fair exchange are central themes.",
    "reversed": "Unequal giving, strings attached or difficulty receiving help."
  },
  {
    "name": "Seven of Pentacles",
    "symbol": "🌳",
    "number": "SEVEN",
    "upright": "Progress takes time; review what is growing and keep tending it.",
    "reversed": "Impatience, frustration with slow results or investing in the wrong thing."
  },
  {
    "name": "Eight of Pentacles",
    "symbol": "🧵",
    "number": "EIGHT",
    "upright": "Skill develops through repetition, focus and care for the details.",
    "reversed": "Perfectionism, boredom or effort without a clear learning goal."
  },
  {
    "name": "Nine of Pentacles",
    "symbol": "🦚",
    "number": "NINE",
    "upright": "Independence, comfort and earned confidence deserve recognition.",
    "reversed": "Overreliance on appearances or difficulty enjoying what you have."
  },
  {
    "name": "Ten of Pentacles",
    "symbol": "🏛️",
    "number": "TEN",
    "upright": "Long-term security, family foundations and lasting achievements are highlighted.",
    "reversed": "Family or financial tension, or redefining what legacy means."
  },
  {
    "name": "Page of Pentacles",
    "symbol": "📚",
    "number": "PAGE",
    "upright": "A grounded new goal invites study, planning and steady curiosity.",
    "reversed": "Lack of follow-through or needing a more realistic first step."
  },
  {
    "name": "Knight of Pentacles",
    "symbol": "🐢",
    "number": "KNIGHT",
    "upright": "Reliability and patient effort will take you farther than rushing.",
    "reversed": "Stubbornness, stagnation or working hard without adapting."
  },
  {
    "name": "Queen of Pentacles",
    "symbol": "🪴",
    "number": "QUEEN",
    "upright": "Practical care, resourcefulness and a welcoming sense of stability help you flourish.",
    "reversed": "Neglecting your needs, overfunctioning or losing touch with your own priorities."
  },
  {
    "name": "King of Pentacles",
    "symbol": "🏔️",
    "number": "KING",
    "upright": "Responsible stewardship, patience and sound planning build lasting security.",
    "reversed": "Materialism, rigidity or measuring worth only through achievement."
  }
];

const positions = {
  1: ["Your message"],
  3: ["Past", "Present", "Future"],
  5: ["The situation", "The challenge", "What supports you", "What to release", "A possible direction"],
  10: ["Present situation", "The challenge", "The conscious focus", "The underlying influence", "The recent past", "The near future", "Your approach", "Outside influences", "Hopes & fears", "A possible outcome"]
};

const topicNames = {
  general: "General energy",
  love: "Love & relationships",
  "no-contact": "No contact & communication",
  career: "Career & purpose",
  personal: "Personal growth"
};

const drawBtn = document.getElementById("drawBtn");
const resetBtn = document.getElementById("resetBtn");
const againBtn = document.getElementById("againBtn");
const results = document.getElementById("results");
const cardsContainer = document.getElementById("cards");
let latestReading = [];

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawReading() {
  const count = Number(document.getElementById("spread").value);
  const topic = document.getElementById("topic").value;
  const intention = document.getElementById("intention").value.trim();
  const selected = shuffle(tarotDeck).slice(0, count);

  latestReading = selected.map((card, index) => {
    const reversed = Math.random() < 0.5;
    return {
      ...card,
      reversed,
      meaning: reversed ? card.reversed : card.upright,
      position: positions[count][index]
    };
  });

  cardsContainer.innerHTML = "";
  latestReading.forEach((card, index) => {
    const article = document.createElement("article");
    article.className = "tarot-card";
    const art = document.createElement("div");
    art.className = `card-art${card.reversed ? " reversed" : ""}`;
    art.innerHTML = `<span class="card-number">${escapeHtml(card.number)}</span><span class="card-symbol">${escapeHtml(card.symbol)}</span><span class="card-title">${escapeHtml(card.name)}</span>`;
    const position = document.createElement("p");
    position.className = "card-position";
    position.textContent = `${index + 1} · ${card.position}`;
    const name = document.createElement("h3");
    name.className = "card-name";
    name.textContent = card.name;
    const orientation = document.createElement("p");
    orientation.className = "orientation";
    orientation.textContent = card.reversed ? "Reversed" : "Upright";
    const meaning = document.createElement("p");
    meaning.className = "card-meaning";
    meaning.textContent = card.meaning;
    article.append(art, position, name, orientation, meaning);
    cardsContainer.appendChild(article);
  });

  document.getElementById("reading-subtitle").textContent =
    `${topicNames[topic]}${intention ? ` · “${intention}”` : ""}`;
  document.getElementById("overall").textContent = buildOverview(latestReading, topic, intention);
  document.getElementById("copyStatus").textContent = "";
  results.classList.remove("hidden");
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function buildOverview(reading, topic, intention) {
  const upright = reading.filter(card => !card.reversed).length;
  const reversed = reading.length - upright;
  const names = reading.map(card => card.name).join(", ");
  let focus = {
    general: "Look at the pattern across the spread rather than treating any one card as the whole story. Notice what feels supportive and what may need your attention.",
    love: "In relationships, let consistency, mutual care and honest communication matter more than assumptions. These cards can help you reflect on what connection feels healthy to you.",
    "no-contact": "For a no-contact situation, the cards cannot verify another person's private thoughts or guarantee when they will reach out. Use this spread to consider your own needs, boundaries and what a healthy next step would look like.",
    career: "For work and purpose, consider which practical step is within your control. Progress often comes from combining a clear direction with steady, realistic effort.",
    personal: "For personal growth, give yourself room to change. You do not need every answer today; one honest, manageable step can be enough."
  }[topic];
  const balance = upright > reversed
    ? "More cards landed upright, emphasizing outward movement, available resources or themes ready to be explored."
    : reversed > upright
      ? "More cards landed reversed, emphasizing inner work, delays or patterns that may benefit from a second look."
      : "The spread is evenly balanced between upright and reversed cards, suggesting a useful tension between action and reflection.";
  return `${balance} Across ${names}, consider how the individual messages connect. ${focus}${intention ? ` Your intention was: “${intention}”. Bring the interpretation back to that question, while remembering that you remain the decision-maker.` : ""}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function resetReading() {
  results.classList.add("hidden");
  cardsContainer.innerHTML = "";
  latestReading = [];
  document.getElementById("copyStatus").textContent = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function copyReading() {
  if (!latestReading.length) return;
  const topic = topicNames[document.getElementById("topic").value];
  const intention = document.getElementById("intention").value.trim();
  const lines = [
    "THE MODERN WITCH — TAROT READING",
    `Focus: ${topic}`,
    intention ? `Intention: ${intention}` : "",
    "",
    ...latestReading.map((card, i) =>
      `${i + 1}. ${card.position}: ${card.name} (${card.reversed ? "Reversed" : "Upright"})\n${card.meaning}`
    ),
    "",
    document.getElementById("overall").textContent,
    "",
    "Tarot is a reflective tool, not a fixed prediction."
  ].filter(Boolean);
  try {
    await navigator.clipboard.writeText(lines.join("\n\n"));
    document.getElementById("copyStatus").textContent = "Reading copied to your clipboard.";
  } catch {
    document.getElementById("copyStatus").textContent = "Clipboard access is unavailable in this browser.";
  }
}

drawBtn.addEventListener("click", drawReading);
againBtn.addEventListener("click", drawReading);
resetBtn.addEventListener("click", resetReading);
document.getElementById("copyBtn").addEventListener("click", copyReading);
