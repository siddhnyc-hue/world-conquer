const map = document.querySelector("#map");
const week = document.querySelector("#week");
const nextEconomy = document.querySelector("#nextEconomy");
const loginPanel = document.querySelector("#loginPanel");
const loginEmail = document.querySelector("#loginEmail");
const loginPassword = document.querySelector("#loginPassword");
const loginButton = document.querySelector("#loginButton");
const loginNote = document.querySelector("#loginNote");
const passwordPanel = document.querySelector("#passwordPanel");
const currentPassword = document.querySelector("#currentPassword");
const newPassword = document.querySelector("#newPassword");
const changePasswordButton = document.querySelector("#changePasswordButton");
const passwordHint = document.querySelector("#passwordHint");
const identity = document.querySelector("#identity");
const stats = document.querySelector("#stats");
const dashboardGlobePreview = document.querySelector("#dashboardGlobePreview");
const dashboardOnlinePlayers = document.querySelector("#dashboardOnlinePlayers");
const countryGrid = document.querySelector("#countryGrid");
const economyTable = document.querySelector("#economyTable");
const messages = document.querySelector("#messages");
const speechText = document.querySelector("#speechText");
const countryControls = document.querySelector(".controls");
const announcementControls = document.querySelector(".diplomacy");
const hint = document.querySelector("#hint");
const adminHint = document.querySelector("#adminHint");
const adminAiQuestion = document.querySelector("#adminAiQuestion");
const adminAiButton = document.querySelector("#adminAiButton");
const adminAiAdvice = document.querySelector("#adminAiAdvice");
const adminCountry = document.querySelector("#adminCountry");
const adminLeader = document.querySelector("#adminLeader");
const adminEmail = document.querySelector("#adminEmail");
const adminPassword = document.querySelector("#adminPassword");
const adminController = document.querySelector("#adminController");
const npcStrategy = document.querySelector("#npcStrategy");
const writerPermission = document.querySelector("#writerPermission");
const statEditor = document.querySelector("#statEditor");
const profileList = document.querySelector("#profileList");
const unionGrid = document.querySelector("#unionGrid");
const unionTitle = document.querySelector("#unionTitle");
const unionImage = document.querySelector("#unionImage");
const unionLeader = document.querySelector("#unionLeader");
const unionContribution = document.querySelector("#unionContribution");
const unionEnemies = document.querySelector("#unionEnemies");
const unionDescription = document.querySelector("#unionDescription");
const resolutionTitle = document.querySelector("#resolutionTitle");
const resolutionBody = document.querySelector("#resolutionBody");
const resolutions = document.querySelector("#resolutions");
const diplomacyTarget = document.querySelector("#diplomacyTarget");
const relationshipTypeLabel = document.querySelector("#relationshipTypeLabel");
const relationshipType = document.querySelector("#relationshipType");
const diplomacyTitle = document.querySelector("#diplomacyTitle");
const diplomacyTerms = document.querySelector("#diplomacyTerms");
const diplomacyHint = document.querySelector("#diplomacyHint");
const submitDiplomacy = document.querySelector("#submitDiplomacy");
const diplomacyComposer = submitDiplomacy.closest(".panel");
const diplomacyFormTitle = document.querySelector("#diplomacyFormTitle");
const diplomacyFormSubcopy = document.querySelector("#diplomacyFormSubcopy");
const diplomacyNoteBox = document.querySelector("#diplomacyNoteBox");
const diplomacyList = document.querySelector("#diplomacyList");
const diplomacyAdminList = document.querySelector("#diplomacyAdminList");
const unDiplomacyNote = document.querySelector("#unDiplomacyNote");
const pendingDiplomacyCount = document.querySelector("#pendingDiplomacyCount");
const newCountryName = document.querySelector("#newCountryName");
const newGovernment = document.querySelector("#newGovernment");
const newCountryColor = document.querySelector("#newCountryColor");
const newCountryEmail = document.querySelector("#newCountryEmail");
const newCountryLeader = document.querySelector("#newCountryLeader");
const newCountryPassword = document.querySelector("#newCountryPassword");
const newCountryController = document.querySelector("#newCountryController");
const newCountryNpcStrategy = document.querySelector("#newCountryNpcStrategy");
const newCountryWriterPermission = document.querySelector("#newCountryWriterPermission");
const newGdp = document.querySelector("#newGdp");
const newPopulation = document.querySelector("#newPopulation");
const newLat = document.querySelector("#newLat");
const newLon = document.querySelector("#newLon");
const articles = document.querySelector("#articles");
const globeLead = document.querySelector("#globeLead");
const articleComposer = document.querySelector("#articleComposer");
const articleTitle = document.querySelector("#articleTitle");
const articleBody = document.querySelector("#articleBody");
const articleHint = document.querySelector("#articleHint");
const publishArticle = document.querySelector("#publishArticle");
const articleImageUrl = document.querySelector("#articleImageUrl");
const articleUpload = document.querySelector("#articleUpload");
const uploadImageButton = document.querySelector("#uploadImageButton");
const articleBreaking = document.querySelector("#articleBreaking");
const improveArticle = document.querySelector("#improveArticle");
const checkArticle = document.querySelector("#checkArticle");
const writingCount = document.querySelector("#writingCount");
const proofingText = document.querySelector("#proofingText");
const searchInput = document.querySelector("#searchInput");
const searchResults = document.querySelector("#searchResults");
const ownerButton = document.querySelector("#ownerButton");
const logoutButton = document.querySelector("#logoutButton");
const appLayout = document.querySelector("#appLayout");
const sidebarIdentity = document.querySelector("#sidebarIdentity");
const playersList = document.querySelector("#playersList");
const chatLog = document.querySelector("#chatLog");
const chatInput = document.querySelector("#chatInput");
const sendChat = document.querySelector("#sendChat");
const chatHint = document.querySelector("#chatHint");
const profileAvatar = document.querySelector("#profileAvatar");
const profileName = document.querySelector("#profileName");
const profileMeta = document.querySelector("#profileMeta");
const profileNameInput = document.querySelector("#profileNameInput");
const profileImageInput = document.querySelector("#profileImageInput");
const saveProfile = document.querySelector("#saveProfile");
const profileHint = document.querySelector("#profileHint");
const themeSelect = document.querySelector("#themeSelect");
const saveSettings = document.querySelector("#saveSettings");
const settingsHint = document.querySelector("#settingsHint");
const directPlayerSelect = document.querySelector("#directPlayerSelect");
const directChatLog = document.querySelector("#directChatLog");
const directChatInput = document.querySelector("#directChatInput");
const sendDirectChat = document.querySelector("#sendDirectChat");
const directChatHint = document.querySelector("#directChatHint");
const cancelArticleEdit = document.querySelector("#cancelArticleEdit");

let state = null;
let selectedCountryId = "bharat";
let playerId = localStorage.getItem("worldConquerPlayerId") || "";
let activeView = "dashboard";
let activeDiplomacyTool = "troops";
let editingArticleId = "";
let selectedDirectPlayerId = "";
let unreadCounts = JSON.parse(localStorage.getItem("worldConquerUnreadCounts") || "{}");
let lastActivity = null;

const number = new Intl.NumberFormat();
const money = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 });

const statFields = [
  ["gdp", "GDP $T"],
  ["population", "Population M"],
  ["growth", "Annual Growth %"],
  ["inflation", "Inflation %"],
  ["unemployment", "Unemployment %"],
  ["stability", "Stability %"],
  ["army", "Army M"],
  ["treasury", "Treasury $T"],
  ["debt", "Debt $T"],
  ["taxRate", "Tax Rate %"],
  ["poverty", "Poverty %"],
  ["literacy", "Literacy %"],
  ["industry", "Industry"],
  ["infrastructure", "Infrastructure"],
  ["healthcare", "Healthcare"],
  ["qualityOfLife", "Quality of Life"],
  ["tradeBalance", "Trade Balance $B"],
  ["tech", "Technology"],
  ["populationGrowth", "Population Growth %"],
  ["reserve", "Reserve K"],
  ["nukes", "Nukes"],
  ["armyTier", "Army Tier"],
  ["navyTier", "Navy Tier"],
  ["airForceTier", "Air Force Tier"],
  ["armyTierUnlocked", "Army Tier Unlocked"],
  ["navyTierUnlocked", "Navy Tier Unlocked"],
  ["airForceTierUnlocked", "Air Tier Unlocked"]
];

const diplomacyTools = {
  troops: {
    title: "Order Troops",
    subcopy: "Orders cost treasury money and arrive after the next weekly update.",
    titlePlaceholder: "Order 250K troops",
    placeholder: "e.g., Order 250 for 250K troops. Include where they should be stationed and why the UN should approve it.",
    note: "Cost: about $12B per 100K troops. UN approval required before payment.",
    target: false
  },
  research: {
    title: "Research Program",
    subcopy: "Research costs treasury money and takes multiple in-game weeks to complete.",
    titlePlaceholder: "Research navy tier 1",
    placeholder: "e.g., Start navy tier 1 research for coastal defense. Mention army, navy, or air and the tier you want.",
    note: "Tier 1 costs $75T, tier 2 costs $125T, tier 3 costs $175T. Higher tiers require UN unlock.",
    target: false
  },
  nuclear: {
    title: "Nuclear Capability Request",
    subcopy: "Nuclear development and use is heavily restricted by the UN.",
    titlePlaceholder: "Nuclear safeguards request",
    placeholder: "e.g., Request one nuclear research program with inspection rules, safety limits, and a defensive purpose.",
    note: "Nuclear requests require explicit UN approval.",
    target: false
  },
  loan: {
    title: "Request Loan",
    subcopy: "Ask only the United Nations for financing.",
    titlePlaceholder: "UN loan request",
    placeholder: "e.g., Request $50T from the United Nations, repay by week 8 with 10% interest.",
    note: "Loans can only go to the UN and do not activate until approved.",
    target: false
  },
  alliance: {
    title: "Alliance / War / Peace",
    subcopy: "Create alliances, declare war, sign peace, or form non-aggression pacts.",
    titlePlaceholder: "Diplomacy request",
    placeholder: "Write the exact terms for the selected diplomacy type.",
    note: "All military diplomacy requires UN review.",
    target: true
  },
  orders: {
    title: "Strategic Orders",
    subcopy: "Submit special national orders that affect your country or foreign policy.",
    titlePlaceholder: "Strategic national order",
    placeholder: "e.g., Fortify the northern border, spend $20T from treasury, and raise stability through emergency planning.",
    note: "Orders are queued until UN approval.",
    target: false
  }
};

