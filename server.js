import http from "node:http";
import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "public");
const bundledDataPath = path.join(__dirname, "world-state.json");
const bundledBackupDataPath = path.join(__dirname, "world-state.backup.json");
const writableDir = process.env.VERCEL ? path.join("/tmp", "world-conquer") : __dirname;
const dataPath = path.join(writableDir, "world-state.json");
const backupDataPath = path.join(writableDir, "world-state.backup.json");
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "0.0.0.0";
const oneWeekMs = 7 * 24 * 60 * 60 * 1000;

const countries = {
  bharat: country("bharat", "Bharat Empire", "#111827", "Empire", 62, 29.6, 1.1, 296, 78, 2.8, 20.4, 5.7, 64, 22.1, 21.2, 78.9, 4.8, 20.6, 12, 78.9, 14, 8.0, 21, 77),
  usa: country("usa", "United States", "#2563eb", "Federal Republic", 241, 336, 1.9, 424, 74, 2.1, 28.9, 3.9, 91, 88.2, 74.5, 83.1, 2.2, 18.0, 7, 83.1, -36, 37.1, 38, 96),
  china: country("china", "China", "#dc2626", "People's Republic", 181, 1410, 2.4, 571, 69, 3.6, 12.8, 5.1, 88, 55.4, 64.2, 71.8, 3.1, 24.2, 10, 71.8, 58, 8.6, 22, 93),
  brazil: country("brazil", "Brazil", "#16a34a", "Republic", 21, 216, 0.36, 208, 72, 2.4, 9.7, 7.8, 66, 31.2, 47.8, 61.2, 5.4, 25.5, 18, 61.2, 6, 9.7, 32, 62),
  france: country("france", "France", "#7c3aed", "Republic", 31, 68, 0.42, 92, 81, 1.7, 45.6, 7.1, 84, 71.3, 79.9, 86.4, 2.1, 24.6, 6, 86.4, -8, 45.6, 34, 88),
  egypt: country("egypt", "Egypt", "#d97706", "Republic", 4.8, 112, 0.44, 64, 66, 3.3, 4.3, 7.0, 49, 23.1, 37.6, 52.8, 8.9, 31.4, 21, 52.8, -12, 4.3, 28, 51),
  nigeria: country("nigeria", "Nigeria", "#059669", "Federal Republic", 4.2, 229, 0.22, 41, 62, 3.9, 1.8, 4.2, 42, 18.4, 31.2, 47.5, 11.1, 36.2, 32, 47.5, 9, 1.8, 26, 44),
  russia: country("russia", "Russia", "#475569", "Federation", 20, 144, 1.5, 293, 58, 1.4, 13.9, 3.2, 73, 40.6, 56.4, 62.7, 6.2, 19.6, 16, 62.7, 28, 13.9, 41, 82),
  japan: country("japan", "Japan", "#e11d48", "Constitutional Monarchy", 42, 124, 0.24, 38, 86, 0.8, 33.9, 2.6, 90, 82.1, 86.8, 89.1, 1.9, 29.7, 4, 89.1, 2, 33.9, 42, 91),
  australia: country("australia", "Australia", "#0891b2", "Commonwealth", 17, 27, 0.09, 77, 84, 2.2, 63.0, 4.0, 82, 74.4, 81.0, 87.6, 3.4, 18.2, 5, 87.6, 18, 63.0, 33, 86)
};

Object.assign(countries, {
  canada: country("canada", "Canada", "#ef4444", "Federal Monarchy", 22, 40, 0.07, 181, 86, 2.0, 55.0, 5.2, 88, 72, 82, 88, 2.5, 21, 6, 88, 12, 55, 41, 87),
  mexico: country("mexico", "Mexico", "#15803d", "Federal Republic", 18, 129, 0.28, 76, 70, 2.6, 14.0, 3.5, 72, 44, 55, 67, 4.8, 22, 18, 67, -7, 14, 30, 63),
  uk: country("uk", "United Kingdom", "#1d4ed8", "Constitutional Monarchy", 34, 68, 0.18, 50, 82, 1.5, 50.0, 4.1, 86, 76, 83, 87, 2.9, 24, 6, 87, -18, 50, 40, 90),
  germany: country("germany", "Germany", "#111827", "Federal Republic", 46, 84, 0.18, 70, 84, 1.4, 54.8, 3.1, 89, 86, 88, 88, 2.4, 25, 5, 88, 32, 54.8, 45, 92),
  italy: country("italy", "Italy", "#16a34a", "Republic", 22, 59, 0.17, 61, 78, 1.1, 37.3, 7.6, 83, 71, 77, 84, 3.0, 26, 8, 84, 10, 37.3, 47, 84),
  spain: country("spain", "Spain", "#f59e0b", "Constitutional Monarchy", 16, 48, 0.12, 67, 80, 1.8, 33.3, 11.6, 82, 67, 76, 84, 3.1, 25, 9, 84, 4, 33.3, 44, 82),
  turkey: country("turkey", "Turkey", "#dc2626", "Republic", 11, 86, 0.42, 54, 67, 3.0, 12.8, 9.0, 74, 55, 59, 69, 8.1, 23, 16, 69, -20, 12.8, 32, 70),
  iran: country("iran", "Iran", "#059669", "Republic", 4, 89, 0.61, 42, 55, 2.5, 4.5, 9.8, 69, 38, 45, 61, 15.0, 18, 20, 61, 9, 4.5, 33, 62),
  saudi: country("saudi", "Saudi Arabia", "#047857", "Monarchy", 11, 37, 0.25, 65, 72, 2.7, 29.7, 5.6, 78, 67, 72, 76, 3.2, 12, 5, 76, 48, 29.7, 31, 79),
  southafrica: country("southafrica", "South Africa", "#f97316", "Republic", 4.2, 61, 0.07, 39, 61, 1.5, 6.9, 29.2, 70, 39, 49, 57, 5.8, 27, 24, 57, -3, 6.9, 28, 58),
  kenya: country("kenya", "Kenya", "#be123c", "Republic", 1.1, 55, 0.03, 26, 64, 4.5, 2.0, 5.4, 61, 29, 38, 51, 6.0, 21, 27, 51, -2, 2.0, 21, 47),
  argentina: country("argentina", "Argentina", "#38bdf8", "Republic", 6.4, 46, 0.08, 74, 63, 2.1, 13.9, 7.0, 76, 42, 52, 67, 10.8, 24, 21, 67, 5, 13.9, 32, 66),
  colombia: country("colombia", "Colombia", "#eab308", "Republic", 3.7, 52, 0.29, 31, 67, 3.1, 7.1, 9.6, 70, 37, 48, 62, 6.7, 22, 19, 62, -4, 7.1, 31, 61),
  indonesia: country("indonesia", "Indonesia", "#b91c1c", "Republic", 14, 278, 0.4, 88, 73, 4.9, 5.0, 5.2, 72, 50, 56, 65, 4.1, 18, 12, 65, 22, 5.0, 30, 72),
  vietnam: country("vietnam", "Vietnam", "#dc2626", "Socialist Republic", 4.3, 99, 0.48, 37, 76, 5.4, 4.3, 2.3, 75, 54, 58, 68, 3.6, 19, 10, 68, 19, 4.3, 32, 74),
  thailand: country("thailand", "Thailand", "#7c3aed", "Constitutional Monarchy", 5.4, 72, 0.36, 32, 74, 3.3, 7.5, 1.1, 74, 49, 61, 71, 2.8, 18, 9, 71, 13, 7.5, 40, 72),
  philippines: country("philippines", "Philippines", "#2563eb", "Republic", 4.4, 117, 0.15, 29, 68, 5.1, 3.8, 4.5, 68, 40, 46, 60, 4.4, 17, 18, 60, -6, 3.8, 26, 63),
  pakistan: country("pakistan", "Pakistan", "#065f46", "Federal Republic", 3.8, 241, 0.65, 28, 57, 3.8, 1.6, 6.3, 49, 25, 31, 45, 12.2, 16, 32, 45, -16, 1.6, 22, 50),
  bangladesh: country("bangladesh", "Bangladesh", "#047857", "Republic", 4.6, 173, 0.17, 18, 65, 5.6, 2.7, 4.7, 58, 35, 42, 55, 7.5, 15, 24, 55, -5, 2.7, 27, 57),
  southkorea: country("southkorea", "South Korea", "#2563eb", "Republic", 18, 52, 0.5, 26, 82, 2.0, 34.6, 2.8, 91, 85, 89, 87, 2.6, 20, 5, 87, 25, 34.6, 44, 94),
  poland: country("poland", "Poland", "#dc2626", "Republic", 8.1, 38, 0.19, 32, 77, 2.7, 21.3, 3.0, 81, 63, 71, 78, 4.0, 21, 7, 78, 6, 21.3, 42, 78),
  ukraine: country("ukraine", "Ukraine", "#2563eb", "Republic", 2.1, 37, 0.7, 49, 54, 4.0, 5.7, 9.1, 72, 39, 41, 56, 8.5, 18, 18, 56, -9, 5.7, 41, 64)
});

