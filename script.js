
"use strict";

/* =========================================================
   THE TAROT ROOM
   78-card database + interpretation engine + reading history
   Storage: browser localStorage
========================================================= */

const STORAGE_KEY = "tarotRoom_readingHistory_v2";

/* =========================================================
   1. THE 22 MAJOR ARCANA
========================================================= */

const MAJOR_ARCANA = [
  {
    name: "The Fool", number: 0, symbol: "🌱",
    upright: "A new beginning, taking a chance, freedom, innocence and stepping into the unknown.",
    reversed: "Hesitation, recklessness, fear of beginning again, or refusing to acknowledge the consequences of a decision.",
    love: "A new romantic chapter, an unexpected connection, or someone approaching a relationship without knowing exactly where it will lead.",
    feelings: "Curiosity, excitement and an urge to explore. Feelings may exist, but they are not necessarily accompanied by a clear plan.",
    action: "An impulsive message, a spontaneous decision, or someone taking a chance.",
    advice: "Be open to possibility, but do not confuse potential with commitment.",
    yesno: 1, timing: "A fresh start or sudden opening; potentially soon, once someone takes a chance."
  },
  {
    name: "The Magician", number: 1, symbol: "✨",
    upright: "Initiative, intention, communication, confidence and the ability to turn an idea into action.",
    reversed: "Manipulation, mixed intentions, empty promises, poor communication or potential that is not being acted upon.",
    love: "Attraction and the desire to make something happen. The important question is whether actions match words.",
    feelings: "Someone may be aware of their feelings and know how to communicate them, but may also be trying to control the situation.",
    action: "Taking initiative, reaching out, starting a conversation or deliberately changing the circumstances.",
    advice: "Look at what someone actually does rather than what they imply.",
    yesno: 1, timing: "When someone decides to act; communication and initiative are central."
  },
  {
    name: "The High Priestess", number: 2, symbol: "🌙",
    upright: "Intuition, silence, hidden information, observation, patience and things that have not yet been revealed.",
    reversed: "Secrets, ignored intuition, confusion, suppressed information or something becoming harder to keep hidden.",
    love: "An emotionally quiet connection. There may be things left unsaid, but silence alone does not prove what someone feels.",
    feelings: "Private, guarded or difficult-to-read emotions. Someone may be choosing not to reveal their position.",
    action: "Watching, waiting and observing rather than making an obvious move.",
    advice: "Do not force an answer from incomplete information. Pay attention to what is actually observable.",
    yesno: 0, timing: "Not yet clear. This card favours patience and waiting for more information."
  },
  {
    name: "The Empress", number: 3, symbol: "🌸",
    upright: "Growth, affection, nurturing, abundance, attraction, comfort and emotional warmth.",
    reversed: "Insecurity, neglect, overgiving, dependence or a relationship that is not receiving equal care.",
    love: "Affection, tenderness and the possibility of a relationship growing into something more secure.",
    feelings: "Warmth, attraction and a desire for closeness or emotional reassurance.",
    action: "Offering affection, making time, nurturing a connection or allowing something to develop.",
    advice: "You deserve care that is consistent, not affection that appears only when convenient.",
    yesno: 1, timing: "Gradual growth; something develops through care and consistency."
  },
  {
    name: "The Emperor", number: 4, symbol: "👑",
    upright: "Structure, stability, boundaries, responsibility, authority and controlled decisions.",
    reversed: "Stubbornness, emotional rigidity, control, avoidance of vulnerability or an unstable power dynamic.",
    love: "A desire for security and definition, although someone may struggle to express vulnerability.",
    feelings: "Feelings may be controlled or contained. Someone may prioritise composure over emotional honesty.",
    action: "A deliberate decision, setting boundaries or taking responsibility.",
    advice: "Healthy stability requires accountability from both people.",
    yesno: 1, timing: "When a decision is made deliberately; slower but potentially more structured."
  },
  {
    name: "The Hierophant", number: 5, symbol: "🕯️",
    upright: "Tradition, commitment, shared values, guidance, institutions and established expectations.",
    reversed: "Breaking conventions, resisting commitment, questioning expectations or refusing to follow the usual path.",
    love: "A relationship being considered in terms of commitment, shared values and long-term compatibility.",
    feelings: "A desire for something meaningful or established, possibly complicated by expectations.",
    action: "A serious conversation, defining the relationship or seeking advice.",
    advice: "Consider whether your values and expectations genuinely align.",
    yesno: 1, timing: "Through a considered conversation or an established process."
  },
  {
    name: "The Lovers", number: 6, symbol: "💕",
    upright: "Connection, attraction, mutual choice, alignment, intimacy and meaningful decisions.",
    reversed: "Disconnection, incompatible priorities, imbalance, avoidance or a difficult choice.",
    love: "A significant romantic connection, but the card also asks whether both people are choosing it.",
    feelings: "Attraction, emotional significance and a desire for connection. Mutuality still needs to be demonstrated.",
    action: "Making a choice about a relationship, expressing attraction or addressing a connection directly.",
    advice: "Chemistry matters, but so do consistency, compatibility and mutual effort.",
    yesno: 1, timing: "When a meaningful choice is made; another person's decision matters."
  },
  {
    name: "The Chariot", number: 7, symbol: "🏇",
    upright: "Determination, movement, control, direction, ambition and overcoming obstacles.",
    reversed: "Delays, conflicting intentions, lack of direction or trying to force an outcome.",
    love: "A connection moving forward when both people are willing to address what is holding it back.",
    feelings: "Strong impulses, but possibly a struggle to balance emotion with self-control.",
    action: "Taking decisive action, travelling, reaching out or moving a situation forward.",
    advice: "Choose a direction instead of remaining caught between opposing possibilities.",
    yesno: 1, timing: "Movement after a decision; delays can occur if the situation lacks direction."
  },
  {
    name: "Strength", number: 8, symbol: "🦁",
    upright: "Patience, courage, compassion, emotional maturity and quiet resilience.",
    reversed: "Insecurity, self-doubt, emotional exhaustion, fear or difficulty managing impulses.",
    love: "A connection requiring patience, understanding and emotional maturity.",
    feelings: "Affection or attraction being restrained. Someone may be trying to manage their emotions.",
    action: "Approaching gently, exercising restraint or finding the courage to communicate.",
    advice: "Do not mistake patience for an obligation to tolerate poor treatment.",
    yesno: 1, timing: "Gradual progress; patience and emotional readiness are important."
  },
  {
    name: "The Hermit", number: 9, symbol: "🏮",
    upright: "Withdrawal, solitude, reflection, introspection and seeking clarity.",
    reversed: "Isolation, avoidance, loneliness or remaining withdrawn longer than is helpful.",
    love: "Distance or a period of reflection. The relationship may not be someone's immediate priority.",
    feelings: "Private contemplation, emotional distance or uncertainty about what to do next.",
    action: "Taking space, thinking things through or eventually emerging from isolation.",
    advice: "Give yourself room to reflect without putting your life on hold.",
    yesno: 0, timing: "Delayed. This is a slow, inward-looking card rather than a quick action card."
  },
  {
    name: "Wheel of Fortune", number: 10, symbol: "🎡",
    upright: "Change, turning points, cycles, unexpected developments and shifting circumstances.",
    reversed: "Resistance to change, repeated patterns, setbacks or delays outside someone's control.",
    love: "A connection entering a new phase. Circumstances may change, but the outcome is not fixed.",
    feelings: "Changing emotions, reconsideration or a sense that the situation is not finished developing.",
    action: "An unexpected development, a change of circumstances or an unplanned opportunity.",
    advice: "Notice repeating patterns and decide whether you want to participate in them again.",
    yesno: 1, timing: "Unpredictable; developments may arrive when circumstances shift."
  },
  {
    name: "Justice", number: 11, symbol: "⚖️",
    upright: "Truth, fairness, accountability, consequences, balance and clear decisions.",
    reversed: "Avoiding responsibility, dishonesty, unfairness or an unresolved disagreement.",
    love: "A relationship needing honesty and balanced effort. Actions have consequences.",
    feelings: "Someone may be evaluating the situation logically rather than following emotion alone.",
    action: "A serious conversation, a decision or an attempt to establish what is fair.",
    advice: "Be honest about what happened and what would need to change.",
    yesno: 0, timing: "When the facts are addressed and a fair decision can be made."
  },
  {
    name: "The Hanged Man", number: 12, symbol: "🔮",
    upright: "Suspension, waiting, surrender, perspective and a pause before movement.",
    reversed: "Stagnation, unwillingness to change perspective or remaining stuck in limbo.",
    love: "A relationship on pause. Someone may not be ready to make a decision.",
    feelings: "Uncertainty, contemplation or feelings that are not translating into action.",
    action: "Waiting, reconsidering or changing perspective before acting.",
    advice: "A pause can provide perspective, but indefinite waiting is not a plan.",
    yesno: 0, timing: "Delayed or suspended until something changes."
  },
  {
    name: "Death", number: 13, symbol: "🦋",
    upright: "An ending, transformation, transition and the closing of an old chapter.",
    reversed: "Resistance to endings, fear of change or holding onto something that has already changed.",
    love: "The old form of a relationship cannot simply continue unchanged. Transformation or closure is needed.",
    feelings: "A significant emotional shift, detachment or the need to let go of an old pattern.",
    action: "Ending an old pattern, making a decisive change or closing a chapter.",
    advice: "Do not assume a return would mean a return to how things used to be.",
    yesno: 0, timing: "After a transition or ending; not usually an immediate return card."
  },
  {
    name: "Temperance", number: 14, symbol: "🪽",
    upright: "Healing, patience, balance, moderation, cooperation and gradual improvement.",
    reversed: "Imbalance, impatience, emotional extremes or difficulty finding common ground.",
    love: "Reconciliation or improvement is possible through patience and mutual adjustment.",
    feelings: "Care that is measured, cautious or still finding its balance.",
    action: "A gradual approach, compromise or a careful attempt to restore harmony.",
    advice: "Look for steady improvement rather than one dramatic gesture.",
    yesno: 1, timing: "Slowly and steadily; healing and adjustment take time."
  },
  {
    name: "The Devil", number: 15, symbol: "⛓️",
    upright: "Attachment, temptation, obsession, unhealthy patterns, dependency and intense desire.",
    reversed: "Breaking free, recognising unhealthy dynamics or beginning to release an attachment.",
    love: "Strong attraction or attachment, but possibly a dynamic that is difficult to maintain healthily.",
    feelings: "Intense desire, fixation, jealousy or an attachment that may not be emotionally balanced.",
    action: "Acting from impulse, returning to a familiar pattern or confronting an unhealthy attachment.",
    advice: "Ask whether the connection is giving you peace or keeping you emotionally trapped.",
    yesno: 0, timing: "Can indicate repeated cycles rather than a clear or healthy timeline."
  },
  {
    name: "The Tower", number: 16, symbol: "⚡",
    upright: "Disruption, revelation, sudden change, collapse of assumptions and uncomfortable truth.",
    reversed: "Avoiding a necessary change, internal upheaval or a crisis that is unfolding slowly.",
    love: "A major shake-up in a relationship or the realisation that its previous structure was unstable.",
    feelings: "Shock, defensiveness or emotions unsettled by what has happened.",
    action: "A sudden confrontation, unexpected news or a dramatic change in circumstances.",
    advice: "Let reality be clearer than the version of events you wish were true.",
    yesno: 0, timing: "Sudden or disruptive, but not necessarily in the way expected."
  },
  {
    name: "The Star", number: 17, symbol: "⭐",
    upright: "Hope, healing, renewal, inspiration, faith and emotional openness.",
    reversed: "Discouragement, loss of confidence, disappointment or difficulty trusting again.",
    love: "Healing after distance, renewed hope or the possibility of rebuilding trust.",
    feelings: "Hope, admiration or a wish for things to improve, although hope is not the same as action.",
    action: "Reopening communication gently, offering reassurance or beginning to heal.",
    advice: "Keep your hope, but let consistent behaviour earn your trust.",
    yesno: 1, timing: "Gradual improvement; healing comes before a stronger development."
  },
  {
    name: "The Moon", number: 18, symbol: "🌕",
    upright: "Uncertainty, fear, imagination, unclear circumstances and information not yet available.",
    reversed: "Confusion beginning to clear, hidden matters surfacing or anxiety distorting perception.",
    love: "Mixed signals, uncertainty or a connection in which neither person has the full picture.",
    feelings: "Complicated emotions, fear, insecurity or feelings that someone may not fully understand themselves.",
    action: "Indirect behaviour, uncertainty or eventually revealing something that has been unclear.",
    advice: "Do not turn uncertainty into certainty by filling in the blanks yourself.",
    yesno: 0, timing: "Unclear. More information is needed before a reliable direction emerges."
  },
  {
    name: "The Sun", number: 19, symbol: "☀️",
    upright: "Clarity, happiness, openness, confidence, warmth and positive developments.",
    reversed: "Delayed happiness, reduced confidence, unrealistic expectations or incomplete clarity.",
    love: "Warmth, mutual enjoyment and the possibility of a more open relationship.",
    feelings: "Affection, happiness, attraction and a desire for openness.",
    action: "Clear communication, an invitation or a positive development becoming visible.",
    advice: "Choose the situation that allows you to feel secure and genuinely valued.",
    yesno: 1, timing: "A clearer, more positive development; often associated with visibility and openness."
  },
  {
    name: "Judgement", number: 20, symbol: "📯",
    upright: "Realisation, reflection, accountability, a wake-up call and decisions about the past.",
    reversed: "Avoiding accountability, self-doubt, refusing to learn or postponing an important decision.",
    love: "Reconsidering a past relationship, reviewing what happened or deciding whether a second chance is appropriate.",
    feelings: "Reflection, regret, awareness or a growing recognition of what the connection meant.",
    action: "Revisiting an unresolved matter, making a decision or initiating an honest conversation.",
    advice: "A second chance only matters if the underlying behaviour changes.",
    yesno: 1, timing: "After reflection or a turning-point realisation."
  },
  {
    name: "The World", number: 21, symbol: "🌍",
    upright: "Completion, achievement, closure, integration and reaching the end of a cycle.",
    reversed: "Unfinished business, incomplete closure, delays or difficulty moving on.",
    love: "A relationship reaching an important milestone or a cycle finally coming to completion.",
    feelings: "A sense of significance, completion or recognition of what the relationship represented.",
    action: "Closing a chapter, reaching a milestone or resolving something left unfinished.",
    advice: "Let a chapter be complete when it has taught you what you needed to learn.",
    yesno: 1, timing: "At the completion of a cycle; a matter reaching its natural conclusion."
  }
];