const relationshipExamples = {
  alliance: {
    title: "Mutual defense alliance",
    terms: "e.g., Mutual defense pact with shared intelligence, trade access, and a 3-week review period."
  },
  war: {
    title: "Declare war",
    terms: "e.g., Declare war because of a border attack. List objectives, limits, troop goals, and requested UN review."
  },
  peace: {
    title: "Peace treaty",
    terms: "e.g., Peace treaty with a land freeze, prisoner exchange, reparations, and no new attacks for 6 weeks."
  },
  trade: {
    title: "Trade agreement",
    terms: "e.g., 5-week food-for-energy trade deal with tariffs, weekly value, and cancellation rules."
  },
  aid: {
    title: "Send foreign aid",
    terms: "e.g., Send $10T in humanitarian aid and medical supplies with UN monitoring."
  },
  nonaggression: {
    title: "Non-aggression pact",
    terms: "e.g., 6-week non-aggression pact with border rules, no troop buildup, and UN verification."
  }
};

const continents = [
  "M67 162 L91 123 L126 104 L176 96 L219 112 L247 141 L235 170 L203 185 L185 215 L155 258 L112 279 L80 260 L61 224 L45 191 Z",
  "M218 284 L249 262 L292 270 L323 301 L337 349 L325 405 L291 469 L262 512 L234 461 L210 405 L195 342 Z",
  "M336 154 L371 122 L423 113 L475 124 L516 153 L507 184 L461 197 L428 215 L389 207 L349 186 Z",
  "M391 231 L438 214 L485 235 L518 281 L539 334 L522 397 L487 463 L443 416 L405 363 L380 298 Z",
  "M500 133 L560 91 L644 88 L724 111 L772 154 L741 188 L653 203 L573 196 L512 172 Z",
  "M548 242 L590 215 L647 218 L700 252 L724 291 L694 319 L626 327 L571 303 L531 270 Z",
  "M593 397 L650 374 L721 391 L765 428 L732 459 L658 469 L599 446 L568 423 Z",
  "M404 118 L421 97 L448 112 L439 140 Z",
  "M468 216 L493 203 L512 225 L494 245 Z",
  "M699 222 L718 211 L732 239 L718 268 L699 254 Z"
];

function ensureCountry(country) {
  country.reserve ??= 0;
  country.puppets ??= [];
  country.nukes ??= 0;
  country.armyTier ??= Math.max(1, Math.round((country.tech || 50) / 35));
  country.navyTier ??= country.territory > 35 ? 1 : 0;
  country.airForceTier ??= Math.max(1, Math.round((country.infrastructure || 50) / 45));
  country.researchProject ??= "";
  country.researchEndsWeek ??= 0;
  country.researchCost ??= 0;
  country.troopOrder ??= 0;
  country.troopOrderReadyWeek ??= 0;
  return country;
}

function countryName(id) {
  return state.countries[id]?.name || "";
}

function approvedRelations(countryId, type) {
  return state.diplomacy
    .filter((item) => item.status === "approved" && item.type === type && (item.fromCountryId === countryId || item.targetCountryId === countryId))
    .map((item) => countryName(item.fromCountryId === countryId ? item.targetCountryId : item.fromCountryId))
    .filter(Boolean);
}

function warEnemies(countryId) {
  return (state.wars || [])
    .filter((war) => war.status === "active" && (war.attackerId === countryId || war.defenderId === countryId))
    .map((war) => countryName(war.attackerId === countryId ? war.defenderId : war.attackerId))
    .filter(Boolean);
}

function listPreview(items) {
  if (!items?.length) return "-";
  if (items.length <= 2) return items.join(", ");
  return `${items.slice(0, 2).join(", ")} +${items.length - 2} more`;
}

function tierLabel(value) {
  return value > 0 ? `Tier ${value}` : "-";
}

function debtLabel(value) {
  return `${number.format(value)}T`;
}

function costLabel(item) {
  if (!item.cost) return "";
  if (item.type === "loan") return `UN loan: $${money.format(item.cost)}T`;
  return `Cost: $${money.format(item.cost)}T`;
}

function diplomacyRoute(item) {
  return item.targetCountryId ? state.countries[item.targetCountryId]?.name || "Unknown" : "United Nations";
}

function diplomacyStatusLabel(item) {
  if (item.status === "pending") return "under UN review";
  if (item.status === "approved") return "approved by UN";
  if (item.status === "rejected") return "denied by UN";
  return item.status;
}

function requestAmount(text, fallback = 100) {
  const match = String(text || "").match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : fallback;
}

function hasExplicitAmount(text = "") {
  return /(\d+(?:\.\d+)?)/.test(String(text || ""));
}

function clientResearchBranch(text = "") {
  const value = String(text || "").toLowerCase();
  if (value.includes("navy") || value.includes("naval") || value.includes("fleet")) return "navy";
  if (value.includes("air") || value.includes("airforce") || value.includes("air force") || value.includes("plane")) return "air";
  return "army";
}

function clientTierKey(branch) {
  if (branch === "navy") return "navyTier";
  if (branch === "air") return "airForceTier";
  return "armyTier";
}

function clientResearchTierCost(nextTier) {
  if (nextTier <= 3) return 75 + (nextTier - 1) * 50;
  return 175 + (nextTier - 3) * 75;
}

function currentDiplomacyType() {
  return activeDiplomacyTool === "alliance" ? relationshipType.value : activeDiplomacyTool;
}

function estimatedDiplomacyCost(type = currentDiplomacyType()) {
  const terms = diplomacyTerms.value;
  const title = diplomacyTitle.value || diplomacyTools[activeDiplomacyTool]?.title || "";
  const country = myCountry();
  if (type === "troops") return Math.round(Math.max(0.01, requestAmount(terms) * 0.00012) * 100) / 100;
  if (type === "research") {
    const branch = clientResearchBranch(`${title} ${terms}`);
    const nextTier = (country?.[clientTierKey(branch)] || 0) + 1;
    return clientResearchTierCost(nextTier);
  }
  if (type === "nuclear") return Math.max(80, Math.ceil(requestAmount(terms, 80)));
  if (type === "aid" || type === "loan") return Math.max(1, Math.ceil(requestAmount(terms, 10)));
  if (type === "orders" && hasExplicitAmount(terms)) return Math.max(0, Math.round(requestAmount(terms, 0) * 100) / 100);
  return 0;
}

function updateSubmitCostLabel() {
  const type = currentDiplomacyType();
  const cost = estimatedDiplomacyCost(type);
  if (type === "loan") {
    submitDiplomacy.textContent = `Submit UN Loan Request: $${money.format(cost)}T`;
  } else if (cost > 0) {
    submitDiplomacy.textContent = `Submit for UN Approval: Pay $${money.format(cost)}T`;
  } else {
    submitDiplomacy.textContent = "Submit for UN Approval";
  }
}

function myPlayer() {
  return state?.players?.[playerId];
}

function myProfile() {
  const player = myPlayer();
  return player?.email ? state.playerProfiles[player.email] : null;
}

function myCountry() {
  const player = myPlayer();
  return player?.countryId && state.countries[player.countryId] ? ensureCountry(state.countries[player.countryId]) : selectedCountry();
}

function selectedCountry() {
  return ensureCountry(state.countries[selectedCountryId] || state.countries.bharat || Object.values(state.countries)[0]);
}

function isAdmin() {
  return myPlayer()?.role === "admin" || myPlayer()?.role === "un" || playerId === "owner";
}

function canWrite() {
  const player = myPlayer();
  return player?.canWriteArticles || player?.role === "admin";
}

function initials(name = "") {
  return String(name || "U")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";
}

function formatMoneyChange(value) {
  const amount = Number(value || 0);
  const sign = amount >= 0 ? "+" : "-";
  const absolute = Math.abs(amount);
  if (absolute >= 1) return `${sign}$${money.format(absolute)}T`;
  if (absolute >= 0.001) return `${sign}$${money.format(absolute * 1000)}B`;
  return `${sign}$${money.format(absolute * 1000000)}M`;
}

function applyTheme() {
  const savedTheme = localStorage.getItem("worldConquerTheme") || "light";
  const theme = myProfile()?.theme || savedTheme;
  document.body.dataset.theme = theme;
  if (themeSelect) themeSelect.value = theme;
}

function saveUnreadCounts() {
  localStorage.setItem("worldConquerUnreadCounts", JSON.stringify(unreadCounts));
}

function sortedItems(collection) {
  return Object.values(collection || {}).sort((a, b) => String(a.id || a.email || "").localeCompare(String(b.id || b.email || "")));
}

function tabActivity(snapshot) {
  if (!snapshot) return {};
  const countries = sortedItems(snapshot.countries);
  const profiles = sortedItems(snapshot.playerProfiles);
  const players = sortedItems(snapshot.players);
  const diplomacy = snapshot.diplomacy || [];
  const wars = snapshot.wars || [];
  const articlesList = snapshot.articles || [];
  const unionsList = snapshot.unions || [];
  const chat = snapshot.chat || [];
  const directChats = snapshot.directChats || [];
  const messagesList = snapshot.messages || [];
  const countrySummary = countries.map((country) => [
    country.id,
    country.name,
    country.ownerName,
    country.controller,
    country.assignedEmail,
    country.gdp,
    country.population,
    country.army,
    country.debt,
    country.treasury
  ]);
  const militarySummary = countries.map((country) => [
    country.id,
    country.gdpWeeklyChange,
    country.populationWeeklyChange,
    country.armyTier,
    country.navyTier,
    country.airForceTier,
    country.researchProject,
    country.researchEndsWeek,
    country.troopOrder
  ]);
  return {
    dashboard: {
      count: messagesList.length,
      signature: JSON.stringify(messagesList.map((item) => [item.at, item.text]))
    },
    countries: {
      count: countries.length,
      signature: JSON.stringify(countrySummary)
    },
    economy: {
      count: Number(snapshot.week || 0),
      signature: JSON.stringify([snapshot.week, snapshot.nextEconomyUpdate, militarySummary])
    },
    diplomacy: {
      count: diplomacy.length + wars.length,
      signature: JSON.stringify([
        diplomacy.map((item) => [item.id, item.type, item.status, item.targetCountryId, item.cost, item.unNote]),
        wars.map((war) => [war.id, war.status, war.leader, war.landDelta, war.attackerLosses, war.defenderLosses, war.attackerScore, war.defenderScore])
      ])
    },
    players: {
      count: players.length + profiles.length + chat.length + directChats.length,
      signature: JSON.stringify([
        players.map((item) => [item.id, item.name, item.countryId, item.role]),
        profiles.map((item) => [item.email, item.name, item.countryId, item.role, item.avatarUrl]),
        chat.map((item) => [item.id, item.at, item.text]),
        directChats.map((item) => [item.id, item.at, item.fromPlayerId, item.toPlayerId, item.text])
      ])
    },
    articles: {
      count: articlesList.length,
      signature: JSON.stringify(articlesList.map((item) => [item.id, item.at, item.title, item.body?.length, item.imageUrl, item.breaking]))
    },
    groups: {
      count: unionsList.length + unionsList.reduce((sum, item) => sum + (item.chat?.length || 0) + (item.transactions?.length || 0) + (item.pendingCountryIds?.length || 0), 0),
      signature: JSON.stringify(unionsList.map((item) => [item.id, item.title, item.bank, item.contributionPercent, item.memberCountryIds, item.pendingCountryIds, item.enemies, item.chat?.length, item.transactions?.length]))
    },
    control: {
      count: diplomacy.filter((item) => item.status === "pending").length,
      signature: JSON.stringify([
        diplomacy.filter((item) => item.status === "pending").map((item) => [item.id, item.type, item.title]),
        profiles.map((item) => [item.email, item.countryId, item.role, item.canWriteArticles])
      ])
    }
  };
}