const mapPoints = [
  { id: "usa", lat: 39, lon: -98 },
  { id: "brazil", lat: -10, lon: -52 },
  { id: "france", lat: 46, lon: 2 },
  { id: "egypt", lat: 27, lon: 30 },
  { id: "nigeria", lat: 9, lon: 8 },
  { id: "russia", lat: 61, lon: 90 },
  { id: "china", lat: 35, lon: 104 },
  { id: "bharat", lat: 21, lon: 78 },
  { id: "japan", lat: 37, lon: 138 },
  { id: "australia", lat: -25, lon: 134 }
];

mapPoints.push(
  { id: "canada", lat: 57, lon: -106 },
  { id: "mexico", lat: 23, lon: -102 },
  { id: "uk", lat: 55, lon: -3 },
  { id: "germany", lat: 51, lon: 10 },
  { id: "italy", lat: 42, lon: 12 },
  { id: "spain", lat: 40, lon: -4 },
  { id: "turkey", lat: 39, lon: 35 },
  { id: "iran", lat: 32, lon: 53 },
  { id: "saudi", lat: 24, lon: 45 },
  { id: "southafrica", lat: -30, lon: 25 },
  { id: "kenya", lat: 0, lon: 37 },
  { id: "argentina", lat: -38, lon: -64 },
  { id: "colombia", lat: 4, lon: -74 },
  { id: "indonesia", lat: -2, lon: 118 },
  { id: "vietnam", lat: 16, lon: 106 },
  { id: "thailand", lat: 15, lon: 101 },
  { id: "philippines", lat: 13, lon: 122 },
  { id: "pakistan", lat: 30, lon: 70 },
  { id: "bangladesh", lat: 24, lon: 90 },
  { id: "southkorea", lat: 36, lon: 128 },
  { id: "poland", lat: 52, lon: 19 },
  { id: "ukraine", lat: 49, lon: 32 }
);

const state = {
  week: 1,
  startedAt: Date.now(),
  nextEconomyUpdate: Date.now() + oneWeekMs,
  countries,
  mapPoints,
  players: {
    owner: { id: "owner", name: "United Nations Admin", email: "admin@worldconquer.local", role: "un", countryId: "", canWriteArticles: true, mustChangePassword: false }
  },
  playerProfiles: {
    "admin@worldconquer.local": {
      id: "owner",
      name: "United Nations Admin",
      email: "admin@worldconquer.local",
      role: "un",
      countryId: "",
      canWriteArticles: true,
      mustChangePassword: false,
      passwordHash: hashPassword("admin2026")
    }
  },
  diplomacy: [],
  wars: [],
  articles: [
    {
      id: "article-1",
      title: "World Conquer 2026 Opens",
      body: "The first world room is online. Admin can register players by email, assign countries, and authorize writers.",
      author: "United Nations Admin",
      countryId: "",
      imageUrl: "",
      breaking: false,
      at: Date.now()
    }
  ],
  un: {
    secretary: "United Nations Admin",
    resolutions: [
      {
        id: "un-1",
        title: "Founding Charter",
        body: "The United Nations is active. Admin can publish resolutions, sanctions, peacekeeping notes, and weekly world events.",
        status: "active",
        votesFor: 1,
        votesAgainst: 0
      }
    ]
  },
  messages: [
    event("World room created. United Nations Admin has global admin access.")
  ],
  unions: [],
  chat: [],
  directChats: []
};

async function loadSavedState() {
  const candidates = [...new Set([dataPath, backupDataPath, bundledDataPath, bundledBackupDataPath])];
  for (const candidate of candidates) {
    try {
      const saved = JSON.parse(await readFile(candidate, "utf8"));
      Object.assign(state, saved);
      if (candidate === backupDataPath || candidate === bundledBackupDataPath) console.warn("Loaded backup world state.");
      return;
    } catch (error) {
      if (error.code !== "ENOENT") console.warn(`Could not load state from ${candidate}:`, error.message);
    }
  }
}

async function saveState() {
  const snapshot = JSON.stringify(state, null, 2);
  await mkdir(writableDir, { recursive: true });
  await writeFile(backupDataPath, snapshot);
  await writeFile(dataPath, snapshot);
}

await loadSavedState();
normalizeState();
await saveState();

function country(id, name, color, government, gdp, population, army, territory, stability, growth, gdpPerCapita, unemployment, literacy, industry, infrastructure, healthcare, inflation, taxRate, poverty, qualityOfLife, tradeBalance, incomePerCapita, medianAge, tech) {
  return {
    id,
    name,
    color,
    government,
    gdp,
    gdpLastWeek: gdp,
    gdpWeeklyChange: 0,
    gdpPerCapita,
    population,
    populationLastWeek: population,
    populationWeeklyChange: 0,
    populationGrowth: 0.16,
    army: 0,
    territory,
    stability,
    growth,
    unemployment,
    literacy,
    industry,
    infrastructure,
    healthcare,
    inflation,
    taxRate,
    poverty,
    qualityOfLife,
    tradeBalance,
    incomePerCapita,
    medianAge,
    tech,
    treasury: Math.round(gdp * 2.4),
    debt: 0,
    controller: "open",
    ownerName: "Available",
    assignedEmail: "",
    npcStrategy: "",
    sanctions: 0,
    unVotes: 1
  };
}

const makeCountry = country;

function hashPassword(password) {
  return createHash("sha256").update(String(password || "")).digest("hex");
}

function publicProfiles() {
  return Object.fromEntries(
    Object.entries(state.playerProfiles).map(([email, profile]) => [
      email,
      {
        id: profile.id,
        name: profile.name,
        email: profile.email,
        role: profile.role,
        countryId: profile.countryId,
        canWriteArticles: profile.canWriteArticles,
        mustChangePassword: profile.mustChangePassword,
        avatarUrl: profile.avatarUrl || "",
        theme: profile.theme || "light",
        lastSeen: profile.lastSeen || 0
      }
    ])
  );
}

function event(text) {
  return { at: Date.now(), text };
}

const clients = new Set();

function sendJson(res, status, data) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(data));
}

function publicState() {
  return {
    week: state.week,
    startedAt: state.startedAt,
    nextEconomyUpdate: state.nextEconomyUpdate,
    countries: state.countries,
    mapPoints: state.mapPoints,
    players: state.players,
    playerProfiles: publicProfiles(),
    diplomacy: state.diplomacy.slice(0, 60),
    wars: state.wars.slice(0, 40),
    articles: state.articles.slice(0, 40),
    un: state.un,
    unions: state.unions || [],
    messages: state.messages.slice(-80),
    chat: state.chat.slice(-80),
    directChats: state.directChats.slice(-160)
  };
}