/* =========================================================
   2. MINOR ARCANA DATABASE
========================================================= */

const SUITS = {
  Wands: {
    symbol: "🔥",
    element: "Fire",
    theme: "passion, desire, motivation, initiative and action",
    love: "Attraction, chemistry, excitement and the desire to pursue something.",
    feelings: "Passion, enthusiasm, desire or a strong urge to act.",
    action: "Taking initiative, pursuing an opportunity or acting on an impulse.",
    timing: "Often associated symbolically with faster movement, days or weeks."
  },
  Cups: {
    symbol: "💧",
    element: "Water",
    theme: "emotions, affection, relationships, intuition and vulnerability",
    love: "Emotional connection, tenderness, romantic interest and vulnerability.",
    feelings: "Affection, longing, emotional sensitivity or romantic feelings.",
    action: "Opening up emotionally, apologising, expressing affection or reconnecting.",
    timing: "Often associated symbolically with emotional developments over weeks."
  },
  Swords: {
    symbol: "⚔️",
    element: "Air",
    theme: "thoughts, communication, decisions, conflict and truth",
    love: "Communication, difficult conversations, uncertainty or intellectual connection.",
    feelings: "Overthinking, guardedness, anxiety, difficult decisions or unspoken thoughts.",
    action: "Sending a message, making a decision, confronting an issue or withdrawing.",
    timing: "Often associated symbolically with swift developments or sudden communication."
  },
  Pentacles: {
    symbol: "🪙",
    element: "Earth",
    theme: "stability, security, patience, practical effort and long-term growth",
    love: "Reliability, commitment, consistency and building something lasting.",
    feelings: "Care expressed cautiously, practical concern or a desire for security.",
    action: "Making a practical effort, showing consistency or slowly rebuilding trust.",
    timing: "Often associated symbolically with slower development, weeks or months."
  }
};