function shouldNotifyTab(view) {
  if (view === "control") return isAdmin();
  return ["dashboard", "countries", "economy", "diplomacy", "players", "articles", "groups"].includes(view);
}

function updateUnreadActivity(nextState) {
  const nextActivity = tabActivity(nextState);
  if (!lastActivity) {
    lastActivity = nextActivity;
    return;
  }
  Object.entries(nextActivity).forEach(([view, activity]) => {
    const previous = lastActivity[view];
    if (!previous || previous.signature === activity.signature || !shouldNotifyTab(view)) return;
    if (view === activeView) return;
    const increase = Math.max(1, Number(activity.count || 0) - Number(previous.count || 0));
    unreadCounts[view] = Math.min(99, (unreadCounts[view] || 0) + increase);
  });
  lastActivity = nextActivity;
  saveUnreadCounts();
}

function markTabRead(view) {
  if (!unreadCounts[view]) return;
  unreadCounts[view] = 0;
  saveUnreadCounts();
}

function renderTabBadges() {
  document.querySelectorAll(".tab").forEach((button) => {
    button.querySelector(".tab-badge")?.remove();
    const count = unreadCounts[button.dataset.view] || 0;
    if (!count || button.hidden) return;
    const badge = document.createElement("span");
    badge.className = "tab-badge";
    badge.textContent = count > 99 ? "99+" : String(count);
    badge.setAttribute("aria-label", `${count} unread notification${count === 1 ? "" : "s"}`);
    button.append(badge);
  });
}

function countryTone(country) {
  if (warEnemies(country.id).length) return "negative-card";
  if (approvedRelations(country.id, "alliance").length) return "positive-card";
  return "";
}

function diplomacyTone(item) {
  if (item.status === "rejected" || item.type === "war") return "negative-card";
  if (item.status === "approved" || ["alliance", "peace", "trade", "aid", "nonaggression"].includes(item.type)) return "positive-card";
  return "";
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  })[char]);
}

function searchTerm() {
  return searchInput?.value.trim().toLowerCase() || "";
}

function matchesSearch(...values) {
  const term = searchTerm();
  return !term || values.join(" ").toLowerCase().includes(term);
}

function renderSearchResults() {
  if (!searchResults || !state) return;
  const term = searchTerm();
  if (!term) {
    searchResults.hidden = true;
    searchResults.innerHTML = "";
    return;
  }

  const countryMatches = Object.values(state.countries)
    .filter((country) => matchesSearch(country.name, country.ownerName, country.controller, country.assignedEmail, country.government))
    .slice(0, 5)
    .map((country) => ({
      label: country.name,
      meta: `Country · ${country.ownerName} · GDP $${money.format(country.gdp)}T`,
      view: "countries",
      id: country.id
    }));

  const playerMatches = Object.values(state.playerProfiles || {})
    .filter((profile) => matchesSearch(profile.name, profile.email, profile.role, state.countries[profile.countryId]?.name))
    .slice(0, 4)
    .map((profile) => ({
      label: profile.name,
      meta: `Player · ${state.countries[profile.countryId]?.name || "United Nations"}`,
      view: "players",
      id: profile.id
    }));

  const diplomacyMatches = (state.diplomacy || [])
    .filter((item) => matchesSearch(item.type, item.title, item.terms, item.status, state.countries[item.fromCountryId]?.name, diplomacyRoute(item)))
    .slice(0, 4)
    .map((item) => ({
      label: item.title,
      meta: `Diplomacy · ${item.type} · ${diplomacyStatusLabel(item)}`,
      view: "diplomacy",
      id: item.id
    }));

  const unionMatches = (state.unions || [])
    .filter((union) => matchesSearch(union.title, union.description, union.leaderName, union.enemies?.join(" ")))
    .slice(0, 4)
    .map((union) => ({
      label: union.title,
      meta: `Union · bank $${money.format(union.bank || 0)}T`,
      view: "groups",
      id: union.id
    }));

  const articleMatches = canWrite()
    ? (state.articles || [])
        .filter((article) => matchesSearch(article.title, article.body, article.author))
        .slice(0, 3)
        .map((article) => ({
          label: article.title,
          meta: `Globe article · ${article.author}`,
          view: "articles",
          id: article.id
        }))
    : [];

  const results = [...countryMatches, ...playerMatches, ...diplomacyMatches, ...unionMatches, ...articleMatches].slice(0, 10);
  searchResults.hidden = false;
  searchResults.innerHTML = results.length
    ? results.map((item) => `
      <button class="search-result" data-search-view="${item.view}" data-search-id="${item.id}">
        <strong>${escapeHtml(item.label)}</strong>
        <span>${escapeHtml(item.meta)}</span>
      </button>
    `).join("")
    : `<div class="search-empty">No matches found.</div>`;
}

function renderSelectors() {
  const countries = Object.values(state.countries);
  adminCountry.innerHTML = countries
    .map((country) => `<option value="${country.id}" ${country.id === selectedCountryId ? "selected" : ""}>${country.name}</option>`)
    .join("");
  if (unionLeader) {
    unionLeader.innerHTML = countries
      .map((country) => `<option value="${country.id}">${country.name}</option>`)
      .join("");
  }
  const mine = myCountry();
  diplomacyTarget.innerHTML = countries
    .filter((country) => country.id !== mine?.id)
    .map((country) => `<option value="${country.id}">${country.name}</option>`)
    .join("");
}

function project(lat, lon) {
  return {
    x: ((lon + 180) / 360) * 780,
    y: ((90 - lat) / 180) * 540
  };
}

function renderMap() {
  if (!map || map.hidden) return;
  const base = `
    <defs>
      <linearGradient id="ocean" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#dff3fb"/>
        <stop offset=".52" stop-color="#edf7f8"/>
        <stop offset="1" stop-color="#d7ecf5"/>
      </linearGradient>
      <pattern id="grid" width="39" height="39" patternUnits="userSpaceOnUse">
        <path d="M39 0H0V39" fill="none" stroke="rgba(17,24,39,.075)" stroke-width="1"/>
      </pattern>
      <filter id="shadow"><feDropShadow dx="0" dy="9" stdDeviation="9" flood-color="#0f172a" flood-opacity=".16"/></filter>
    </defs>
    <rect width="780" height="540" rx="22" fill="url(#ocean)"></rect>
    <rect width="780" height="540" rx="22" fill="url(#grid)"></rect>
    ${[-60, -30, 0, 30, 60].map((lat) => {
      const p = project(lat, 0);
      return `<path class="map-line" d="M18 ${p.y} H762"></path>`;
    }).join("")}
    ${[-120, -60, 0, 60, 120].map((lon) => {
      const p = project(0, lon);
      return `<path class="map-line" d="M${p.x} 18 V522"></path>`;
    }).join("")}
    ${continents.map((path) => `<path class="continent" d="${path}"></path>`).join("")}
    <text class="map-title" x="32" y="44">World Map</text>
  `;

  const points = state.mapPoints
    .map((point) => {
      const country = state.countries[point.id] && ensureCountry(state.countries[point.id]);
      if (!country) return "";
      const pos = project(point.lat, point.lon);
      const selected = country.id === selectedCountryId ? " selected" : "";
      const radius = Math.max(8, Math.min(24, Math.sqrt(country.gdp) * 1.4));
      const labeled = selected || ["usa", "canada", "brazil", "france", "nigeria", "russia", "china", "bharat", "japan", "australia", "southafrica"].includes(country.id);
      return `
        <g class="country-point${selected}" data-id="${country.id}">
          <circle cx="${pos.x}" cy="${pos.y}" r="${radius}" fill="${country.color}"></circle>
          ${labeled ? `<text class="country-label" x="${pos.x + radius + 7}" y="${pos.y - 2}">${country.name}</text>
          <text class="controller-label" x="${pos.x + radius + 7}" y="${pos.y + 16}">${country.ownerName}</text>` : ""}
        </g>
      `;
    })
    .join("");

  map.innerHTML = base + points;
  map.querySelectorAll(".country-point").forEach((node) => {
    node.addEventListener("click", () => {
      selectedCountryId = node.dataset.id;
      render();
    });
  });
}