function broadcast() {
  const payload = `data: ${JSON.stringify(publicState())}\n\n`;
  for (const client of clients) client.write(payload);
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString() || "{}");
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function cleanEmail(value) {
  return String(value || "").trim().toLowerCase().slice(0, 80);
}

function log(text) {
  state.messages.push(event(text));
  state.messages = state.messages.slice(-100);
}

function isAdmin(body) {
  const player = state.players[String(body?.playerId || "")];
  return body?.admin === true || body?.playerId === "owner" || player?.role === "admin" || player?.role === "un";
}

function round1(value) {
  return Math.round(value * 10) / 10;
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

function recalculateDerivedStats(country) {
  country.gdpPerCapita = round1((country.gdp * 1000) / Math.max(country.population, 0.1));
  country.incomePerCapita = round1(country.gdpPerCapita * clamp((country.qualityOfLife + country.infrastructure) / 180, 0.35, 1.2));
}

function ensureMilitaryFields(country) {
  country.reserve ??= 0;
  country.puppets ??= [];
  country.nukes ??= 0;
  country.armyTier ??= 0;
  country.navyTier ??= 0;
  country.airForceTier ??= 0;
  country.armyTierUnlocked ??= Math.max(3, country.armyTier || 0);
  country.navyTierUnlocked ??= Math.max(3, country.navyTier || 0);
  country.airForceTierUnlocked ??= Math.max(3, country.airForceTier || 0);
  country.researchProject ??= "";
  country.researchEndsWeek ??= 0;
  country.researchCost ??= 0;
  country.researchBranch ??= "";
  country.researchNextTier ??= 0;
  country.troopOrder ??= 0;
  country.troopOrderReadyWeek ??= 0;
}

function normalizeState() {
  state.migrations ??= {};
  state.countries ??= {};
  for (const [id, template] of Object.entries(countries)) {
    if (!state.countries[id]) state.countries[id] = JSON.parse(JSON.stringify(template));
  }
  state.mapPoints ??= [];
  for (const point of mapPoints) {
    if (!state.mapPoints.some((item) => item.id === point.id)) state.mapPoints.push({ ...point });
  }
  if (!state.migrations.zeroArmyDebt20260505) {
    for (const country of Object.values(state.countries)) {
      country.army = 0;
      country.debt = 0;
    }
    state.migrations.zeroArmyDebt20260505 = true;
  }
  state.wars ??= [];
  state.diplomacy ??= [];
  state.unions ??= [];
  state.chat ??= [];
  state.directChats ??= [];
  for (const union of state.unions) {
    union.bank ??= 0;
    union.contributionPercent ??= 1;
    union.memberCountryIds ??= union.leaderCountryId ? [union.leaderCountryId] : [];
    union.pendingCountryIds ??= [];
    union.enemies ??= [];
    union.chat ??= [];
    union.transactions ??= [];
    union.description ??= "";
    union.imageUrl ??= "";
  }
  state.mapPoints = state.mapPoints.filter((point) => state.countries[point.id]);
  for (const profile of Object.values(state.playerProfiles)) {
    profile.avatarUrl ??= "";
    profile.theme ??= "light";
    profile.lastSeen ??= 0;
  }
  for (const country of Object.values(state.countries)) {
    ensureMilitaryFields(country);
    recalculateDerivedStats(country);
  }
}

function requestAmount(text, fallback = 100) {
  const match = String(text || "").match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : fallback;
}

function hasExplicitAmount(text = "") {
  return /(\d+(?:\.\d+)?)/.test(String(text || ""));
}

function researchBranch(text = "") {
  const value = String(text || "").toLowerCase();
  if (value.includes("navy") || value.includes("naval") || value.includes("fleet")) return "navy";
  if (value.includes("air") || value.includes("airforce") || value.includes("air force") || value.includes("plane")) return "air";
  return "army";
}

function tierKey(branch) {
  if (branch === "navy") return "navyTier";
  if (branch === "air") return "airForceTier";
  return "armyTier";
}

function unlockKey(branch) {
  if (branch === "navy") return "navyTierUnlocked";
  if (branch === "air") return "airForceTierUnlocked";
  return "armyTierUnlocked";
}

function researchTierCost(nextTier) {
  if (nextTier <= 3) return 75 + (nextTier - 1) * 50;
  return 175 + (nextTier - 3) * 75;
}

function diplomacyCost(type, terms = "", country = null, title = "") {
  if (type === "troops") return round2(Math.max(0.01, requestAmount(terms) * 0.00012));
  if (type === "research" && country) {
    const branch = researchBranch(`${title} ${terms}`);
    return researchTierCost((country[tierKey(branch)] || 0) + 1);
  }
  if (type === "research") return 75;
  if (type === "nuclear") return Math.max(80, Math.ceil(requestAmount(terms, 80)));
  if (type === "aid" || type === "loan") return Math.max(1, Math.ceil(requestAmount(terms, 10)));
  if (type === "orders" && hasExplicitAmount(terms)) return Math.max(0, round2(requestAmount(terms, 0)));
  return 0;
}

function transactionLabel(value) {
  return `$${moneyNumber(value)}T`;
}

function moneyNumber(value) {
  return Number(value || 0).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function diplomacyDuration(type) {
  if (type === "troops") return 1;
  if (type === "research") return 3;
  if (type === "nuclear") return 5;
  return 0;
}

function applyDiplomacyEffects(item) {
  const from = state.countries[item.fromCountryId];
  const target = state.countries[item.targetCountryId];
  if (!from) return { ok: false, error: "Request country no longer exists." };
  ensureMilitaryFields(from);
  if (target) ensureMilitaryFields(target);

  const cost = Number(item.cost || diplomacyCost(item.type, item.terms));
  const requiresPayment = cost > 0 && item.type !== "loan";
  if (requiresPayment && from.treasury < cost) {
    item.status = "rejected";
    item.unNote = `${item.unNote ? `${item.unNote} · ` : ""}Auto-rejected: ${from.name} needs ${transactionLabel(cost)} but only has ${transactionLabel(from.treasury)} in treasury.`;
    return { ok: false, error: item.unNote };
  }

  let paid = false;
  const payFromTreasury = () => {
    if (!requiresPayment || paid) return;
    from.treasury = round2(Math.max(0, from.treasury - cost));
    paid = true;
  };

  if (item.type === "troops") {
    const amount = requestAmount(item.terms);
    payFromTreasury();
    from.troopOrder = Math.round(amount);
    from.troopOrderReadyWeek = state.week + diplomacyDuration(item.type);
    item.effect = `${transactionLabel(cost)} automatically paid from treasury. ${amount}K troops arrive in week ${from.troopOrderReadyWeek}.`;
  }

  if (item.type === "research") {
    const branch = researchBranch(`${item.title} ${item.terms}`);
    const nextTier = (from[tierKey(branch)] || 0) + 1;
    if (nextTier > (from[unlockKey(branch)] || 3)) {
      item.status = "rejected";
      item.unNote = `${item.unNote ? `${item.unNote} · ` : ""}UN must unlock ${branch} tier ${nextTier} before research can begin.`;
      return { ok: false, error: item.unNote };
    }
    payFromTreasury();
    from.researchProject = item.title;
    from.researchCost = cost;
    from.researchBranch = branch;
    from.researchNextTier = nextTier;
    from.researchEndsWeek = state.week + diplomacyDuration(item.type);
    item.effect = `${transactionLabel(cost)} automatically paid from treasury. ${branch} tier ${nextTier} research completes in week ${from.researchEndsWeek}.`;
  }

  if (item.type === "nuclear") {
    payFromTreasury();
    from.researchProject = item.title || "Nuclear capability research";
    from.researchCost = cost;
    from.researchEndsWeek = state.week + diplomacyDuration(item.type);
    item.effect = `${transactionLabel(cost)} automatically paid from treasury. Nuclear review completes in week ${from.researchEndsWeek}.`;
  }

  if (item.type === "loan") {
    from.treasury = round2(from.treasury + cost);
    from.debt = round2((from.debt || 0) + cost);
    item.effect = `${transactionLabel(cost)} UN loan deposited into treasury and added to national debt.`;
  }

  if (item.type === "aid" && target) {
    payFromTreasury();
    target.treasury = round2(target.treasury + cost);
    item.effect = `${transactionLabel(cost)} automatically paid from ${from.name}'s treasury and delivered to ${target.name}.`;
  }

  if (item.type === "orders" && cost > 0) {
    payFromTreasury();
    item.effect = `${transactionLabel(cost)} automatically paid from treasury for the approved strategic order.`;
  }

  if (item.type === "alliance" && target) {
    item.effect = `${from.name} and ${target.name} are now listed as allies.`;
  }

  if (item.type === "war") createWarRecord(item);

  return { ok: true };
}

function finishCountryProjects(country) {
  ensureMilitaryFields(country);
  if (country.troopOrderReadyWeek && state.week >= country.troopOrderReadyWeek) {
    country.reserve = Math.round(country.reserve + country.troopOrder);
    country.army = round2(country.army + country.troopOrder / 1000);
    log(`${country.name} received ${country.troopOrder}K ordered troops.`);
    country.troopOrder = 0;
    country.troopOrderReadyWeek = 0;
  }

  if (country.researchEndsWeek && state.week >= country.researchEndsWeek) {
    if (/nuclear/i.test(country.researchProject)) {
      country.nukes = Math.min(20, country.nukes + 1);
    } else if (country.researchBranch) {
      country[tierKey(country.researchBranch)] = Math.max(country[tierKey(country.researchBranch)] || 0, country.researchNextTier || 1);
    } else {
      country.armyTier = Math.min(5, country.armyTier + 1);
      country.tech = round1(clamp(country.tech + 4, 0, 100));
    }
    log(`${country.name} completed research: ${country.researchProject}.`);
    country.researchProject = "";
    country.researchEndsWeek = 0;
    country.researchCost = 0;
    country.researchBranch = "";
    country.researchNextTier = 0;
  }
}

function runUnionTransactions() {
  for (const union of state.unions || []) {
    const percent = clamp(Number(union.contributionPercent || 0), 0, 20);
    if (percent <= 0) continue;
    for (const countryId of union.memberCountryIds || []) {
      const country = state.countries[countryId];
      if (!country) continue;
      const amount = round2(Math.max(0, country.gdp * (percent / 100)));
      if (amount <= 0) continue;
      const paid = round2(Math.min(Math.max(0, country.treasury), amount));
      country.treasury = round2(country.treasury - paid);
      union.bank = round2((union.bank || 0) + paid);
      union.transactions.unshift({
        id: randomUUID(),
        type: "weekly-contribution",
        text: `AI collected ${transactionLabel(paid)} from ${country.name} for ${union.title}.`,
        at: Date.now()
      });
    }
    union.transactions = union.transactions.slice(0, 80);
  }
}

function runEconomyWeek(reason = "admin") {
  state.week += 1;
  state.nextEconomyUpdate = Date.now() + oneWeekMs;

  for (const country of Object.values(state.countries)) {
    finishCountryProjects(country);
    country.gdpLastWeek = country.gdp;
    country.populationLastWeek = country.population;

    const npcBoost = country.controller === "npc" ? 0.35 : 0;
    const stabilityBoost = (country.stability - 70) / 50;
    const infrastructureBoost = (country.infrastructure - 60) / 80;
    const unemploymentDrag = country.unemployment / 30;
    const sanctionDrag = country.sanctions * 0.45;
    const weeklyGrowth = clamp(country.growth + npcBoost + stabilityBoost + infrastructureBoost - unemploymentDrag - sanctionDrag, -4.5, 7.5) / 52;
    country.gdp = round2(Math.max(0.5, country.gdp * (1 + weeklyGrowth / 100)));
    country.gdpWeeklyChange = round2(country.gdp - country.gdpLastWeek);

    const weeklyPopulationGrowth = clamp(country.populationGrowth, -1.5, 3.5) / 52;
    country.population = round2(Math.max(0.1, country.population * (1 + weeklyPopulationGrowth / 100)));
    country.populationWeeklyChange = round2(country.population - country.populationLastWeek);

    country.treasury = Math.round(country.treasury + country.gdp * (country.taxRate / 100) - country.debt * 0.012);
    country.inflation = round1(clamp(country.inflation + (Math.random() - 0.45) + country.sanctions * 0.1, 0.5, 18));
    country.unemployment = round1(clamp(country.unemployment - country.growth / 80 + country.inflation / 120, 1, 35));
    country.stability = Math.round(clamp(country.stability + Math.sign(country.growth) - country.sanctions - Math.max(0, country.unemployment - 12) / 6, 10, 100));
    country.qualityOfLife = round1(clamp(country.qualityOfLife + (country.healthcare - 55) / 200 - country.poverty / 300, 5, 100));

    if (country.controller === "npc") {
      if (country.npcStrategy === "military") country.army = round2(country.army + 0.03);
      if (country.npcStrategy === "trade") country.tradeBalance = round1(country.tradeBalance + 1.2);
      if (country.npcStrategy === "science") country.tech = round1(clamp(country.tech + 1.1, 0, 100));
      if (country.npcStrategy === "balanced") country.stability = Math.round(clamp(country.stability + 1, 0, 100));
    }

    recalculateDerivedStats(country);
  }

  runUnionTransactions();

  log(`Week ${state.week} economy update ran by ${reason}. GDP, GDP/week, population/week, inflation, unemployment, treasury, and NPC effects were recalculated.`);
}

function applyPlayerAction(player, action, note = "") {
  const country = state.countries[player.countryId];
  if (!country && action !== "speech") return { ok: false, error: "You need an assigned country first." };

  if (action === "stimulus") {
    country.treasury -= 8;
    country.growth = round1(country.growth + 0.35);
    country.unemployment = round1(clamp(country.unemployment - 0.2, 1, 35));
    country.stability = Math.round(clamp(country.stability + 2, 0, 100));
    log(`${country.name} announced an economic stimulus package.`);
  }

  if (action === "defense") {
    country.treasury -= 6;
    country.army = round2(country.army + 0.05);
    country.stability = Math.round(clamp(country.stability - 1, 0, 100));
    log(`${country.name} expanded defense readiness.`);
  }

  if (action === "speech") {
    const cleanNote = String(note).trim().slice(0, 180);
    if (!cleanNote) return { ok: false, error: "Write a short announcement first." };
    country.stability = Math.round(clamp(country.stability + 1, 0, 100));
    log(`${country.name}: "${cleanNote}"`);
  }

  return { ok: true };
}

function findUnion(id) {
  return (state.unions || []).find((union) => union.id === String(id || ""));
}

function createUnion(body) {
  const leader = state.countries[String(body.leaderCountryId || "")];
  const title = String(body.title || "").trim().slice(0, 72);
  if (!title) return { ok: false, error: "Union title is required." };
  if (!leader) return { ok: false, error: "Choose a valid leader country." };
  const percent = clamp(Number(body.contributionPercent || 1), 0, 20);
  const union = {
    id: randomUUID(),
    title,
    imageUrl: String(body.imageUrl || "").trim().slice(0, 500),
    leaderCountryId: leader.id,
    leaderName: leader.name,
    description: String(body.description || "").trim().slice(0, 700),
    contributionPercent: percent,
    bank: 0,
    memberCountryIds: [leader.id],
    pendingCountryIds: [],
    enemies: String(body.enemies || "").split(",").map((item) => item.trim()).filter(Boolean).slice(0, 12),
    chat: [],
    transactions: [],
    createdAt: Date.now()
  };
  state.unions.unshift(union);
  log(`United Nations created union ${union.title}, led by ${leader.name}.`);
  return { ok: true };
}

function adminUnionAction(body) {
  const union = findUnion(body.unionId);
  if (!union) return { ok: false, error: "Union not found." };
  const country = state.countries[String(body.countryId || "")];
  if (body.unionAction === "deleteUnion") {
    state.unions = (state.unions || []).filter((item) => item.id !== union.id);
    log(`United Nations deleted union ${union.title}.`);
    return { ok: true };
  }
  if (body.unionAction === "approveJoin") {
    if (!country) return { ok: false, error: "Country not found." };
    union.pendingCountryIds = union.pendingCountryIds.filter((id) => id !== country.id);
    if (!union.memberCountryIds.includes(country.id)) union.memberCountryIds.push(country.id);
    union.transactions.unshift({ id: randomUUID(), type: "join-approved", text: `UN approved ${country.name} into ${union.title}.`, at: Date.now() });
    log(`United Nations approved ${country.name} into ${union.title}.`);
    return { ok: true };
  }
  if (body.unionAction === "denyJoin") {
    if (!country) return { ok: false, error: "Country not found." };
    union.pendingCountryIds = union.pendingCountryIds.filter((id) => id !== country.id);
    union.transactions.unshift({ id: randomUUID(), type: "join-denied", text: `UN denied ${country.name}'s request to join ${union.title}.`, at: Date.now() });
    log(`United Nations denied ${country.name}'s request to join ${union.title}.`);
    return { ok: true };
  }
  if (body.unionAction === "settings") {
    const nextTitle = String(body.title || union.title || "").trim().slice(0, 72);
    const nextLeader = state.countries[String(body.leaderCountryId || union.leaderCountryId || "")];
    if (!nextTitle) return { ok: false, error: "Union title is required." };
    if (!nextLeader) return { ok: false, error: "Choose a valid leader country." };
    union.title = nextTitle;
    union.imageUrl = String(body.imageUrl ?? union.imageUrl ?? "").trim().slice(0, 500);
    union.leaderCountryId = nextLeader.id;
    union.leaderName = nextLeader.name;
    if (!union.memberCountryIds.includes(nextLeader.id)) union.memberCountryIds.unshift(nextLeader.id);
    union.description = String(body.description ?? union.description ?? "").trim().slice(0, 700);
    union.contributionPercent = clamp(Number(body.contributionPercent ?? union.contributionPercent), 0, 20);
    union.enemies = String(body.enemies || "").split(",").map((item) => item.trim()).filter(Boolean).slice(0, 12);
    union.transactions.unshift({ id: randomUUID(), type: "settings", text: `UN updated ${union.title}'s details.`, at: Date.now() });
    return { ok: true };
  }
  return { ok: false, error: "Unknown union admin action." };
}

function playerUnionAction(player, body) {
  const country = state.countries[player.countryId];
  if (!country) return { ok: false, error: "You need an assigned country first." };
  const union = findUnion(body.unionId);
  if (!union) return { ok: false, error: "Union not found." };
  const isMember = union.memberCountryIds.includes(country.id);
  const isLeader = union.leaderCountryId === country.id;
  const action = String(body.unionAction || "");

  if (action === "join") {
    if (isMember) return { ok: false, error: "Your country is already in this union." };
    if (!union.pendingCountryIds.includes(country.id)) union.pendingCountryIds.push(country.id);
    union.transactions.unshift({ id: randomUUID(), type: "join-request", text: `${country.name} requested to join ${union.title}. UN approval required.`, at: Date.now() });
    log(`${country.name} requested to join ${union.title}.`);
    return { ok: true };
  }

  if (!isMember) return { ok: false, error: "Join this union before using its tools." };

  if (action === "donateUnion") {
    const amount = round2(Math.max(0, Number(body.amount || 0)));
    if (amount <= 0) return { ok: false, error: "Enter a donation amount." };
    if (country.treasury < amount) return { ok: false, error: "Not enough treasury for that donation." };
    country.treasury = round2(country.treasury - amount);
    union.bank = round2((union.bank || 0) + amount);
    union.transactions.unshift({ id: randomUUID(), type: "union-donation", text: `AI moved ${transactionLabel(amount)} from ${country.name} to ${union.title}'s bank.`, at: Date.now() });
    return { ok: true };
  }

  if (action === "donateMember") {
    const target = state.countries[String(body.targetCountryId || "")];
    const amount = round2(Math.max(0, Number(body.amount || 0)));
    if (!target || !union.memberCountryIds.includes(target.id) || target.id === country.id) return { ok: false, error: "Choose another member country." };
    if (amount <= 0) return { ok: false, error: "Enter a donation amount." };
    if (country.treasury < amount) return { ok: false, error: "Not enough treasury for that donation." };
    country.treasury = round2(country.treasury - amount);
    target.treasury = round2(target.treasury + amount);
    union.transactions.unshift({ id: randomUUID(), type: "member-donation", text: `AI transferred ${transactionLabel(amount)} from ${country.name} to ${target.name}.`, at: Date.now() });
    return { ok: true };
  }

  if (action === "chat") {
    const text = String(body.text || "").trim().slice(0, 260);
    if (!text) return { ok: false, error: "Write a chat message first." };
    union.chat.push({ id: randomUUID(), countryId: country.id, countryName: country.name, text, at: Date.now() });
    union.chat = union.chat.slice(-80);
    return { ok: true };
  }

  if (action === "description") {
    if (!isLeader) return { ok: false, error: "Only the union leader can edit the description." };
    union.description = String(body.description || "").trim().slice(0, 700);
    union.transactions.unshift({ id: randomUUID(), type: "description", text: `${country.name} updated ${union.title}'s description.`, at: Date.now() });
    return { ok: true };
  }

  return { ok: false, error: "Unknown union action." };
}

function submitDiplomacy(player, body) {
  const from = state.countries[player.countryId];
  if (!from) return { ok: false, error: "Only country leaders can submit diplomacy." };
  const type = ["troops", "research", "nuclear", "loan", "alliance", "war", "peace", "trade", "aid", "nonaggression", "orders"].includes(body.type) ? body.type : "trade";
  const target = type === "loan" ? null : state.countries[String(body.targetCountryId || "")];
  const needsTarget = ["alliance", "war", "peace", "trade", "aid", "nonaggression"].includes(type);
  if (needsTarget && (!target || target.id === from.id)) return { ok: false, error: "Choose another country for this diplomacy request." };
  const title = String(body.title || "").trim().slice(0, 80);
  const terms = String(body.terms || "").trim().slice(0, 600);
  if (!title || !terms) return { ok: false, error: "Diplomacy needs a title and terms." };
  state.diplomacy.unshift({
    id: randomUUID(),
    type,
    title,
    terms,
    cost: diplomacyCost(type, terms, from, title),
    durationWeeks: diplomacyDuration(type),
    fromCountryId: from.id,
    targetCountryId: type === "loan" ? "" : target?.id || "",
    authorId: player.id,
    authorName: player.name,
    status: "pending",
    unNote: "",
    at: Date.now()
  });
  log(`${from.name} submitted ${type} diplomacy${target ? ` with ${target.name}` : " with the United Nations"}; UN approval required.`);
  return { ok: true };
}

function upsertProfile(body) {
  const email = cleanEmail(body.email);
  const country = state.countries[String(body.countryId || "")];
  if (!email || !email.includes("@")) return { ok: false, error: "Enter a valid player email." };
  if (!country && body.role !== "un") return { ok: false, error: "Choose a valid country." };
  const password = String(body.password || "");
  const existing = state.playerProfiles[email];
  if (!existing && password.length < 6) return { ok: false, error: "Create a temporary password with at least 6 characters." };

  const id = `player-${email.replace(/[^a-z0-9]/g, "-")}`;
  const profile = {
    id: existing?.id || id,
    email,
    name: String(body.leaderName || email.split("@")[0]).trim().slice(0, 36),
    role: body.role === "un" ? "un" : body.role === "admin" ? "admin" : "player",
    countryId: body.role === "un" ? "" : country.id,
    canWriteArticles: Boolean(body.canWriteArticles),
    mustChangePassword: Boolean(body.mustChangePassword ?? true),
    passwordHash: password ? hashPassword(password) : existing.passwordHash,
    avatarUrl: existing?.avatarUrl || "",
    theme: existing?.theme || "light",
    lastSeen: existing?.lastSeen || 0
  };

  state.playerProfiles[email] = profile;
  if (country) {
    country.ownerName = profile.name;
    country.assignedEmail = email;
    country.controller = profile.role === "admin" ? "admin" : "player";
    country.npcStrategy = "";
  }
  log(`${profile.name} (${email}) was registered${country ? ` and assigned to ${country.name}` : ""}.`);
  return { ok: true };
}

function updateCountryStats(body) {
  const country = state.countries[String(body.countryId || "")];
  if (!country) return { ok: false, error: "Choose a valid country." };

  const editable = [
    "gdp",
    "population",
    "growth",
    "inflation",
    "unemployment",
    "stability",
    "army",
    "treasury",
    "debt",
    "taxRate",
    "poverty",
    "literacy",
    "industry",
    "infrastructure",
    "healthcare",
    "qualityOfLife",
    "tradeBalance",
    "tech",
    "populationGrowth",
    "reserve",
    "nukes",
    "armyTier",
    "navyTier",
    "airForceTier",
    "armyTierUnlocked",
    "navyTierUnlocked",
    "airForceTierUnlocked"
  ];

  for (const key of editable) {
    if (body.stats?.[key] === "" || body.stats?.[key] === undefined) continue;
    const value = Number(body.stats[key]);
    if (Number.isFinite(value)) country[key] = round2(value);
  }

  recalculateDerivedStats(country);
  log(`Admin updated statistics for ${country.name}.`);
  return { ok: true };
}

function applyAdminAction(body) {
  if (!isAdmin(body)) return { ok: false, error: "Admin access required." };
  const country = state.countries[String(body.countryId || "")];

  if (body.action === "createCountry") {
    const id = String(body.newCountryId || body.newCountryName || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 32);
    if (!id) return { ok: false, error: "Country needs a name." };
    if (state.countries[id]) return { ok: false, error: "A country with that id already exists." };
    const name = String(body.newCountryName || id).trim().slice(0, 48);
    const controller = ["open", "player", "npc", "admin", "un"].includes(body.newCountryController) ? body.newCountryController : "player";
    const email = cleanEmail(body.newCountryEmail);
    const password = String(body.newCountryPassword || "");
    const existingProfile = state.playerProfiles[email];
    if (["player", "admin", "un"].includes(controller)) {
      if (!email || !email.includes("@")) return { ok: false, error: "Enter a valid player email for this country." };
      if (!existingProfile && password.length < 6) return { ok: false, error: "Create a temporary password with at least 6 characters." };
    }
    const createdCountry = makeCountry(id, name, String(body.newCountryColor || "#0f766e"), String(body.newGovernment || "Republic").slice(0, 40), Number(body.newGdp || 1), Number(body.newPopulation || 5), 0.1, 10, 70, 2, 10, 5, 70, 40, 40, 60, 3, 20, 12, 60, 0, 10, 30, 50);
    state.countries[id] = createdCountry;
    ensureMilitaryFields(createdCountry);
    state.mapPoints.push({ id, lat: Number(body.newLat || 0), lon: Number(body.newLon || 0) });
    if (controller === "open") {
      createdCountry.ownerName = "Available";
      createdCountry.controller = "open";
    } else if (controller === "npc") {
      createdCountry.ownerName = String(body.newCountryLeader || "NPC Leader").trim().slice(0, 36) || "NPC Leader";
      createdCountry.controller = "npc";
      createdCountry.npcStrategy = String(body.newCountryNpcStrategy || "balanced");
    } else if (controller === "un") {
      const result = upsertProfile({
        email,
        password,
        leaderName: body.newCountryLeader || "United Nations Admin",
        role: "un",
        canWriteArticles: body.newCountryCanWriteArticles,
        mustChangePassword: true
      });
      if (!result.ok) return result;
      createdCountry.ownerName = String(body.newCountryLeader || "United Nations").trim().slice(0, 36) || "United Nations";
      createdCountry.controller = "un";
      createdCountry.assignedEmail = email;
    } else {
      const result = upsertProfile({
        email,
        password,
        leaderName: body.newCountryLeader || body.newCountryName,
        role: controller === "admin" ? "admin" : "player",
        countryId: id,
        canWriteArticles: body.newCountryCanWriteArticles,
        mustChangePassword: true
      });
      if (!result.ok) return result;
    }
    log(`UN Admin created ${name} for ${createdCountry.ownerName} (${createdCountry.controller}).`);
    return { ok: true };
  }

  if (body.action === "editCountry") {
    if (!country) return { ok: false, error: "Choose a valid country to edit." };
    const name = String(body.editCountryName || "").trim().slice(0, 48);
    const government = String(body.editGovernment || "").trim().slice(0, 40);
    const color = String(body.editCountryColor || "").trim();
    if (name) country.name = name;
    if (government) country.government = government;
    if (/^#[0-9a-f]{6}$/i.test(color)) country.color = color;
    const point = state.mapPoints.find((item) => item.id === country.id);
    if (point) {
      const lat = Number(body.editLat);
      const lon = Number(body.editLon);
      if (Number.isFinite(lat)) point.lat = clamp(lat, -85, 85);
      if (Number.isFinite(lon)) point.lon = clamp(lon, -180, 180);
    }
    log(`UN Admin edited ${country.name}.`);
    return { ok: true };
  }

  if (body.action === "removeCountry") {
    if (!country) return { ok: false, error: "Choose a valid country to remove." };
    delete state.countries[country.id];
    state.mapPoints = state.mapPoints.filter((point) => point.id !== country.id);
    state.diplomacy = state.diplomacy.filter((item) => item.fromCountryId !== country.id && item.targetCountryId !== country.id);
    state.wars = state.wars.filter((war) => war.attackerId !== country.id && war.defenderId !== country.id);
    for (const profile of Object.values(state.playerProfiles)) {
      if (profile.countryId === country.id) profile.countryId = "";
    }
    for (const player of Object.values(state.players)) {
      if (player.countryId === country.id) player.countryId = "";
    }
    log(`UN Admin removed ${country.name} from the world map.`);
    return { ok: true };
  }

  if (body.action === "assign") {
    if (!country) return { ok: false, error: "Choose a valid country." };
    const leaderName = String(body.leaderName || "Available").trim().slice(0, 36) || "Available";
    const controller = ["open", "player", "npc", "admin", "un"].includes(body.controller) ? body.controller : "player";
    country.ownerName = controller === "open" ? "Available" : leaderName;
    country.controller = controller;
    country.assignedEmail = controller === "open" || controller === "npc" ? "" : cleanEmail(body.email);
    country.npcStrategy = controller === "npc" ? String(body.npcStrategy || "balanced") : "";
    log(`${country.name} is now controlled by ${country.ownerName} (${country.controller}).`);
    return { ok: true };
  }

  if (body.action === "profile") return upsertProfile(body);
  if (body.action === "stats") return updateCountryStats(body);
  if (body.action === "createUnion") return createUnion(body);
  if (body.action === "unionAdmin") return adminUnionAction(body);

  if (body.action === "diplomacyDecision") {
    const item = state.diplomacy.find((proposal) => proposal.id === body.diplomacyId);
    if (!item) return { ok: false, error: "Diplomacy proposal not found." };
    item.status = body.decision === "approved" ? "approved" : "rejected";
    item.unNote = String(body.unNote || "").trim().slice(0, 240);
    item.decidedAt = Date.now();
    if (item.status === "approved") {
      const effect = applyDiplomacyEffects(item);
      if (!effect.ok) item.status = "rejected";
    }
    const from = state.countries[item.fromCountryId]?.name || "Unknown";
    const target = state.countries[item.targetCountryId]?.name || "United Nations";
    log(`United Nations ${item.status} ${item.type} diplomacy between ${from} and ${target}: ${item.title}.`);
    return { ok: true };
  }

  if (body.action === "setPassword") {
    const email = cleanEmail(body.email);
    const profile = state.playerProfiles[email];
    const password = String(body.password || "");
    if (!profile) return { ok: false, error: "Profile not found." };
    if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
    profile.passwordHash = hashPassword(password);
    profile.mustChangePassword = true;
    log(`UN Admin reset the login password for ${profile.name}.`);
    return { ok: true };
  }

  if (body.action === "economyWeek") {
    runEconomyWeek("admin");
    return { ok: true };
  }

  if (body.action === "unResolution") {
    const title = String(body.title || "").trim().slice(0, 64);
    const text = String(body.body || "").trim().slice(0, 260);
    if (!title || !text) return { ok: false, error: "UN resolutions need a title and text." };
    state.un.resolutions.unshift({
      id: randomUUID(),
      title,
      body: text,
      status: "active",
      votesFor: 1,
      votesAgainst: 0
    });
    log(`United Nations published a resolution: ${title}.`);
    return { ok: true };
  }

  if (body.action === "sanction") {
    if (!country) return { ok: false, error: "Choose a valid country." };
    country.sanctions = clamp(country.sanctions + 1, 0, 5);
    country.stability = Math.round(clamp(country.stability - 3, 0, 100));
    log(`United Nations sanctions increased on ${country.name}.`);
    return { ok: true };
  }

  if (body.action === "peacekeeping") {
    if (!country) return { ok: false, error: "Choose a valid country." };
    country.stability = Math.round(clamp(country.stability + 5, 0, 100));
    log(`United Nations peacekeeping support arrived in ${country.name}.`);
    return { ok: true };
  }

  return { ok: false, error: "Unknown admin action." };
}

function createWarRecord(item) {
  const attacker = state.countries[item.fromCountryId];
  const defender = state.countries[item.targetCountryId];
  if (!attacker || !defender) return;
  if (state.wars.some((war) => war.diplomacyId === item.id)) return;
  const attackerScore = attacker.army * 100 + attacker.stability + attacker.tech * 0.4 + attacker.infrastructure * 0.2;
  const defenderScore = defender.army * 100 + defender.stability + defender.tech * 0.4 + defender.infrastructure * 0.2;
  const scoreDiff = attackerScore - defenderScore;
  const landDelta = Math.round(clamp(scoreDiff / 28, -14, 14));
  const attackerLosses = round2(Math.max(0.01, defender.army * 0.04 + Math.max(0, -scoreDiff) / 500));
  const defenderLosses = round2(Math.max(0.01, attacker.army * 0.04 + Math.max(0, scoreDiff) / 500));
  attacker.army = round2(Math.max(0, attacker.army - attackerLosses));
  defender.army = round2(Math.max(0, defender.army - defenderLosses));
  attacker.territory = Math.max(1, attacker.territory + landDelta);
  defender.territory = Math.max(1, defender.territory - landDelta);
  state.wars.unshift({
    id: randomUUID(),
    diplomacyId: item.id,
    attackerId: attacker.id,
    defenderId: defender.id,
    status: "active",
    attackerScore: round1(attackerScore),
    defenderScore: round1(defenderScore),
    leader: scoreDiff >= 0 ? attacker.id : defender.id,
    landDelta,
    attackerLosses,
    defenderLosses,
    startedAt: Date.now()
  });
}

function publishArticle(body) {
  const player = state.players[String(body.playerId || "")];
  if (!player?.canWriteArticles && player?.role !== "admin") return { ok: false, error: "This player is not approved to write articles." };
  const title = String(body.title || "").trim().slice(0, 90);
  const text = String(body.body || "").trim().slice(0, 900);
  if (!title || !text) return { ok: false, error: "Articles need a title and body." };
  state.articles.unshift({
    id: randomUUID(),
    title,
    body: text,
    author: player.name,
    countryId: player.countryId,
    imageUrl: String(body.imageUrl || "").trim().slice(0, 240),
    breaking: Boolean(body.breaking),
    at: Date.now()
  });
  log(`${player.name} published an article: ${title}.`);
  return { ok: true };
}

function moderateArticle(body) {
  if (!isAdmin(body)) return { ok: false, error: "UN/Admin access required." };
  const article = state.articles.find((item) => item.id === body.articleId);
  if (!article) return { ok: false, error: "Article not found." };
  if (body.action === "delete") {
    state.articles = state.articles.filter((item) => item.id !== article.id);
    log(`UN Admin deleted article: ${article.title}.`);
    return { ok: true };
  }
  if (body.action === "edit") {
    const title = String(body.title || "").trim().slice(0, 90);
    const text = String(body.body || "").trim().slice(0, 1600);
    if (!title || !text) return { ok: false, error: "Articles need a title and body." };
    article.title = title;
    article.body = text;
    article.imageUrl = String(body.imageUrl || "").trim().slice(0, 240);
    article.breaking = Boolean(body.breaking);
    article.editedAt = Date.now();
    log(`UN Admin edited article: ${article.title}.`);
    return { ok: true };
  }
  return { ok: false, error: "Unknown article action." };
}

function updateProfile(body) {
  const player = state.players[String(body.playerId || "")];
  if (!player) return { ok: false, error: "Log in first." };
  const profile = state.playerProfiles[player.email];
  if (!profile) return { ok: false, error: "Profile not found." };

  if (body.name !== undefined) {
    const name = String(body.name || "").trim().slice(0, 36);
    if (!name) return { ok: false, error: "Profile name cannot be blank." };
    profile.name = name;
    state.players[player.id].name = name;
    const country = state.countries[profile.countryId];
    if (country) country.ownerName = name;
  }

  if (body.theme !== undefined) {
    profile.theme = ["light", "dark", "ocean", "forest", "royal", "sunset", "graphite", "rose"].includes(body.theme) ? body.theme : "light";
  }

  if (body.avatarUrl !== undefined) {
    const avatar = String(body.avatarUrl || "").trim();
    if (avatar && (!avatar.startsWith("data:image/") || avatar.length > 220_000)) {
      return { ok: false, error: "Upload a smaller image file." };
    }
    profile.avatarUrl = avatar;
  }

  profile.lastSeen = Date.now();
  return { ok: true };
}

function sendChat(body) {
  const player = state.players[String(body.playerId || "")];
  if (!player) return { ok: false, error: "Log in first." };
  const profile = state.playerProfiles[player.email];
  const text = String(body.text || "").trim().slice(0, 260);
  if (!text) return { ok: false, error: "Write a message first." };
  state.chat.push({
    id: randomUUID(),
    playerId: player.id,
    name: profile?.name || player.name,
    countryId: player.countryId,
    role: player.role,
    avatarUrl: profile?.avatarUrl || "",
    text,
    at: Date.now()
  });
  state.chat = state.chat.slice(-120);
  if (profile) profile.lastSeen = Date.now();
  return { ok: true };
}

function sendDirectChat(body) {
  const player = state.players[String(body.playerId || "")];
  if (!player) return { ok: false, error: "Log in first." };
  const profile = state.playerProfiles[player.email];
  const toPlayerId = String(body.toPlayerId || "");
  const toProfile = Object.values(state.playerProfiles).find((item) => item.id === toPlayerId);
  if (!toProfile || toProfile.id === player.id) return { ok: false, error: "Choose another player." };
  const text = String(body.text || "").trim().slice(0, 260);
  if (!text) return { ok: false, error: "Write a message first." };
  state.directChats.push({
    id: randomUUID(),
    fromPlayerId: player.id,
    toPlayerId: toProfile.id,
    fromName: profile?.name || player.name,
    toName: toProfile.name,
    text,
    at: Date.now()
  });
  state.directChats = state.directChats.slice(-240);
  if (profile) profile.lastSeen = Date.now();
  return { ok: true };
}

if (!process.env.VERCEL) {
  setInterval(() => {
    if (Date.now() >= state.nextEconomyUpdate) {
      runEconomyWeek("weekly schedule");
      saveState().catch((error) => console.warn("Could not save state:", error.message));
      broadcast();
    }
  }, 60_000);
}

async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);

  try {
    if (url.pathname === "/events") {
      res.writeHead(200, {
        "content-type": "text/event-stream",
        "cache-control": "no-cache",
        connection: "keep-alive"
      });
      clients.add(res);
      res.write(`data: ${JSON.stringify(publicState())}\n\n`);
      req.on("close", () => clients.delete(res));
      return;
    }

    if (url.pathname === "/api/state") return sendJson(res, 200, publicState());

    if (url.pathname === "/api/login" && req.method === "POST") {
      const body = await readBody(req);
      const email = cleanEmail(body.email);
      const password = String(body.password || "");
      const profile = state.playerProfiles[email];
      if (!profile) return sendJson(res, 403, { error: "This email is not registered by admin yet." });
      if (profile.passwordHash !== hashPassword(password)) return sendJson(res, 403, { error: "Incorrect password." });
      const publicPlayer = {
        id: profile.id,
        name: profile.name,
        email: profile.email,
        role: profile.role,
        countryId: profile.countryId,
        canWriteArticles: profile.canWriteArticles,
        mustChangePassword: profile.mustChangePassword
      };
      state.players[profile.id] = publicPlayer;
      profile.lastSeen = Date.now();
      const assignedCountry = state.countries[profile.countryId];
      if (assignedCountry) {
        assignedCountry.ownerName = profile.name;
        assignedCountry.assignedEmail = profile.email;
        assignedCountry.controller = profile.role === "admin" ? "admin" : "player";
      }
      log(`${profile.name} logged in and entered ${assignedCountry?.name || "the world room"}.`);
      await saveState();
      broadcast();
      return sendJson(res, 200, { playerId: profile.id, state: publicState() });
    }

    if (url.pathname === "/api/change-password" && req.method === "POST") {
      const body = await readBody(req);
      const player = state.players[String(body.playerId || "")];
      if (!player) return sendJson(res, 403, { error: "Log in first." });
      const profile = state.playerProfiles[player.email];
      if (!profile) return sendJson(res, 403, { error: "Profile not found." });
      if (profile.passwordHash !== hashPassword(String(body.currentPassword || ""))) return sendJson(res, 403, { error: "Current password is incorrect." });
      const next = String(body.newPassword || "");
      if (next.length < 6) return sendJson(res, 400, { error: "New password must be at least 6 characters." });
      profile.passwordHash = hashPassword(next);
      profile.mustChangePassword = false;
      state.players[player.id].mustChangePassword = false;
      log(`${player.name} changed their password.`);
      await saveState();
      broadcast();
      return sendJson(res, 200, publicState());
    }

    if (url.pathname === "/api/profile" && req.method === "POST") {
      const body = await readBody(req);
      const result = updateProfile(body);
      if (!result.ok) return sendJson(res, 400, { error: result.error });
      await saveState();
      broadcast();
      return sendJson(res, 200, publicState());
    }

    if (url.pathname === "/api/chat" && req.method === "POST") {
      const body = await readBody(req);
      const result = sendChat(body);
      if (!result.ok) return sendJson(res, 400, { error: result.error });
      await saveState();
      broadcast();
      return sendJson(res, 200, publicState());
    }

    if (url.pathname === "/api/direct-chat" && req.method === "POST") {
      const body = await readBody(req);
      const result = sendDirectChat(body);
      if (!result.ok) return sendJson(res, 400, { error: result.error });
      await saveState();
      broadcast();
      return sendJson(res, 200, publicState());
    }

    if (url.pathname === "/api/action" && req.method === "POST") {
      const body = await readBody(req);
      const player = state.players[String(body.playerId || "")];
      if (!player) return sendJson(res, 403, { error: "Log in first." });
      const result = applyPlayerAction(player, String(body.action || ""), body.note);
      if (!result.ok) return sendJson(res, 400, { error: result.error });
      await saveState();
      broadcast();
      return sendJson(res, 200, publicState());
    }

    if (url.pathname === "/api/admin" && req.method === "POST") {
      const body = await readBody(req);
      const result = applyAdminAction(body);
      if (!result.ok) return sendJson(res, 400, { error: result.error });
      await saveState();
      broadcast();
      return sendJson(res, 200, publicState());
    }

    if (url.pathname === "/api/article" && req.method === "POST") {
      const body = await readBody(req);
      const result = publishArticle(body);
      if (!result.ok) return sendJson(res, 400, { error: result.error });
      await saveState();
      broadcast();
      return sendJson(res, 200, publicState());
    }

    if (url.pathname === "/api/article-admin" && req.method === "POST") {
      const body = await readBody(req);
      const result = moderateArticle(body);
      if (!result.ok) return sendJson(res, 400, { error: result.error });
      await saveState();
      broadcast();
      return sendJson(res, 200, publicState());
    }

    if (url.pathname === "/api/diplomacy" && req.method === "POST") {
      const body = await readBody(req);
      const player = state.players[String(body.playerId || "")];
      if (!player) return sendJson(res, 403, { error: "Log in first." });
      const result = submitDiplomacy(player, body);
      if (!result.ok) return sendJson(res, 400, { error: result.error });
      await saveState();
      broadcast();
      return sendJson(res, 200, publicState());
    }

    if (url.pathname === "/api/union" && req.method === "POST") {
      const body = await readBody(req);
      const player = state.players[String(body.playerId || "")];
      if (!player) return sendJson(res, 403, { error: "Log in first." });
      const result = playerUnionAction(player, body);
      if (!result.ok) return sendJson(res, 400, { error: result.error });
      await saveState();
      broadcast();
      return sendJson(res, 200, publicState());
    }

    const safePath = url.pathname === "/" ? "/index.html" : url.pathname;
    const filePath = path.normalize(path.join(publicDir, safePath));
    if (!filePath.startsWith(publicDir)) return sendJson(res, 403, { error: "Forbidden" });
    const ext = path.extname(filePath);
    const type = ext === ".css" ? "text/css" : ext === ".js" ? "text/javascript" : "text/html";
    const file = await readFile(filePath);
    res.writeHead(200, { "content-type": type });
    res.end(file);
  } catch (error) {
    if (error.code === "ENOENT") return sendJson(res, 404, { error: "Not found" });
    console.error(error);
    return sendJson(res, 500, { error: "Server error" });
  }
}

const server = http.createServer(handleRequest);

if (!process.env.VERCEL) {
  server.listen(port, host, () => {
    console.log(`Country Leaders is running at http://${host}:${port}`);
  });
}

export default handleRequest;