const RANKS = {
  Ace: {
    meaning: "A beginning, an opening, an opportunity or the first sign of something developing.",
    reversed: "A delayed beginning, missed opportunity or potential that has not yet been acted upon.",
    love: "A new emotional, romantic or practical opportunity.",
    yesno: 1
  },
  Two: {
    meaning: "A choice, partnership, balance, duality or the need to consider two sides.",
    reversed: "Indecision, imbalance, disconnection or difficulty reaching an agreement.",
    love: "A relationship dynamic involving two people, mutuality and choices.",
    yesno: 0
  },
  Three: {
    meaning: "Growth, collaboration, expression, development and the influence of other people.",
    reversed: "Delays, lack of cooperation, exclusion or difficulty developing something.",
    love: "A connection developing, social influences or the need for honest communication.",
    yesno: 1
  },
  Four: {
    meaning: "Stability, rest, foundations, structure and a period of holding position.",
    reversed: "Instability, restlessness, stagnation or a structure that needs attention.",
    love: "A desire for security, but potentially a pause or emotional distance.",
    yesno: 0
  },
  Five: {
    meaning: "Conflict, difficulty, loss, competition or a challenging period that requires adjustment.",
    reversed: "Recovery, compromise, learning from difficulty or slowly leaving conflict behind.",
    love: "Disagreement, insecurity, distance or the challenge of repairing a connection.",
    yesno: -1
  },
  Six: {
    meaning: "Movement, generosity, memories, cooperation or a shift toward greater balance.",
    reversed: "Unequal effort, unresolved history, imbalance or difficulty moving forward.",
    love: "Affection, memories, giving and receiving, or a possible return to a familiar connection.",
    yesno: 1
  },
  Seven: {
    meaning: "Assessment, patience, choices, perseverance and evaluating what is worth pursuing.",
    reversed: "Impatience, avoidance, unrealistic expectations or giving up too early.",
    love: "Considering whether a connection is worth continued effort.",
    yesno: 0
  },
  Eight: {
    meaning: "Movement, repetition, dedication, momentum and a process gaining speed.",
    reversed: "Delays, frustration, scattered effort or difficulty making progress.",
    love: "Communication, repeated patterns or working toward a relationship.",
    yesno: 1
  },
  Nine: {
    meaning: "Near completion, personal strength, independence, resilience and anticipation.",
    reversed: "Insecurity, exhaustion, incomplete progress or difficulty trusting the outcome.",
    love: "Strong personal boundaries, anticipation or uncertainty about emotional security.",
    yesno: 1
  },
  Ten: {
    meaning: "Completion, culmination, a major turning point or the consequences of a longer process.",
    reversed: "An unfinished cycle, excessive pressure or a situation that cannot continue as it is.",
    love: "Long-term potential, a major relationship milestone or accumulated emotional pressure.",
    yesno: 1
  },
  Page: {
    meaning: "Curiosity, discovery, early communication, learning and a developing opportunity.",
    reversed: "Immaturity, inconsistency, hesitation or a message that never quite materialises.",
    love: "An early romantic interest, curiosity or tentative communication.",
    yesno: 1
  },
  Knight: {
    meaning: "Movement, pursuit, action, ambition and a person or situation moving toward something.",
    reversed: "Impulsiveness, inconsistency, delays or action without a clear plan.",
    love: "Someone pursuing a connection, expressing interest or approaching emotionally.",
    yesno: 1
  },
  Queen: {
    meaning: "Emotional or practical maturity, confidence, perception and self-possession.",
    reversed: "Insecurity, emotional imbalance, defensiveness or difficulty expressing oneself.",
    love: "A mature approach to affection, boundaries and emotional understanding.",
    yesno: 1
  },
  King: {
    meaning: "Leadership, responsibility, control, mastery and mature decision-making.",
    reversed: "Poor judgement, emotional unavailability, control or unwillingness to take responsibility.",
    love: "Commitment, mature intentions or a person who needs to demonstrate reliability.",
    yesno: 1
  }
};