function renderStats() {
  const country = myCountry();
  const selected = selectedCountry();
  const player = myPlayer();
  const profile = myProfile();
  const isUnRole = player?.role === "un";
  const countries = Object.values(state.countries || {});
  const pendingCount = (state.diplomacy || []).filter((item) => item.status === "pending").length;
  const activeWars = (state.wars || []).filter((war) => war.status === "active").length;
  sidebarIdentity.textContent = player ? `${player.name} · ${isUnRole ? "UN" : country.name}` : "World room";
  if (isUnRole) {
    identity.innerHTML = `
      ${profile?.avatarUrl ? `<img class="identity-avatar" src="${profile.avatarUrl}" alt="" />` : `<span class="badge" style="background:#111827"></span>`}
      <div><strong>United Nations Admin</strong><small>Global oversight role · no assigned country</small></div>
    `;
    stats.innerHTML = [
      ["Countries", countries.length],
      ["Registered Players", Object.keys(state.playerProfiles || {}).length],
      ["Pending Requests", pendingCount],
      ["Active Wars", activeWars],
      ["World GDP", `$${money.format(countries.reduce((sum, item) => sum + item.gdp, 0))}T`],
      ["Published Articles", (state.articles || []).length]
    ]
      .map(([label, value]) => `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`)
      .join("");
    hint.textContent = "The UN approves diplomacy, edits countries, manages writers, and runs weekly world systems.";
    if (countryControls) countryControls.style.display = "none";
    if (announcementControls) announcementControls.style.display = "none";
    return;
  }
  identity.innerHTML = `
    ${profile?.avatarUrl ? `<img class="identity-avatar" src="${profile.avatarUrl}" alt="" />` : `<span class="badge" style="background:${country.color}"></span>`}
    <div><strong>${country.name}</strong><small>${country.ownerName} · ${country.controller}</small></div>
  `;
  stats.innerHTML = [
    ["Government", country.government],
    ["GDP", `$${money.format(country.gdp)}T`],
    ["GDP / Week", formatMoneyChange(country.gdpWeeklyChange)],
    ["GDP Per Capita", `$${money.format(country.gdpPerCapita)}K`],
    ["Population", `${money.format(country.population)}M`],
    ["Pop / Week", `${country.populationWeeklyChange >= 0 ? "+" : ""}${money.format(country.populationWeeklyChange)}M`],
    ["Unemployment", `${country.unemployment}%`],
    ["Inflation", `${country.inflation}%`],
    ["Treasury", `$${number.format(country.treasury)}T`],
    ["Debt", `$${number.format(country.debt)}T`],
    ["Army", `${money.format(country.army)}M`],
    ["Stability", `${country.stability}%`]
  ]
    .map(([label, value]) => `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");

  hint.textContent = `${selected.name}: ${selected.ownerName}, GDP $${money.format(selected.gdp)}T, GDP/week ${formatMoneyChange(selected.gdpWeeklyChange)}, population ${money.format(selected.population)}M.`;
  const showCountryActions = Boolean(myPlayer()?.countryId);
  if (countryControls) countryControls.style.display = showCountryActions ? "grid" : "none";
  if (announcementControls) announcementControls.style.display = "none";
}

function renderCountries() {
  countryGrid.innerHTML = Object.values(state.countries)
    .filter((country) => matchesSearch(country.name, country.ownerName, country.controller, country.assignedEmail, country.government))
    .map((country) => `
      <article class="country-card ${countryTone(country)} ${country.id === selectedCountryId ? "selected-card" : ""}" data-country="${country.id}">
        <div class="card-top">
          <span class="swatch" style="background:${country.color}"></span>
          <div><h3>${country.name}</h3><p>${country.government}</p></div>
        </div>
        <div class="mini-grid">
          <span>Controller</span><strong>${country.controller}</strong>
          <span>Leader</span><strong>${country.ownerName}</strong>
          <span>Email</span><strong>${country.assignedEmail || "None"}</strong>
          <span>GDP</span><strong>$${money.format(country.gdp)}T</strong>
          <span>GDP/week</span><strong>${formatMoneyChange(country.gdpWeeklyChange)}</strong>
          <span>Population</span><strong>${money.format(country.population)}M</strong>
        </div>
        ${isAdmin() ? `
          <div class="country-admin-actions">
            <input data-country-edit="${country.id}" data-field="name" value="${escapeHtml(country.name)}" />
            <input data-country-edit="${country.id}" data-field="government" value="${escapeHtml(country.government)}" />
            <input data-country-edit="${country.id}" data-field="color" type="color" value="${country.color}" />
            <button data-country-save="${country.id}">Save</button>
            <button data-country-delete="${country.id}">Delete</button>
          </div>
        ` : ""}
      </article>
    `)
    .join("");

  countryGrid.querySelectorAll(".country-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectedCountryId = card.dataset.country;
      render();
    });
  });

  countryGrid.querySelectorAll(".country-admin-actions").forEach((panel) => {
    panel.addEventListener("click", (event) => event.stopPropagation());
  });

  countryGrid.querySelectorAll("[data-country-save]").forEach((button) => {
    button.addEventListener("click", async (event) => {
      event.stopPropagation();
      const id = button.dataset.countrySave;
      const fields = Object.fromEntries([...countryGrid.querySelectorAll(`[data-country-edit="${id}"]`)].map((input) => [input.dataset.field, input.value]));
      try {
        await postJson("/api/admin", {
          playerId,
          admin: isAdmin(),
          action: "editCountry",
          countryId: id,
          editCountryName: fields.name,
          editGovernment: fields.government,
          editCountryColor: fields.color
        });
      } catch (error) {
        hint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
      }
    });
  });

  countryGrid.querySelectorAll("[data-country-delete]").forEach((button) => {
    button.addEventListener("click", async (event) => {
      event.stopPropagation();
      const countryName = state.countries[button.dataset.countryDelete]?.name || "this country";
      if (!confirm(`Delete ${countryName}? This removes it from the game map and unassigns any player attached to it.`)) return;
      try {
        state = await postJson("/api/admin", {
          playerId,
          admin: isAdmin(),
          action: "removeCountry",
          countryId: button.dataset.countryDelete
        });
        render();
      } catch (error) {
        hint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
      }
    });
  });
}

function renderEconomy() {
  const allCountries = Object.values(state.countries).map(ensureCountry);
  const countries = allCountries.filter((country) => matchesSearch(country.name, country.ownerName, country.controller, country.government, country.assignedEmail));
  economyTable.innerHTML = `
    <div class="economy-strip">
      <div><span>Total GDP</span><strong>$${money.format(allCountries.reduce((sum, country) => sum + country.gdp, 0))}T</strong></div>
      <div><span>World Population</span><strong>${money.format(allCountries.reduce((sum, country) => sum + country.population, 0))}M</strong></div>
      <div><span>Active Wars</span><strong>${(state.wars || []).filter((war) => war.status === "active").length}</strong></div>
      <div><span>Researching</span><strong>${allCountries.filter((country) => country.researchProject).length}</strong></div>
    </div>
    <div class="economy-scroll">
      <div class="table-head economy-head">
        <span>Country</span><span>Reserve</span><span>Allies</span><span>Enemies</span><span>Puppets</span><span>Debt</span><span>Nukes</span><span>Army Tier</span><span>Navy Tier</span><span>Air Tier</span><span>GDP</span><span>GDP/week</span><span>Population</span><span>Treasury</span>
      </div>
      ${countries
        .map((country) => {
          const allies = approvedRelations(country.id, "alliance");
          const enemies = warEnemies(country.id);
          const researching = country.researchProject ? `<small class="researching">Researching until week ${country.researchEndsWeek}...</small>` : "";
          const pendingTroops = country.troopOrder ? `<small class="researching">Troops arrive week ${country.troopOrderReadyWeek}</small>` : "";
          return `
            <button class="table-row economy-row ${country.id === selectedCountryId ? "selected-economy-row" : ""}" data-country="${country.id}">
              <strong>${country.name}</strong>
              <span>${number.format(country.reserve)}K ${pendingTroops}</span>
              <span>${escapeHtml(listPreview(allies))}</span>
              <span>${escapeHtml(listPreview(enemies))}</span>
              <span>${escapeHtml(listPreview(country.puppets))}</span>
              <span>${debtLabel(country.debt)}</span>
              <span>${country.nukes || "-"}</span>
              <span>${tierLabel(country.armyTier)} ${researching}</span>
              <span>${tierLabel(country.navyTier)}</span>
              <span>${tierLabel(country.airForceTier)}</span>
              <span>$${money.format(country.gdp)}T</span>
              <span>${formatMoneyChange(country.gdpWeeklyChange)}</span>
              <span>${money.format(country.population)}M</span>
              <span>$${number.format(country.treasury)}T</span>
            </button>
          `;
        })
        .join("") || `<div class="message">No countries match your search.</div>`}
    </div>
    <section class="army-section">
      <h2>Army Overview</h2>
      <div class="army-grid">
        ${countries
          .slice()
          .sort((a, b) => b.army - a.army)
          .slice(0, 8)
          .map((country) => `
            <article>
              <strong>${country.name}</strong>
              <span>${money.format(country.army)}M active · ${number.format(country.reserve)}K reserve</span>
              <small>${tierLabel(country.armyTier)} army · ${tierLabel(country.navyTier)} navy · ${tierLabel(country.airForceTier)} air</small>
            </article>
          `)
          .join("")}
      </div>
    </section>
    <section class="army-section">
      <h2>Navy Tiers</h2>
      <div class="army-grid">
        ${countries
          .slice()
          .sort((a, b) => b.navyTier - a.navyTier)
          .slice(0, 8)
          .map((country) => `
            <article>
              <strong>${country.name}</strong>
              <span>${tierLabel(country.navyTier)} unlocked to ${tierLabel(country.navyTierUnlocked)}</span>
              <small>${country.researchBranch === "navy" ? `Researching tier ${country.researchNextTier}` : "No navy research active"}</small>
            </article>
          `)
          .join("")}
      </div>
    </section>
    <section class="army-section">
      <h2>Air Tiers</h2>
      <div class="army-grid">
        ${countries
          .slice()
          .sort((a, b) => b.airForceTier - a.airForceTier)
          .slice(0, 8)
          .map((country) => `
            <article>
              <strong>${country.name}</strong>
              <span>${tierLabel(country.airForceTier)} unlocked to ${tierLabel(country.airForceTierUnlocked)}</span>
              <small>${country.researchBranch === "air" ? `Researching tier ${country.researchNextTier}` : "No air research active"}</small>
            </article>
          `)
          .join("")}
      </div>
    </section>
  `;

  economyTable.querySelectorAll("[data-country]").forEach((row) => {
    row.addEventListener("click", () => {
      selectedCountryId = row.dataset.country;
      render();
    });
  });
}

function renderUN() {
  document.querySelector("#unSecretary").textContent = state.un.secretary;
  resolutions.innerHTML = state.un.resolutions
    .map((resolution) => `
      <article class="resolution">
        <h3>${escapeHtml(resolution.title)}</h3>
        <p>${escapeHtml(resolution.body)}</p>
        <span>${resolution.status} · ${resolution.votesFor} for · ${resolution.votesAgainst} against</span>
      </article>
    `)
    .join("");
}

function renderDiplomacy() {
  diplomacyComposer.style.display = myPlayer()?.countryId ? "grid" : "none";
  const config = diplomacyTools[activeDiplomacyTool];
  const relationshipCopy = relationshipExamples[relationshipType.value] || relationshipExamples.alliance;
  diplomacyFormTitle.textContent = config.title;
  diplomacyFormSubcopy.textContent = config.subcopy;
  diplomacyTitle.placeholder = activeDiplomacyTool === "alliance" ? relationshipCopy.title : config.titlePlaceholder;
  diplomacyTerms.placeholder = activeDiplomacyTool === "alliance" ? relationshipCopy.terms : config.placeholder;
  diplomacyNoteBox.textContent = config.note;
  diplomacyTarget.closest("label").style.display = config.target ? "grid" : "none";
  relationshipTypeLabel.style.display = activeDiplomacyTool === "alliance" ? "grid" : "none";
  updateSubmitCostLabel();
  document.querySelectorAll("[data-diplomacy-tool]").forEach((button) => {
    button.classList.toggle("active", button.dataset.diplomacyTool === activeDiplomacyTool);
  });
  const visibleDiplomacy = isAdmin()
    ? state.diplomacy
    : state.diplomacy.filter((item) => item.status !== "pending" || item.authorId === playerId);
  const rows = visibleDiplomacy.length
    ? visibleDiplomacy
        .map((item) => {
          const from = state.countries[item.fromCountryId]?.name || "Unknown";
          const target = diplomacyRoute(item);
          return `
            <article class="resolution ${diplomacyTone(item)}">
              <h3><span class="type-pill">${escapeHtml(item.type)}</span>${escapeHtml(item.title)}</h3>
              <p>${from} to ${target}: ${escapeHtml(item.terms)}</p>
              <span>${diplomacyStatusLabel(item)}${item.cost ? ` · ${costLabel(item)}` : ""}${item.durationWeeks ? ` · ${item.durationWeeks} week(s)` : ""}${item.effect ? ` · ${escapeHtml(item.effect)}` : ""}${item.unNote ? ` · UN note: ${escapeHtml(item.unNote)}` : ""}</span>
            </article>
          `;
        })
        .join("")
    : `<div class="message">No diplomacy has been submitted yet.</div>`;
  const warRows = state.wars?.length
    ? state.wars
        .map((war) => {
          const attacker = state.countries[war.attackerId]?.name || "Unknown";
          const defender = state.countries[war.defenderId]?.name || "Unknown";
          const leader = state.countries[war.leader]?.name || "Even";
          return `
            <article class="war-card">
              <h3>${attacker} vs ${defender}</h3>
              <p>Winning: <strong>${leader}</strong></p>
              <div class="mini-grid">
                <span>${attacker} score</span><strong>${war.attackerScore}</strong>
                <span>${defender} score</span><strong>${war.defenderScore}</strong>
                <span>Land change</span><strong>${war.landDelta >= 0 ? "+" : ""}${war.landDelta}</strong>
                <span>Losses</span><strong>${war.attackerLosses}M / ${war.defenderLosses}M</strong>
              </div>
            </article>
          `;
        })
        .join("")
    : "";
  diplomacyList.innerHTML = `${warRows}${rows}`;

  const pendingDiplomacy = state.diplomacy.filter((item) => item.status === "pending");
  if (pendingDiplomacyCount) pendingDiplomacyCount.textContent = `${pendingDiplomacy.length} pending`;

  diplomacyAdminList.innerHTML = pendingDiplomacy
    .map((item) => {
      const from = state.countries[item.fromCountryId]?.name || "Unknown";
      const target = diplomacyRoute(item);
      return `
        <article class="resolution ${diplomacyTone(item)}">
          <h3><span class="type-pill">${escapeHtml(item.type)}</span>${escapeHtml(item.title)}</h3>
          <p>${from} to ${target}: ${escapeHtml(item.terms)}${item.cost ? ` ${costLabel(item)}.` : ""}${item.durationWeeks ? ` Time: ${item.durationWeeks} week(s).` : ""}</p>
          <span>Waiting for United Nations approval. The system will process any treasury, debt, or aid transfer automatically after approval.</span>
          <button data-diplomacy-id="${item.id}" data-decision="approved">Approve</button>
          <button data-diplomacy-id="${item.id}" data-decision="rejected">Reject</button>
        </article>
      `;
    })
    .join("") || `<div class="message">No pending diplomacy.</div>`;

  diplomacyAdminList.querySelectorAll("[data-diplomacy-id]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        state = await postJson("/api/admin", {
          playerId,
          admin: isAdmin(),
          action: "diplomacyDecision",
          diplomacyId: button.dataset.diplomacyId,
          decision: button.dataset.decision,
          unNote: unDiplomacyNote.value
        });
        unDiplomacyNote.value = "";
        render();
      } catch (error) {
        adminHint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
      }
    });
  });
}

function renderArticles() {
  if (!articleComposer) return;
  articleComposer.style.display = canWrite() ? "block" : "none";
  articleHint.textContent = canWrite() ? "No current notes." : "Only selected writers can publish.";
  publishArticle.textContent = editingArticleId ? "Save Article" : "Publish";
  cancelArticleEdit.hidden = !editingArticleId;
  const [leadArticle, ...otherArticles] = state.articles;
  if (globeLead) {
    globeLead.innerHTML = leadArticle
      ? renderArticleCard(leadArticle, true)
      : `<article class="article globe-story lead-story"><h3>No stories yet</h3><p>The Globe is ready for its first report.</p></article>`;
  }
  if (articles) {
    articles.innerHTML = otherArticles
      .map((article) => renderArticleCard(article, false))
      .join("");
  }

  document.querySelectorAll("[data-edit-article]").forEach((button) => {
    button.addEventListener("click", () => {
      const article = state.articles.find((item) => item.id === button.dataset.editArticle);
      if (!article) return;
      editingArticleId = article.id;
      activeView = "write";
      articleTitle.value = article.title;
      articleBody.value = article.body;
      articleImageUrl.value = article.imageUrl || "";
      articleBreaking.checked = Boolean(article.breaking);
      articleHint.textContent = "Editing article as UN/Admin.";
      render();
      articleTitle.focus();
    });
  });

  document.querySelectorAll("[data-delete-article]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await postJson("/api/article-admin", {
          playerId,
          admin: isAdmin(),
          action: "delete",
          articleId: button.dataset.deleteArticle
        });
      } catch (error) {
        articleHint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
      }
    });
  });
}

function renderArticleCard(article, lead = false) {
      const country = state.countries[article.countryId];
      return `
        <article class="article globe-story ${lead ? "lead-story" : ""} ${article.breaking ? "breaking-story" : ""}">
          <span>${article.breaking ? "Breaking · " : ""}${country?.name || "World"} · ${new Date(article.at).toLocaleString()}</span>
          <h3>${escapeHtml(article.title)}</h3>
          ${article.imageUrl ? `<img src="${escapeHtml(article.imageUrl)}" alt="" />` : ""}
          <p>${escapeHtml(article.body)}</p>
          <strong>${escapeHtml(article.author)}</strong>
          ${isAdmin() ? `<div class="article-admin-actions">
            <button data-edit-article="${article.id}">Edit</button>
            <button data-delete-article="${article.id}">Delete</button>
          </div>` : ""}
        </article>
      `;
}

function renderDashboardGlobePreview() {
  if (!dashboardGlobePreview) return;
  const articlePool = state.articles || [];
  const breakingArticles = articlePool.filter((article) => article.breaking);
  const topArticles = articlePool.filter((article) => !article.breaking).slice(0, 2);
  const previewArticles = [...breakingArticles, ...topArticles];
  dashboardGlobePreview.innerHTML = previewArticles.length
    ? previewArticles
        .map((article) => {
          const country = state.countries[article.countryId]?.name || "World";
          return `
            <article class="dashboard-globe-story ${article.breaking ? "breaking-story" : ""}">
              <span>${article.breaking ? "Breaking · " : ""}${escapeHtml(country)} · ${new Date(article.at).toLocaleDateString()}</span>
              <h3>${escapeHtml(article.title)}</h3>
              <p>${escapeHtml(article.body).slice(0, 150)}${article.body.length > 150 ? "..." : ""}</p>
            </article>
          `;
        })
        .join("")
    : `<div class="message">No Globe articles yet.</div>`;
}

function renderDashboardOnlinePlayers() {
  if (!dashboardOnlinePlayers) return;
  const onlineProfiles = Object.values(state.playerProfiles || {})
    .filter((profile) => Boolean(state.players?.[profile.id]))
    .slice(0, 8);
  dashboardOnlinePlayers.innerHTML = onlineProfiles.length
    ? onlineProfiles.map((profile) => {
      const country = state.countries[profile.countryId]?.name || "United Nations";
      const avatar = profile.avatarUrl ? `<img src="${profile.avatarUrl}" alt="" />` : `<span>${initials(profile.name)}</span>`;
      return `
        <article class="online-player-row">
          <div class="player-avatar online-avatar">${avatar}<span class="online-dot"></span></div>
          <div><strong>${escapeHtml(profile.name)}</strong><p>${escapeHtml(country)}</p></div>
        </article>
      `;
    }).join("")
    : `<div class="message">No players online right now.</div>`;
}

function renderUnions() {
  if (!unionGrid) return;
  const my = myCountry();
  unionGrid.innerHTML = (state.unions || []).map((union) => {
    const members = (union.memberCountryIds || []).map((id) => state.countries[id]?.name).filter(Boolean);
    const pending = (union.pendingCountryIds || []).map((id) => state.countries[id]?.name).filter(Boolean);
    const isMember = my?.id && union.memberCountryIds?.includes(my.id);
    const isPending = my?.id && union.pendingCountryIds?.includes(my.id);
    const isLeader = my?.id === union.leaderCountryId;
    const memberOptions = (union.memberCountryIds || [])
      .filter((id) => id !== my?.id && state.countries[id])
      .map((id) => `<option value="${id}">${escapeHtml(state.countries[id].name)}</option>`)
      .join("");
    const leaderOptions = Object.values(state.countries || {})
      .map((country) => `<option value="${country.id}" ${country.id === union.leaderCountryId ? "selected" : ""}>${escapeHtml(country.name)}</option>`)
      .join("");
    return `
      <article class="union-card">
        <div class="union-head">
          ${union.imageUrl ? `<img src="${escapeHtml(union.imageUrl)}" alt="" />` : `<span class="union-fallback">${escapeHtml(union.title.slice(0, 2).toUpperCase())}</span>`}
          <div>
            <h3>${escapeHtml(union.title)}</h3>
            <p>Leader: ${escapeHtml(state.countries[union.leaderCountryId]?.name || union.leaderName || "Unknown")}</p>
          </div>
        </div>
        <div class="mini-grid">
          <span>Union bank</span><strong>$${money.format(union.bank || 0)}T</strong>
          <span>Weekly contribution</span><strong>${money.format(union.contributionPercent || 0)}%</strong>
          <span>Members</span><strong>${members.length ? escapeHtml(members.join(", ")) : "-"}</strong>
          <span>Enemies</span><strong>${union.enemies?.length ? escapeHtml(union.enemies.join(", ")) : "-"}</strong>
        </div>
        <p class="union-description">${escapeHtml(union.description || "No union description yet.")}</p>
        ${!isMember ? `<button data-union-action="join" data-union-id="${union.id}" ${isPending ? "disabled" : ""}>${isPending ? "Awaiting UN Approval" : "Request to Join"}</button>` : ""}
        ${isLeader ? `<label>Leader description<textarea data-union-description="${union.id}" maxlength="700">${escapeHtml(union.description || "")}</textarea></label><button data-union-action="description" data-union-id="${union.id}">Save Description</button>` : ""}
        ${isMember ? `
          <div class="union-tools">
            <label>Donate to bank<input data-union-donate="${union.id}" type="number" min="0" step="0.1" placeholder="Amount $T" /></label>
            <button data-union-action="donateUnion" data-union-id="${union.id}">Donate to Union</button>
            <label>Donate to member<select data-union-target="${union.id}">${memberOptions}</select></label>
            <input data-union-member-amount="${union.id}" type="number" min="0" step="0.1" placeholder="Amount $T" />
            <button data-union-action="donateMember" data-union-id="${union.id}">Donate to Member</button>
            <div class="union-chat">
              <div>${(union.chat || []).slice(-5).map((item) => `<p><strong>${escapeHtml(item.countryName)}:</strong> ${escapeHtml(item.text)}</p>`).join("") || "<p>No union chat yet.</p>"}</div>
              <input data-union-chat="${union.id}" maxlength="260" placeholder="Message union..." />
              <button data-union-action="chat" data-union-id="${union.id}">Send Chat</button>
            </div>
          </div>
        ` : ""}
        ${isAdmin() ? `
          <div class="union-admin">
            <div class="union-admin-head">
              <h4>UN approvals</h4>
              <button class="trash-button" data-union-admin="deleteUnion" data-union-id="${union.id}" title="Delete union" aria-label="Delete union">
                <svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3"/></svg>
              </button>
            </div>
            ${pending.length ? pending.map((name, index) => {
              const id = union.pendingCountryIds[index];
              return `<div><span>${escapeHtml(name)}</span><button data-union-admin="approveJoin" data-union-id="${union.id}" data-country-id="${id}">Approve</button><button data-union-admin="denyJoin" data-union-id="${union.id}" data-country-id="${id}">Deny</button></div>`;
            }).join("") : "<p>No pending join requests.</p>"}
            <label>Union title<input data-union-title="${union.id}" maxlength="72" value="${escapeHtml(union.title)}" /></label>
            <label>Union image URL<input data-union-image="${union.id}" value="${escapeHtml(union.imageUrl || "")}" placeholder="https://..." /></label>
            <label>Union leader<select data-union-leader="${union.id}">${leaderOptions}</select></label>
            <label>Description<textarea data-union-admin-description="${union.id}" maxlength="700">${escapeHtml(union.description || "")}</textarea></label>
            <label>Contribution %<input data-union-percent="${union.id}" type="number" min="0" max="20" step="0.1" value="${union.contributionPercent || 0}" /></label>
            <label>Enemies<textarea data-union-enemies="${union.id}">${escapeHtml((union.enemies || []).join(", "))}</textarea></label>
            <button data-union-admin="settings" data-union-id="${union.id}">Save Union Details</button>
          </div>
        ` : ""}
        <div class="union-transactions">
          <h4>AI Transactions</h4>
          ${(union.transactions || []).slice(0, 5).map((item) => `<p>${escapeHtml(item.text)}</p>`).join("") || "<p>No transactions yet.</p>"}
        </div>
      </article>
    `;
  }).join("") || `<div class="message">No unions have been created yet.</div>`;
}

function renderMessages() {
  if (!messages) return;
  messages.innerHTML = state.messages
    .slice(-12)
    .reverse()
    .map((message, index) => `<div class="message ${index === 0 ? "latest" : ""}">${escapeHtml(message.text)}</div>`)
    .join("");
}

function grammarClean(text) {
  const replacements = [
    [/\bi\b/g, "I"],
    [/\bim\b/gi, "I'm"],
    [/\bcant\b/gi, "can't"],
    [/\bdont\b/gi, "don't"],
    [/\bwont\b/gi, "won't"],
    [/\bdoesnt\b/gi, "doesn't"],
    [/\bisnt\b/gi, "isn't"],
    [/\barent\b/gi, "aren't"],
    [/\bthier\b/gi, "their"],
    [/\brecieve\b/gi, "receive"],
    [/\bgoverment\b/gi, "government"],
    [/\bteh\b/gi, "the"],
    [/\bUn\b/g, "UN"],
    [/\busa\b/gi, "USA"]
  ];
  let cleaned = text.trim().replace(/\s+/g, " ");
  replacements.forEach(([pattern, value]) => {
    cleaned = cleaned.replace(pattern, value);
  });
  cleaned = cleaned
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/([.!?])([A-Za-z])/g, "$1 $2")
    .replace(/\s*,\s*/g, ", ")
    .replace(/\s*\.\s*/g, ". ");
  return cleaned
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence ? sentence.charAt(0).toUpperCase() + sentence.slice(1) : "")
    .join(" ")
    .trim();
}

function rewriteArticle(text) {
  const cleaned = grammarClean(text);
  return cleaned
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean)
    .map((sentence) => sentence
      .replace(/\bvery important\b/gi, "significant")
      .replace(/\bbig problem\b/gi, "major challenge")
      .replace(/\bsaid that\b/gi, "stated that")
      .replace(/\ba lot of\b/gi, "many")
      .replace(/\bstuff\b/gi, "issues")
      .replace(/\bthings\b/gi, "developments"))
    .join(" ");
}

function buildAdminAiAdvice(question = "") {
  if (!state) return "Load the world state first.";
  const countries = Object.values(state.countries || {}).map(ensureCountry);
  const pending = (state.diplomacy || []).filter((item) => item.status === "pending");
  const wars = (state.wars || []).filter((war) => war.status === "active");
  const lowStability = countries.filter((country) => country.stability < 55).sort((a, b) => a.stability - b.stability).slice(0, 3);
  const lowTreasury = countries.filter((country) => country.treasury < 10).sort((a, b) => a.treasury - b.treasury).slice(0, 3);
  const strongEconomies = countries.slice().sort((a, b) => b.gdp - a.gdp).slice(0, 3);
  const researchActive = countries.filter((country) => country.researchProject);
  const lowerQuestion = question.toLowerCase();

  const advice = [];
  advice.push(`Current read: ${countries.length} countries, ${pending.length} pending UN request${pending.length === 1 ? "" : "s"}, ${wars.length} active war${wars.length === 1 ? "" : "s"}, and ${researchActive.length} active research project${researchActive.length === 1 ? "" : "s"}.`);

  if (pending.length) {
    const costly = pending.filter((item) => Number(item.cost || 0) > 0).slice(0, 3);
    advice.push(`Approval strategy: review ${pending.length} pending request${pending.length === 1 ? "" : "s"} first. Prioritize loans/aid for weak economies, reject underfunded military orders, and add a UN note so players understand the ruling.`);
    if (costly.length) {
      advice.push(`Transaction watch: ${costly.map((item) => `${item.title} (${costLabel(item)})`).join(", ")} will update treasury/debt automatically if approved.`);
    }
  } else {
    advice.push("Approval strategy: there are no pending requests, so the UN can focus on country setup, weekly economy, and article moderation.");
  }

  if (wars.length || lowerQuestion.includes("war")) {
    advice.push(wars.length
      ? `War strategy: monitor ${wars.map((war) => `${state.countries[war.attackerId]?.name || "Unknown"} vs ${state.countries[war.defenderId]?.name || "Unknown"}`).join(", ")}. Consider peacekeeping for unstable countries and deny escalations that lack clear terms.`
      : "War strategy: no active wars. Keep war declarations strict: require objectives, limits, and peace conditions before approval.");
  }

  if (lowStability.length || lowerQuestion.includes("stability")) {
    advice.push(`Stability risk: ${lowStability.map((country) => `${country.name} (${country.stability}%)`).join(", ") || "no major low-stability countries"}. Consider peacekeeping, aid, or slower military approvals.`);
  }

  if (lowTreasury.length || lowerQuestion.includes("economy") || lowerQuestion.includes("money")) {
    advice.push(`Economy strategy: ${lowTreasury.map((country) => `${country.name} treasury $${money.format(country.treasury)}T`).join(", ") || "most treasuries look stable"}. Use UN loans for countries with negative or low treasury, but track debt growth.`);
  }

  advice.push(`Power balance: the strongest economies are ${strongEconomies.map((country) => `${country.name} ($${money.format(country.gdp)}T GDP)`).join(", ")}. Watch alliances around these countries because they can shape the game quickly.`);
  advice.push("Recommended UN move: approve helpful economic requests, deny vague military requests, unlock advanced tiers only for players with clear strategy, and publish a short resolution explaining the next world priority.");

  return advice.map((item) => `<p>${escapeHtml(item)}</p>`).join("");
}

function renderPlayers() {
  const profiles = Object.values(state.playerProfiles || {});
  const visibleProfiles = profiles.filter((profile) => matchesSearch(profile.name, profile.email, profile.role, state.countries[profile.countryId]?.name));
  const otherProfiles = profiles.filter((profile) => profile.id !== playerId);
  playersList.innerHTML = visibleProfiles
    .map((profile) => {
      const country = state.countries[profile.countryId];
      const online = Boolean(state.players?.[profile.id]);
      const avatar = profile.avatarUrl
        ? `<img src="${profile.avatarUrl}" alt="" />`
        : `<span>${initials(profile.name)}</span>`;
      return `
        <article class="player-row">
          <div class="player-avatar ${online ? "online-avatar" : ""}">${avatar}${online ? `<span class="online-dot"></span>` : ""}</div>
          <div>
            <strong>${escapeHtml(profile.name)}</strong>
            <p>${escapeHtml(country?.name || "United Nations")} · ${escapeHtml(profile.role)}${profile.canWriteArticles ? " · writer" : ""}</p>
            <small>${profile.lastSeen ? `Last seen ${new Date(profile.lastSeen).toLocaleString()}` : "Not logged in yet"}</small>
          </div>
        </article>
      `;
    })
    .join("") || `<div class="message">No players match your search.</div>`;

  directPlayerSelect.innerHTML = otherProfiles
    .map((profile) => `<option value="${profile.id}">${escapeHtml(profile.name)}</option>`)
    .join("");
  if (!otherProfiles.some((profile) => profile.id === selectedDirectPlayerId)) {
    selectedDirectPlayerId = otherProfiles[0]?.id || "";
  }
  const selectedDirectId = selectedDirectPlayerId;
  if (selectedDirectId) directPlayerSelect.value = selectedDirectId;
  const directMessages = (state.directChats || []).filter((message) => {
    const pair = [message.fromPlayerId, message.toPlayerId];
    return pair.includes(playerId) && pair.includes(selectedDirectId);
  });
  directChatLog.innerHTML = selectedDirectId
    ? directMessages
        .map((message) => `
          <article class="chat-message ${message.fromPlayerId === playerId ? "mine" : ""}">
            <div class="player-avatar"><span>${initials(message.fromName)}</span></div>
            <div>
              <strong>${escapeHtml(message.fromName)} <small>${new Date(message.at).toLocaleTimeString()}</small></strong>
              <p>${escapeHtml(message.text)}</p>
            </div>
          </article>
        `)
        .join("") || `<div class="message">No direct messages with this player yet.</div>`
    : `<div class="message">No other players to message yet.</div>`;
  directChatLog.scrollTop = directChatLog.scrollHeight;

  chatLog.innerHTML = (state.chat || [])
    .slice(-60)
    .map((message) => {
      const country = state.countries[message.countryId]?.name || (message.role === "un" ? "United Nations" : "World");
      const avatar = message.avatarUrl
        ? `<img src="${message.avatarUrl}" alt="" />`
        : `<span>${initials(message.name)}</span>`;
      return `
        <article class="chat-message">
          <div class="player-avatar">${avatar}</div>
          <div>
            <strong>${escapeHtml(message.name)} <small>${escapeHtml(country)} · ${new Date(message.at).toLocaleTimeString()}</small></strong>
            <p>${escapeHtml(message.text)}</p>
          </div>
        </article>
      `;
    })
    .join("") || `<div class="message">No chat messages yet.</div>`;
  chatLog.scrollTop = chatLog.scrollHeight;
}

function renderProfile() {
  const player = myPlayer();
  const profile = myProfile();
  const country = player?.countryId ? state.countries[player.countryId] : null;
  if (!player || !profile) return;
  profileAvatar.innerHTML = profile.avatarUrl ? `<img src="${profile.avatarUrl}" alt="" />` : initials(profile.name);
  profileName.textContent = profile.name;
  profileMeta.textContent = `${country?.name || "United Nations"} · ${player.role}${profile.canWriteArticles ? " · writer" : ""}`;
  if (document.activeElement !== profileNameInput) profileNameInput.value = profile.name;
}

function renderSettings() {
  const profile = myProfile();
  themeSelect.value = profile?.theme || localStorage.getItem("worldConquerTheme") || "light";
}

function renderViews() {
  if (activeView === "control" && !isAdmin()) activeView = "dashboard";
  markTabRead(activeView);
  document.querySelectorAll(".tab").forEach((button) => {
    if (button.dataset.view === "control") button.hidden = !isAdmin();
    button.classList.toggle("active", button.dataset.view === activeView);
  });
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === `${activeView}View`);
  });
  renderTabBadges();
}

function renderAdmin() {
  const country = selectedCountry();
  adminCountry.value = country.id;
  adminLeader.value = country.ownerName === "Available" ? "" : country.ownerName;
  adminEmail.value = country.assignedEmail || "";
  adminController.value = country.controller;
  npcStrategy.value = country.npcStrategy || "balanced";
  const point = state.mapPoints.find((item) => item.id === country.id);
  if (point) {
    if (!newLat.value) newLat.value = 0;
    if (!newLon.value) newLon.value = 0;
  }
  writerPermission.checked = Boolean(state.playerProfiles[country.assignedEmail]?.canWriteArticles);
  adminHint.textContent = `Selected: ${country.name}. Admin actions will affect this country.`;

  statEditor.innerHTML = statFields
    .map(([key, label]) => `
      <label>
        ${label}
        <input data-stat="${key}" type="number" step="0.01" value="${country[key] ?? 0}" />
      </label>
    `)
    .join("");

  profileList.innerHTML = Object.values(state.playerProfiles)
    .map((profile) => {
      const assigned = state.countries[profile.countryId]?.name || "No country";
      return `<div class="profile-row"><strong>${escapeHtml(profile.name)}</strong><span>${escapeHtml(profile.email)}</span><span>${assigned} · ${profile.role}${profile.canWriteArticles ? " · writer" : ""}</span></div>`;
    })
    .join("");
}

function render() {
  if (!state) return;
  if (!state.countries[selectedCountryId]) selectedCountryId = state.countries.bharat ? "bharat" : Object.keys(state.countries)[0];
  document.body.classList.toggle("logged-out", !myPlayer());
  document.body.classList.toggle("logged-in", Boolean(myPlayer()));
  appLayout.hidden = !myPlayer();
  loginPanel.hidden = Boolean(myPlayer());
  applyTheme();
  week.textContent = state.week;
  nextEconomy.textContent = `Next economy update: ${new Date(state.nextEconomyUpdate).toLocaleString()}`;
  passwordPanel.style.display = "grid";
  renderSelectors();
  renderMap();
  renderStats();
  renderCountries();
  renderEconomy();
  renderUN();
  renderDiplomacy();
  renderArticles();
  renderDashboardGlobePreview();
  renderDashboardOnlinePlayers();
  renderUnions();
  renderMessages();
  renderPlayers();
  renderProfile();
  renderSettings();
  renderAdmin();
  renderViews();
  renderSearchResults();
}

async function postJson(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

loginButton.addEventListener("click", async () => {
  try {
    const data = await postJson("/api/login", { email: loginEmail.value, password: loginPassword.value });
    playerId = data.playerId;
    localStorage.setItem("worldConquerPlayerId", playerId);
    state = data.state;
    render();
  } catch (error) {
    loginNote.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
  }
});

ownerButton.addEventListener("click", () => {
  loginEmail.value = "admin@worldconquer.local";
  loginPassword.focus();
  activeView = "control";
  render();
});

logoutButton.addEventListener("click", () => {
  playerId = "";
  localStorage.removeItem("worldConquerPlayerId");
  activeView = "dashboard";
  render();
});

changePasswordButton.addEventListener("click", async () => {
  try {
    state = await postJson("/api/change-password", {
      playerId,
      currentPassword: currentPassword.value,
      newPassword: newPassword.value
    });
    currentPassword.value = "";
    newPassword.value = "";
    passwordHint.textContent = "Password updated.";
  } catch (error) {
    passwordHint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
  }
});

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    activeView = button.dataset.view;
    render();
  });
});

document.querySelectorAll("[data-view-shortcut]").forEach((button) => {
  button.addEventListener("click", () => {
    activeView = button.dataset.viewShortcut;
    render();
  });
});

document.querySelectorAll("[data-diplomacy-tool]").forEach((button) => {
  button.addEventListener("click", () => {
    activeDiplomacyTool = button.dataset.diplomacyTool;
    render();
  });
});

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await postJson("/api/action", {
        playerId,
        action: button.dataset.action,
        note: speechText?.value || ""
      });
      if (speechText) speechText.value = "";
    } catch (error) {
      hint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
    }
  });
});

document.querySelectorAll("[data-admin-action]").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      const action = button.dataset.adminAction;
      const statsPayload = {};
      statEditor.querySelectorAll("[data-stat]").forEach((input) => {
        statsPayload[input.dataset.stat] = input.value;
      });
      state = await postJson("/api/admin", {
        playerId,
        admin: isAdmin(),
        action,
        countryId: adminCountry.value || selectedCountryId,
        leaderName: adminLeader.value,
        email: adminEmail.value,
        password: adminPassword.value,
        role: adminController.value === "un" ? "un" : adminController.value === "admin" ? "admin" : "player",
        canWriteArticles: writerPermission.checked,
        controller: adminController.value,
        npcStrategy: npcStrategy.value,
        newCountryName: newCountryName.value,
        newGovernment: newGovernment.value,
        newCountryColor: newCountryColor.value,
        newCountryEmail: newCountryEmail?.value || "",
        newCountryLeader: newCountryLeader?.value || "",
        newCountryPassword: newCountryPassword?.value || "",
        newCountryController: newCountryController?.value || "player",
        newCountryNpcStrategy: newCountryNpcStrategy?.value || "balanced",
        newCountryCanWriteArticles: Boolean(newCountryWriterPermission?.checked),
        newGdp: newGdp.value,
        newPopulation: newPopulation.value,
        newLat: newLat.value,
        newLon: newLon.value,
        editCountryName: newCountryName.value,
        editGovernment: newGovernment.value,
        editCountryColor: newCountryColor.value,
        editLat: newLat.value,
        editLon: newLon.value,
        stats: statsPayload,
        title: action === "createUnion" ? unionTitle?.value || "" : resolutionTitle.value,
        body: resolutionBody.value,
        unionTitle: unionTitle?.value || "",
        imageUrl: unionImage?.value || "",
        leaderCountryId: unionLeader?.value || "",
        contributionPercent: unionContribution?.value || 0,
        enemies: unionEnemies?.value || "",
        description: unionDescription?.value || ""
      });
      if (action === "unResolution") {
        resolutionTitle.value = "";
        resolutionBody.value = "";
      }
      if (action === "createUnion") {
        unionTitle.value = "";
        unionImage.value = "";
        unionEnemies.value = "";
        unionDescription.value = "";
      }
      if (action === "createCountry") {
        newCountryName.value = "";
        newGovernment.value = "";
        newCountryColor.value = "#0f766e";
        if (newCountryEmail) newCountryEmail.value = "";
        if (newCountryLeader) newCountryLeader.value = "";
        if (newCountryPassword) newCountryPassword.value = "";
        if (newCountryController) newCountryController.value = "player";
        if (newCountryNpcStrategy) newCountryNpcStrategy.value = "balanced";
        if (newCountryWriterPermission) newCountryWriterPermission.checked = false;
        newGdp.value = "1";
        newPopulation.value = "5";
        newLat.value = "0";
        newLon.value = "0";
      }
      if (action === "profile" || action === "setPassword") adminPassword.value = "";
      render();
    } catch (error) {
      adminHint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
    }
  });
});

submitDiplomacy.addEventListener("click", async () => {
  try {
    const type = activeDiplomacyTool === "alliance" ? relationshipType.value : activeDiplomacyTool;
    await postJson("/api/diplomacy", {
      playerId,
      type,
      targetCountryId: diplomacyTools[activeDiplomacyTool].target ? diplomacyTarget.value : "",
      title: diplomacyTitle.value || diplomacyTools[activeDiplomacyTool].title,
      terms: diplomacyTerms.value
    });
    diplomacyTitle.value = "";
    diplomacyTerms.value = "";
    diplomacyHint.textContent = "Submitted to the United Nations for approval.";
  } catch (error) {
    diplomacyHint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
  }
});

relationshipType.addEventListener("change", () => {
  renderDiplomacy();
  updateSubmitCostLabel();
});
diplomacyTitle.addEventListener("input", updateSubmitCostLabel);
diplomacyTerms.addEventListener("input", updateSubmitCostLabel);

publishArticle.addEventListener("click", async () => {
  try {
    if (editingArticleId) {
      await postJson("/api/article-admin", {
        playerId,
        admin: isAdmin(),
        action: "edit",
        articleId: editingArticleId,
        title: articleTitle.value,
        body: articleBody.value,
        imageUrl: articleImageUrl.value,
        breaking: articleBreaking.checked
      });
      editingArticleId = "";
    } else {
      await postJson("/api/article", {
        playerId,
        title: articleTitle.value,
        body: articleBody.value,
        imageUrl: articleImageUrl.value,
        breaking: articleBreaking.checked
      });
    }
    articleTitle.value = "";
    articleBody.value = "";
    articleImageUrl.value = "";
    articleBreaking.checked = false;
  } catch (error) {
    articleHint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
  }
});

cancelArticleEdit.addEventListener("click", () => {
  editingArticleId = "";
  articleTitle.value = "";
  articleBody.value = "";
  articleImageUrl.value = "";
  articleBreaking.checked = false;
  articleHint.textContent = "Edit cancelled.";
  renderArticles();
});

document.querySelectorAll("[data-format]").forEach((button) => {
  button.addEventListener("click", () => {
    const format = button.dataset.format;
    const snippets = {
      title: "# ",
      heading: "\n## ",
      bold: "**bold text**",
      italic: "*italic text*",
      list: "\n- ",
      quote: "\n> "
    };
    articleBody.setRangeText(snippets[format] || "", articleBody.selectionStart, articleBody.selectionEnd, "end");
    articleBody.focus();
  });
});

articleBody.addEventListener("input", () => {
  const words = articleBody.value.trim().split(/\s+/).filter(Boolean).length;
  writingCount.textContent = words > 0 ? "1" : "0";
  proofingText.textContent = words > 12 ? "Article length looks good. Check names, dates, and claims before publishing." : "Writing checks appear here as you type.";
});

checkArticle.addEventListener("click", () => {
  const words = articleBody.value.trim().split(/\s+/).filter(Boolean).length;
  const cleaned = grammarClean(articleBody.value);
  const changed = cleaned !== articleBody.value.trim().replace(/\s+/g, " ");
  articleHint.textContent = words < 25
    ? "Add more detail before publishing."
    : changed
      ? "Grammar notes found. Use AI Grammar + Rewrite to clean them."
      : "No major grammar notes.";
  proofingText.textContent = changed ? cleaned : "No major grammar changes found.";
});

improveArticle.addEventListener("click", () => {
  if (!articleBody.value.trim()) {
    articleHint.textContent = "Write a draft first, then improve it.";
    return;
  }
  const beforeWords = articleBody.value.trim().split(/\s+/).filter(Boolean).length;
  const improved = rewriteArticle(articleBody.value);
  articleBody.value = improved;
  const afterWords = improved.split(/\s+/).filter(Boolean).length;
  writingCount.textContent = afterWords > 0 ? "1" : "0";
  proofingText.textContent = `AI rewrite applied. Grammar cleaned, wording tightened, and ${Math.abs(afterWords - beforeWords)} word${Math.abs(afterWords - beforeWords) === 1 ? "" : "s"} changed.`;
  articleHint.textContent = "AI grammar and rewrite pass complete. Review names, numbers, and claims before publishing.";
});

uploadImageButton.addEventListener("click", () => articleUpload.click());
articleUpload.addEventListener("change", () => {
  articleHint.textContent = articleUpload.files[0] ? `Selected image: ${articleUpload.files[0].name}` : "No image selected.";
});

sendChat.addEventListener("click", async () => {
  try {
    await postJson("/api/chat", { playerId, text: chatInput.value });
    chatInput.value = "";
    chatHint.textContent = "Sent.";
  } catch (error) {
    chatHint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
  }
});

chatInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") sendChat.click();
});

sendDirectChat.addEventListener("click", async () => {
  try {
    await postJson("/api/direct-chat", {
      playerId,
      toPlayerId: directPlayerSelect.value,
      text: directChatInput.value
    });
    directChatInput.value = "";
    directChatHint.textContent = "Sent.";
  } catch (error) {
    directChatHint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
  }
});

directChatInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") sendDirectChat.click();
});

directPlayerSelect.addEventListener("change", () => {
  selectedDirectPlayerId = directPlayerSelect.value;
  renderPlayers();
});

saveSettings.addEventListener("click", async () => {
  try {
    localStorage.setItem("worldConquerTheme", themeSelect.value);
    state = await postJson("/api/profile", { playerId, theme: themeSelect.value });
    settingsHint.textContent = "Theme saved.";
    applyTheme();
    render();
  } catch (error) {
    settingsHint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
  }
});

saveProfile.addEventListener("click", async () => {
  try {
    const body = { playerId, name: profileNameInput.value };
    const file = profileImageInput.files[0];
    if (file) {
      body.avatarUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.addEventListener("load", () => resolve(String(reader.result || "")));
        reader.addEventListener("error", reject);
        reader.readAsDataURL(file);
      });
    }
    state = await postJson("/api/profile", body);
    profileImageInput.value = "";
    profileHint.textContent = "Profile saved.";
    render();
  } catch (error) {
    profileHint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
  }
});

adminAiButton?.addEventListener("click", () => {
  adminAiAdvice.innerHTML = buildAdminAiAdvice(adminAiQuestion.value);
});

unionGrid?.addEventListener("click", async (event) => {
  const playerButton = event.target.closest("[data-union-action]");
  const adminButton = event.target.closest("[data-union-admin]");
  try {
    if (playerButton) {
      const unionId = playerButton.dataset.unionId;
      const action = playerButton.dataset.unionAction;
      const body = {
        playerId,
        unionId,
        unionAction: action,
        amount: unionGrid.querySelector(`[data-union-donate="${unionId}"]`)?.value || unionGrid.querySelector(`[data-union-member-amount="${unionId}"]`)?.value || "",
        targetCountryId: unionGrid.querySelector(`[data-union-target="${unionId}"]`)?.value || "",
        text: unionGrid.querySelector(`[data-union-chat="${unionId}"]`)?.value || "",
        description: unionGrid.querySelector(`[data-union-description="${unionId}"]`)?.value || ""
      };
      state = await postJson("/api/union", body);
      render();
    }
    if (adminButton) {
      const unionId = adminButton.dataset.unionId;
      state = await postJson("/api/admin", {
        playerId,
        admin: isAdmin(),
        action: "unionAdmin",
        unionId,
        unionAction: adminButton.dataset.unionAdmin,
        countryId: adminButton.dataset.countryId || "",
        title: unionGrid.querySelector(`[data-union-title="${unionId}"]`)?.value || "",
        imageUrl: unionGrid.querySelector(`[data-union-image="${unionId}"]`)?.value || "",
        leaderCountryId: unionGrid.querySelector(`[data-union-leader="${unionId}"]`)?.value || "",
        description: unionGrid.querySelector(`[data-union-admin-description="${unionId}"]`)?.value || "",
        contributionPercent: unionGrid.querySelector(`[data-union-percent="${unionId}"]`)?.value || "",
        enemies: unionGrid.querySelector(`[data-union-enemies="${unionId}"]`)?.value || ""
      });
      render();
    }
  } catch (error) {
    hint.innerHTML = `<span class="error">${escapeHtml(error.message)}</span>`;
  }
});

adminCountry.addEventListener("change", () => {
  selectedCountryId = adminCountry.value;
  render();
});

searchInput.addEventListener("input", () => {
  renderSearchResults();
  renderCountries();
  renderEconomy();
  renderPlayers();
});

searchResults?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-search-view]");
  if (!button) return;
  activeView = button.dataset.searchView;
  if (activeView === "countries" || activeView === "economy") selectedCountryId = button.dataset.searchId;
  if (activeView === "write") {
    const article = state.articles.find((item) => item.id === button.dataset.searchId);
    if (article && isAdmin()) {
      editingArticleId = article.id;
      articleTitle.value = article.title;
      articleBody.value = article.body;
      articleImageUrl.value = article.imageUrl || "";
      articleBreaking.checked = Boolean(article.breaking);
    }
  }
  searchResults.hidden = true;
  render();
});

async function boot() {
  const response = await fetch("/api/state");
  state = await response.json();
  if (!state.players[playerId]) playerId = "";
  if (!state.countries[selectedCountryId]) selectedCountryId = "bharat";
  lastActivity = tabActivity(state);
  render();

  const events = new EventSource("/events");
  events.onmessage = (event) => {
    const nextState = JSON.parse(event.data);
    updateUnreadActivity(nextState);
    state = nextState;
    if (playerId && !state.players[playerId]) playerId = "";
    render();
  };
}

boot();