/* Build the complete 78-card deck. */
const MINOR_RANKS = Object.keys(RANKS);
const SUIT_NAMES = Object.keys(SUITS);

const DECK = [
  ...MAJOR_ARCANA.map(card => ({
    ...card,
    type: "Major Arcana",
    suit: null,
    rank: null
  })),
  ...SUIT_NAMES.flatMap(suit =>
    MINOR_RANKS.map(rank => ({
      name: `${rank} of ${suit}`,
      symbol: SUITS[suit].symbol,
      type: "Minor Arcana",
      suit,
      rank,
      upright: `${RANKS[rank].meaning} In the suit of ${suit}, this is expressed through ${SUITS[suit].theme}.`,
      reversed: `${RANKS[rank].reversed} In the suit of ${suit}, this difficulty is expressed through ${SUITS[suit].theme}.`,
      love: RANKS[rank].love + " " + SUITS[suit].love,
      feelings: SUITS[suit].feelings,
      action: SUITS[suit].action,
      advice: "Look at the practical situation as well as the emotional one. This card asks you to recognise the pattern and respond consciously.",
      yesno: RANKS[rank].yesno,
      timing: SUITS[suit].timing
    }))
  )
];

/* =========================================================
   3. READING POSITIONS
========================================================= */

const POSITION_SETS = {
  "no-contact": [
    "The current energy of the connection",
    "Your energy in this situation",
    "The other person's energy",
    "What may be beneath the silence",
    "What is creating distance or preventing contact",
    "What may happen next",
    "The likely direction of communication",
    "Your guidance"
  ],
  "both-energies": [
    "Your current energy",
    "Your feelings and emotional position",
    "The other person's current energy",
    "Their possible emotional position",
    "The energy between you",
    "What is unspoken or unresolved",
    "What may develop next",
    "The likely direction of the connection"
  ],
  love: [
    "The current relationship energy",
    "Your emotional position",
    "The other person's possible position",
    "What connects you",
    "What challenges the connection",
    "What may develop next",
    "The likely direction",
    "Your guidance"
  ],
  timing: [
    "The current situation",
    "What is delaying or influencing events",
    "What needs to change",
    "The next development",
    "The timing energy",
    "The likely outcome"
  ],
  next: [
    "What is happening now",
    "What is influencing the situation",
    "What is hidden or not yet obvious",
    "What is changing",
    "What comes next",
    "The likely direction",
    "Your guidance"
  ],
  general: [
    "Your current energy",
    "What is influencing your life",
    "What needs your attention",
    "What is developing",
    "An opportunity approaching",
    "A challenge to be aware of",
    "Your likely direction",
    "Your guidance"
  ],
  week: [
    "The overall energy of the next seven days",
    "What begins the week",
    "An important development",
    "Communication and relationships",
    "An unexpected influence",
    "How the week concludes",
    "Your guidance"
  ],
  fortnight: [
    "The current energy",
    "The first few days",
    "An emerging development",
    "Communication and relationships",
    "A turning point",
    "The second week's energy",
    "What may be resolved",
    "The overall direction"
  ],
  question: [
    "The situation surrounding your question",
    "What is influencing the answer",
    "What may be hidden",
    "What happens next",
    "The likely direction",
    "Your guidance"
  ]
};

/* =========================================================
   4. UTILITIES
========================================================= */

const $ = id => document.getElementById(id);

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function shuffleDeck() {
  const deck = [...DECK];

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  return deck;
}

function getReadingType() {
  return $("readingType").value;
}

function getQuestion() {
  return $("question").value.trim();
}

function getPositionSet(type, count) {
  const positions = POSITION_SETS[type] || POSITION_SETS.general;
  const result = [];

  for (let i = 0; i < count; i++) {
    result.push(positions[i] || `Additional influence ${i + 1}`);
  }

  return result;
}

function drawCards(count, positions) {
  const shuffled = shuffleDeck();

  return shuffled.slice(0, count).map((card, index) => ({
    ...card,
    reversed: Math.random() < 0.5,
    position: positions[index]
  }));
}

function cardMeaning(card) {
  return card.reversed ? card.reversedMeaning || card.reversedText || card.reversed : card.upright;
}

/* =========================================================
   5. QUESTION DETECTION
========================================================= */

function detectQuestionIntent(question, type) {
  const q = question.toLowerCase();

  if (type === "no-contact") return "contact";
  if (type === "both-energies") return "both";
  if (type === "timing") return "timing";
  if (type === "love") return "love";
  if (type === "next") return "future";
  if (type === "week" || type === "fortnight") return "future";

  if (/\b(when|what date|how soon|how long|timing|which day)\b/.test(q)) {
    return "timing";
  }

  if (/\b(contact|text|message|reach out|unblock|call|hear from|communication|speak again|talk again)\b/.test(q)) {
    return "contact";
  }

  if (/\b(feel|feelings|miss me|thinking about me|think of me|emotion|love me|attracted)\b/.test(q)) {
    return "feelings";
  }

  if (/\b(next|future|happen|coming|outcome|develop|turn out)\b/.test(q)) {
    return "future";
  }

  if (/\b(should i|advice|what do i do|what should|how can i)\b/.test(q)) {
    return "advice";
  }

  if (/\b(relationship|love|romance|girlfriend|partner|ex|connection)\b/.test(q)) {
    return "love";
  }

  if (/^(will|is|are|does|do|can|could|would|should)\b/.test(q)) {
    return "yesno";
  }

  return "general";
}

/* =========================================================
   6. YES / NO INTERPRETATION
========================================================= */

function getCardPolarity(card) {
  let score;

  if (card.type === "Major Arcana") {
    score = card.yesno;
  } else {
    score = RANKS[card.rank].yesno;
  }

  if (card.suit === "Swords" && ["Five", "Seven", "Nine", "Ten"].includes(card.rank)) {
    score -= 1;
  }

  if (card.reversed) score -= 1;

  return Math.max(-1, Math.min(1, score));
}

function getYesNoAnswer(cards) {
  const score = cards.reduce((total, card) => total + getCardPolarity(card), 0);
  const average = score / cards.length;

  if (average >= 0.35) {
    return {
      label: "YES — the reading leans positive",
      explanation: "The balance of cards supports the possibility of this happening. There are encouraging signs, although the cards do not guarantee another person's choices or future behaviour."
    };
  }

  if (average <= -0.35) {
    return {
      label: "NO — the reading leans negative",
      explanation: "The cards suggest resistance, obstacles or an outcome that is not currently moving in the direction you want. This is a reading of the present energy, not a permanent verdict."
    };
  }

  return {
    label: "UNCERTAIN — the situation is conditional",
    explanation: "The cards are mixed. There may be potential, but the outcome depends on a decision, a change in behaviour or circumstances that have not settled yet."
  };
}

/* =========================================================
   7. CARD INTERPRETATION
========================================================= */

function getMeaningForCard(card, intent) {
  if (card.type === "Major Arcana") {
    if (intent === "feelings" || intent === "both") return card.feelings;
    if (intent === "contact") return card.action;
    if (intent === "love") return card.love;
    if (intent === "advice") return card.advice;
    return card.reversed ? card.reversed : card.upright;
  }

  const suit = SUITS[card.suit];
  const rank = RANKS[card.rank];

  if (intent === "feelings" || intent === "both") {
    return `${rank.love} ${suit.feelings}`;
  }

  if (intent === "contact") {
    return `${rank.meaning} ${suit.action}`;
  }

  if (intent === "love") {
    return `${rank.love} ${suit.love}`;
  }

  if (intent === "advice") {
    return card.advice;
  }

  return card.reversed ? card.reversed : card.upright;
}

function getReversedMeaning(card, intent) {
  if (!card.reversed) return "";

  if (card.type === "Major Arcana") {
    return card.reversed;
  }

  const rank = RANKS[card.rank];

  return `${rank.reversed} The ${card.suit} energy is blocked, delayed or expressed less constructively.`;
}

function renderCards(cards) {
  $("cardsContainer").innerHTML = cards.map((card, index) => `
    <article class="drawn-card">
      <div class="card-position">${index + 1}. ${escapeHTML(card.position)}</div>
      <div class="card-symbol">${card.symbol}</div>
      <div class="card-name">${escapeHTML(card.name)}</div>
      <div class="orientation">${card.reversed ? "REVERSED" : "UPRIGHT"}</div>
    </article>
  `).join("");
}

function renderIndividualInterpretations(cards, intent, question) {
  $("cardInterpretations").innerHTML = cards.map((card, index) => {
    const meaning = getMeaningForCard(card, intent);
    const reversed = getReversedMeaning(card, intent);

    let context = "";

    if (card.position.toLowerCase().includes("other person")) {
      context = "In this position, the card symbolically describes the other person's side of the situation. It cannot verify their private thoughts or feelings.";
    } else if (card.position.toLowerCase().includes("your")) {
      context = "This position brings the focus back to your own emotional experience, choices and needs.";
    } else if (card.position.toLowerCase().includes("silence")) {
      context = "This position examines the silence itself. It can suggest possible dynamics, but it cannot establish the other person's actual reason for not communicating.";
    } else {
      context = `Placed in the position of "${card.position}", this card describes how its themes may be operating in your reading.`;
    }

    return `
      <article class="card-explanation">
        <div class="card-meta">CARD ${index + 1} · ${escapeHTML(card.position)}</div>
        <h3>${card.symbol} ${escapeHTML(card.name)} ${card.reversed ? "— Reversed" : "— Upright"}</h3>
        <p><strong>Core meaning:</strong> ${escapeHTML(card.reversed ? card.reversed : card.upright)}</p>
        <p><strong>In your reading:</strong> ${escapeHTML(meaning)}</p>
        ${reversed ? `<p><strong>Reversed influence:</strong> ${escapeHTML(reversed)}</p>` : ""}
        <p><strong>Why this matters here:</strong> ${escapeHTML(context)}</p>
      </article>
    `;
  }).join("");
}

/* =========================================================
   8. CONNECTED STORY INTERPRETATION
========================================================= */

function getCardStory(card, intent) {
  const meaning = getMeaningForCard(card, intent);

  if (card.reversed) {
    return `${card.name} appears reversed here. Its energy may be blocked, delayed, internalised or expressed in a less constructive way. ${meaning}`;
  }

  return `${card.name} appears upright here, bringing its themes into the situation. ${meaning}`;
}

function getSequenceInterpretation(cards, intent) {
  const first = cards[0];
  const middle = cards[Math.floor(cards.length / 2)];
  const last = cards[cards.length - 1];

  return `
    <p>The story begins with <strong>${escapeHTML(first.name)}${first.reversed ? " reversed" : ""}</strong>. 
    This establishes the starting energy: ${escapeHTML(getMeaningForCard(first, intent))}</p>

    <p>As the spread develops, <strong>${escapeHTML(middle.name)}${middle.reversed ? " reversed" : ""}</strong> 
    introduces another layer. This is important because it shows how the initial situation may be changing, 
    or what is complicating the path forward.</p>

    <p>The reading concludes with <strong>${escapeHTML(last.name)}${last.reversed ? " reversed" : ""}</strong>. 
    This is the direction the spread points toward if the current pattern continues: 
    ${escapeHTML(getMeaningForCard(last, intent))}</p>
  `;
}

function buildStory(cards, intent, question, type) {
  const names = cards.map(c => c.name).join(", ");
  const first = cards[0];
  const last = cards[cards.length - 1];
  const middle = cards[Math.floor(cards.length / 2)];

  let sections = [];

  sections.push({
    title: "1. What is happening right now",
    text: `The opening card is ${first.name}${first.reversed ? " reversed" : ""}. 
    ${getCardStory(first, intent)} This is the foundation of the reading. 
    It describes the atmosphere surrounding your question rather than giving an isolated prediction. 
    The central issue appears to be ${first.type === "Major Arcana" ? first.upright : SUITS[first.suit].theme}.`
  });

  sections.push({
    title: "2. What is happening beneath the surface",
    text: `${middle.name}${middle.reversed ? " reversed" : ""} adds an important underlying influence. 
    ${getCardStory(middle, intent)} This can point to a factor that is not immediately obvious: 
    hesitation, competing priorities, unspoken concerns or a need for a different approach. 
    It is a symbolic possibility, not proof of what another person is privately thinking.`
  });

  if (intent === "contact") {
    sections.push({
      title: "3. Understanding the silence",
      text: `The spread needs to be read as a picture of distance and communication, not as confirmation 
      of someone's private intentions. ${getCardStory(cards[Math.min(2, cards.length - 1)], intent)} 
      Look at whether the cards show withdrawal, indecision, emotional restraint or actual movement. 
      Those are very different situations. Silence by itself does not establish that someone is planning to return.`
    });

    sections.push({
      title: "4. Is communication approaching?",
      text: `The later cards show the direction of the situation. ${getCardStory(last, "contact")} 
      If this energy manifests constructively, communication could look like a tentative message, 
      an attempt to reopen a conversation or a more direct discussion. The spread cannot promise that 
      a message will arrive, but it can describe whether the symbolic energy favours movement or continued distance.`
    });
  } else if (intent === "feelings" || intent === "both") {
    sections.push({
      title: "3. The emotional dynamic",
      text: `${getCardStory(cards[Math.min(2, cards.length - 1)], "feelings")} 
      This position explores the emotional theme represented in the cards. 
      It should not be treated as direct access to another person's mind. 
      The more useful question is whether the emotional pattern shown here is matched by real-world behaviour.`
    });

    sections.push({
      title: "4. How the situation may develop",
      text: `${getCardStory(last, "love")} The later energy suggests how the dynamic could evolve. 
      Look for whether the spread moves toward openness, cooperation, distance or a necessary decision.`
    });
  } else {
    sections.push({
      title: "3. What is beginning to change",
      text: `${getCardStory(cards[Math.min(2, cards.length - 1)], intent)} 
      This card introduces the next layer of the story. It may represent a shift in priorities, 
      an opportunity, an obstacle or a decision that changes how the situation develops.`
    });

    sections.push({
      title: "4. What is coming next",
      text: `${getCardStory(last, intent)} This is the direction indicated by the final card. 
      It is best understood as the likely trajectory if the present circumstances and choices continue, 
      rather than an unavoidable future.`
    });
  }

  sections.push({
    title: "5. How the cards connect",
    text: getSequenceInterpretation(cards, intent)
  });

  sections.push({
    title: "6. The blunt conclusion",
    text: `The strongest message in this spread is the relationship between ${first.name}, 
    ${middle.name} and ${last.name}. The reading does not suggest that every possibility is equally likely: 
    it highlights the themes that dominate the situation. The most important thing is to distinguish 
    genuine movement from wishful thinking, and potential from demonstrated effort.`
  });

  sections.push({
    title: "7. What you should do",
    text: `Do not make your entire next move depend on an outcome you cannot control. 
    Take the message of the cards as a prompt to decide what you need, what boundaries matter, 
    and what evidence would actually show that the situation is improving.`
  });

  return sections.map(section => `
    <article class="story-section">
      <h3>${escapeHTML(section.title)}</h3>
      ${section.text}
    </article>
  `).join("");
}

/* =========================================================
   9. DIRECTLY ANSWER THE USER'S QUESTION
========================================================= */

function buildDirectAnswer(cards, intent, question) {
  const answer = getYesNoAnswer(cards);

  if (intent === "contact") {
    return `
      <h3>Will communication happen?</h3>
      <p><strong>${answer.label}</strong></p>
      <p>${escapeHTML(answer.explanation)}</p>
      <p>This spread is focused on the communication dynamic: whether there are signs of movement, 
      what may be delaying it and what kind of interaction the cards symbolically suggest. 
      It cannot guarantee that a particular person will contact you.</p>
    `;
  }

  if (intent === "timing") {
    return `
      <h3>Timing answer</h3>
      <p>The cards suggest that timing is influenced by the development of the situation itself. 
      Read the timing section below for the symbolic pace indicated by the spread.</p>
    `;
  }

  if (intent === "feelings") {
    return `
      <h3>What do the cards suggest about the feelings involved?</h3>
      <p>${escapeHTML(getMeaningForCard(cards[0], "feelings"))}</p>
      <p>The spread describes emotional themes and possibilities, not verified access to another person's thoughts.</p>
    `;
  }

  if (intent === "advice") {
    return `
      <h3>What should you do?</h3>
      <p>${escapeHTML(getMeaningForCard(cards[cards.length - 1], "advice"))}</p>
    `;
  }

  if (intent === "yesno") {
    return `
      <h3>${answer.label}</h3>
      <p>${escapeHTML(answer.explanation)}</p>
    `;
  }

  if (intent === "future") {
    return `
      <h3>What is coming next?</h3>
      <p>${escapeHTML(getMeaningForCard(cards[cards.length - 1], "future"))}</p>
      <p>${escapeHTML(answer.explanation)}</p>
    `;
  }

  return `
    <h3>The central answer</h3>
    <p>${escapeHTML(getMeaningForCard(cards[0], intent))}</p>
    <p>The overall direction is shaped by ${escapeHTML(cards.map(c => c.name).join(", "))}. 
    Read the full interpretation below to see how these themes develop together.</p>
  `;
}

/* =========================================================
   10. TIMING INTERPRETATION
========================================================= */

function buildTiming(cards) {
  const timingCards = cards.filter(card =>
    ["Wands", "Cups", "Swords", "Pentacles"].includes(card.suit) ||
    ["Wheel of Fortune", "The Chariot", "The Hanged Man", "Temperance",
      "The Hermit", "The Sun", "The Moon"].includes(card.name)
  );

  const details = timingCards.slice(0, 4).map(card => {
    let timing = card.timing || SUITS[card.suit]?.timing || "Timing depends on how the situation develops.";

    return `
      <p><strong>${escapeHTML(card.name)}${card.reversed ? " reversed" : ""}:</strong>
      ${escapeHTML(timing)}</p>
    `;
  }).join("");

  const fast = cards.filter(c => c.suit === "Swords" || c.suit === "Wands").length;
  const slow = cards.filter(c => c.suit === "Pentacles" || c.name === "The Hermit" || c.name === "The Hanged Man").length;

  let pace = "The timing is mixed. The cards do not establish a dependable date.";
  if (fast > slow + 1) pace = "The spread has a faster-moving quality, suggesting that developments may unfold relatively quickly if someone takes action.";
  if (slow > fast + 1) pace = "The spread has a slower quality. Patience, practical circumstances or a change in perspective may be needed before progress.";
  if (cards.some(c => c.name === "The Hanged Man" || c.name === "The Hermit")) {
    pace += " The presence of a pause or withdrawal card cautions against expecting immediate movement.";
  }

  return `
    <div class="timing-note">
      <h3>Overall pace</h3>
      <p>${escapeHTML(pace)}</p>
      <h3>Timing clues from your cards</h3>
      ${details || "<p>No strong timing indicators appeared in this spread.</p>"}
      <p><em>These are traditional symbolic associations, not reliable calendar predictions.</em></p>
    </div>
  `;
}

/* =========================================================
   11. SAVE, COPY AND HISTORY
========================================================= */

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveHistory(reading) {
  const history = getHistory();
  history.unshift(reading);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 30)));
  renderHistory();
}

function renderHistory() {
  const history = getHistory();

  if (!history.length) {
    $("historyContainer").textContent = "No saved readings yet.";
    return;
  }

  $("historyContainer").innerHTML = history.map((item, index) => `
    <article class="history-item">
      <strong>${escapeHTML(item.title)}</strong>
      <p>${escapeHTML(item.question || "No question entered")}</p>
      <small>${escapeHTML(item.date)}</small>
      <button class="secondary" data-history-index="${index}">View</button>
    </article>
  `).join("");

  $("historyContainer").querySelectorAll("[data-history-index]").forEach(button => {
    button.addEventListener("click", () => {
      const reading = getHistory()[Number(button.dataset.historyIndex)];
      if (reading) restoreReading(reading);
    });
  });
}

function restoreReading(reading) {
  currentReading = reading;

  $("readingResults").classList.remove("hidden");
  $("readingTitle").textContent = reading.title;
  $("questionEcho").textContent = reading.question || "General reading";

  renderCards(reading.cards);
  $("directAnswer").innerHTML = reading.directAnswer;
  $("storyNarrative").innerHTML = reading.story;
  $("cardInterpretations").innerHTML = reading.interpretations;
  $("timing").innerHTML = reading.timing;
  $("clarifierContainer").innerHTML = reading.clarifier || "";

  $("readingResults").scrollIntoView({ behavior: "smooth" });
}

function getReadingText() {
  if (!currentReading) return "";

  const temporary = document.createElement("div");
  temporary.innerHTML = `
    ${currentReading.directAnswer}
    ${currentReading.story}
    ${currentReading.interpretations}
    ${currentReading.timing}
  `;

  return `${currentReading.title}
Question: ${currentReading.question || "General reading"}

Cards: ${currentReading.cards.map(c => `${c.name} (${c.reversed ? "Reversed" : "Upright"})`).join(", ")}

${temporary.innerText}`;
}

/* =========================================================
   12. MAIN READING FUNCTION
========================================================= */

let currentReading = null;
let lastClarifier = null;

function createReading() {
  const type = getReadingType();
  const question = getQuestion();
  const count = Number($("cardCount").value);
  const positions = getPositionSet(type, count);
  const cards = drawCards(count, positions);
  const intent = detectQuestionIntent(question, type);

  const title = $("readingType").selectedOptions[0].textContent;

  const reading = {
    title,
    type,
    question,
    date: new Date().toLocaleString(),
    cards,
    directAnswer: buildDirectAnswer(cards, intent, question),
    story: buildStory(cards, intent, question, type),
    interpretations: "",
    timing: "",
    clarifier: ""
  };

  currentReading = reading;
  lastClarifier = null;

  reading.interpretations = cards.map((card, index) => {
    const meaning = getMeaningForCard(card, intent);
    const reversed = getReversedMeaning(card, intent);

    return `
      <article class="card-explanation">
        <div class="card-meta">CARD ${index + 1} · ${escapeHTML(card.position)}</div>
        <h3>${card.symbol} ${escapeHTML(card.name)} — ${card.reversed ? "Reversed" : "Upright"}</h3>
        <p><strong>Traditional meaning:</strong> ${escapeHTML(card.reversed ? card.reversed : card.upright)}</p>
        <p><strong>Interpretation for this question:</strong> ${escapeHTML(meaning)}</p>
        ${reversed ? `<p><strong>Reversed influence:</strong> ${escapeHTML(reversed)}</p>` : ""}
        <p><strong>Position:</strong> ${escapeHTML(card.position)}. 
        This is how the card's themes apply to this particular part of the spread.</p>
      </article>
    `;
  }).join("");

  reading.timing = buildTiming(cards);

  $("readingResults").classList.remove("hidden");
  $("readingTitle").textContent = title;
  $("questionEcho").textContent = question ? `Your question: "${question}"` : "Your general reading";

  renderCards(cards);
  $("directAnswer").innerHTML = reading.directAnswer;
  $("storyNarrative").innerHTML = reading.story;
  $("cardInterpretations").innerHTML = reading.interpretations;
  $("timing").innerHTML = reading.timing;
  $("clarifierContainer").innerHTML = "";

  $("readingResults").scrollIntoView({ behavior: "smooth" });
}

/* =========================================================
   13. CLARIFYING CARD
========================================================= */

function drawClarifier() {
  if (!currentReading) {
    alert("Draw a reading first.");
    return;
  }

  const used = new Set(currentReading.cards.map(c => c.name));
  const available = DECK.filter(c => !used.has(c.name));
  const card = {
    ...available[Math.floor(Math.random() * available.length)],
    reversed: Math.random() < 0.5,
    position: "Clarifying influence"
  };

  lastClarifier = card;

  const intent = detectQuestionIntent(currentReading.question, currentReading.type);
  const meaning = getMeaningForCard(card, intent);

  const html = `
    <article class="card-explanation">
      <div class="card-meta">CLARIFYING CARD</div>
      <h3>${card.symbol} ${escapeHTML(card.name)} — ${card.reversed ? "Reversed" : "Upright"}</h3>
      <p><strong>What it adds:</strong> ${escapeHTML(meaning)}</p>
      <p><strong>How it clarifies the original reading:</strong> 
      This card adds another layer to the existing spread. It should be read alongside the original cards, 
      not as a replacement for them.</p>
    </article>
  `;

  currentReading.clarifier = html;
  $("clarifierContainer").innerHTML = html;
}

/* =========================================================
   14. BUTTON EVENTS
========================================================= */

$("drawButton").addEventListener("click", createReading);

$("shuffleButton").addEventListener("click", () => {
  shuffleDeck();
  $("shuffleButton").textContent = "✧ Deck Shuffled ✧";
  setTimeout(() => {
    $("shuffleButton").textContent = "Shuffle Deck";
  }, 1300);
});

$("clarifierButton").addEventListener("click", drawClarifier);

$("copyButton").addEventListener("click", async () => {
  if (!currentReading) return alert("Draw a reading first.");

  try {
    await navigator.clipboard.writeText(getReadingText());
    $("copyButton").textContent = "Copied!";
    setTimeout(() => $("copyButton").textContent = "Copy Reading", 1500);
  } catch {
    alert("Copying is unavailable in this browser. Try selecting and copying the reading manually.");
  }
});

$("saveButton").addEventListener("click", () => {
  if (!currentReading) return alert("Draw a reading first.");

  saveHistory({
    ...currentReading,
    cards: currentReading.cards.map(card => ({ ...card }))
  });

  $("saveButton").textContent = "Saved!";
  setTimeout(() => $("saveButton").textContent = "Save Reading", 1500);
});

$("newReadingButton").addEventListener("click", () => {
  $("readingResults").classList.add("hidden");
  $("question").focus();
  currentReading = null;
  lastClarifier = null;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

$("clearHistoryButton").addEventListener("click", () => {
  if (!confirm("Delete all saved readings from this browser?")) return;

  localStorage.removeItem(STORAGE_KEY);
  renderHistory();
});

/* =========================================================
   15. INITIALISE
========================================================= */

renderHistory();

console.log("The Tarot Room is ready.");
console.log(`Loaded ${DECK.length} tarot cards.`);
