// =====================================================
//  여기만 고치면 내용이 바뀌어요
// =====================================================

const MARKET_END = new Date(2027, 0, 3); // 마지막 날 (월은 0부터: 0 = 1월)
const OPEN_HOUR = 16;
const CLOSE_HOUR = 20;
const MAP_URL = "https://map.naver.com/v5/search/%EB%B0%94%EC%9D%B4%EB%82%98%ED%9D%90%ED%8A%BC%20%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4%20%EB%B0%95%EB%AC%BC%EA%B4%80";

// 아이콘: images/icons/<이름>.svg 파일이 있으면 그 이미지를, 없으면 이모지를 보여줘요
const ICONS = {
  "avatar":      "⛄",
  "logout":      "↩",
  "search":      "🔍",
  "map":         "📍",
  "tab-home":    "🏠",
  "tab-explore": "🏮",
  "tab-saved":   "🎀",
  "tab-info":    "✉️",
  "cat-food":    "☕",
  "cat-goods":   "🎄",
  "cat-craft":   "🧤",
  "cat-sight":   "📸",
  "mood-cold":   "🧣",
  "mood-hungry": "🍪",
  "mood-gift":   "🎁",
  "mood-photo":  "🌠",
  "time":        "🕯️",
  "fee":         "🍬",
  "parking":     "🚗",
  "place":       "📍",
  "date":        "📅",
  "seller":      "🏠",
  "empty":       "🧦",
};

const CATEGORIES = [
  { id: "food",  name: "먹거리",    icon: "cat-food" },
  { id: "goods", name: "소품",      icon: "cat-goods" },
  { id: "craft", name: "핸드메이드", icon: "cat-craft" },
  { id: "sight", name: "구경거리",   icon: "cat-sight" },
];

// 구역별 영업 시간 (부스 zone과 이름이 같아야 해요)
const HOURS = { "야외": "16:00 – 20:00", "실내": "10:30 –" };

// 부스 (예시) — photo에 images 폴더 사진 파일 이름을 넣으면 사진이 나와요
// zone: "야외" 또는 "실내", spot: 마켓 안 위치 (예: "정문 들어가서 왼쪽"). 모르면 "" → 화면에 안 나와요
const BOOTHS = [
  { id: 1, cat: "food",  name: "뱅쇼",         tag: "따뜻한 와인",   emoji: "🍷", photo: "", zone: "", spot: "", featured: true },
  { id: 2, cat: "food",  name: "독일 간식",     tag: "프레첼 · 소시지", emoji: "🥨", photo: "", zone: "", spot: "", featured: true },
  { id: 3, cat: "food",  name: "핫초코",        tag: "커피 · 코코아",  emoji: "☕", photo: "", zone: "", spot: "" },
  { id: 4, cat: "goods", name: "오너먼트",      tag: "트리 장식",     emoji: "🎄", photo: "", zone: "", spot: "", featured: true },
  { id: 5, cat: "goods", name: "빈티지 소품",    tag: "유럽풍 인테리어", emoji: "🕯️", photo: "", zone: "", spot: "" },
  { id: 6, cat: "craft", name: "제주 작가 공예", tag: "핸드메이드",     emoji: "🧶", photo: "", zone: "", spot: "", featured: true },
  { id: 7, cat: "craft", name: "랜덤 선물 박스", tag: "깜짝 선물",      emoji: "🎁", photo: "", zone: "", spot: "" },
  { id: 8, cat: "sight", name: "크리스마스 박물관", tag: "10:30부터 실내", emoji: "🏛️", photo: "", zone: "실내", spot: "" },
  { id: 9, cat: "sight", name: "조명 포토존",    tag: "17시 이후 추천",  emoji: "✨", photo: "", zone: "", spot: "", featured: true },
];

// 기분별 추천 (짧게) — booths: 누르면 바로 열리는 부스 번호
const MOODS = [
  { name: "추워요",  icon: "mood-cold",   text: "뱅쇼 한 잔 → 실내 박물관",   booths: [1, 8] },
  { name: "배고파요", icon: "mood-hungry", text: "독일 간식 + 뱅쇼",          booths: [2, 1] },
  { name: "선물",    icon: "mood-gift",   text: "제주 작가 공예 → 랜덤 박스", booths: [6, 7] },
  { name: "인생샷",  icon: "mood-photo",  text: "17시 이후 조명 포토존",      booths: [9] },
];

// 정보 (확인 안 된 건 "확인 필요"로 두고 나중에 채워요)
const FACTS = [
  { icon: "place",   label: "장소",  value: "서귀포 안덕면 서광리" },
  { icon: "date",    label: "기간",  value: "~ 2027. 1. 3." },
  { icon: "time",    label: "야외",  value: "16:00 – 20:00" },
  { icon: "time",    label: "실내",  value: "10:30 –" },
  { icon: "seller",  label: "셀러",  value: "60여 곳" },
  { icon: "fee",     label: "입장료", value: "확인 필요" },
  { icon: "parking", label: "주차",  value: "확인 필요" },
];

// 홈 상단 빠른 정보 (FACTS에서 골라요)
const QUICK = ["time", "fee", "parking"];

// 갤러리 사진 — images 폴더 파일 이름. 예: "market1.jpg"
const PHOTOS = [];

// =====================================================
//  동작 코드
// =====================================================

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const params = new URLSearchParams(location.search);
const LOGIN_KEY = "wn_login";
const SAVED_KEY = "wn_saved";

// ----- 아이콘 -----
function iconHTML(name) {
  const emoji = ICONS[name] || "•";
  return `<img src="images/icons/${name}.svg" alt="" data-fallback="${emoji}">`;
}
function hydrateIcons(root = document) {
  $$("[data-icon]", root).forEach((el) => {
    if (el.dataset.ready) return;
    el.dataset.ready = "1";
    el.innerHTML = iconHTML(el.dataset.icon);
  });
  $$("img[data-fallback]", root).forEach((img) => {
    if (img.dataset.bound) return;
    img.dataset.bound = "1";
    const fallback = () => img.replaceWith(document.createTextNode(img.dataset.fallback));
    if (img.complete && img.naturalWidth === 0) fallback();
    else img.addEventListener("error", fallback, { once: true });
  });
}
const icon = (name) => `<span data-icon="${name}"></span>`;

// ----- 흐름: 스플래시 → 로그인 → 메인 -----
function start() {
  const loggedIn = localStorage.getItem(LOGIN_KEY);
  const splash = $("#splash");
  const wait = loggedIn ? 900 : 2200; // 다시 온 사람은 짧게
  let done = false;
  const next = () => {
    if (done) return;
    done = true;
    splash.classList.add("hide");
    setTimeout(() => (splash.hidden = true), 500);
    loggedIn ? showApp() : showLogin();
  };
  splash.addEventListener("click", next); // 눌러서 건너뛰기
  setTimeout(next, wait);
}

function showLogin() {
  $("#app").hidden = true;
  $("#login").hidden = false;
}

$$("[data-login]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const type = btn.dataset.login;
    if (type === "guest") sessionStorage.setItem(LOGIN_KEY, "guest");
    else localStorage.setItem(LOGIN_KEY, type);
    $("#login").hidden = true;
    showApp();
  })
);

$("#logout").addEventListener("click", () => {
  localStorage.removeItem(LOGIN_KEY);
  sessionStorage.removeItem(LOGIN_KEY);
  showLogin();
});

let appReady = false;
function showApp() {
  $("#app").hidden = false;
  if (appReady) return;
  appReady = true;
  renderAll();
  startSnow();
}

// ----- 찜 -----
const isMember = () => !!localStorage.getItem(LOGIN_KEY);
const store = () => (isMember() ? localStorage : sessionStorage);
const getSaved = () => JSON.parse(store().getItem(SAVED_KEY) || "[]");
function toggleSaved(id) {
  const s = new Set(getSaved());
  const on = !s.has(id);
  on ? s.add(id) : s.delete(id);
  store().setItem(SAVED_KEY, JSON.stringify([...s]));
  toast(on ? "찜했어요" : "찜 해제");
  renderBoothLists();
  if ($("#sheet").open) fillSheet(id);
}

// ----- 화면 그리기 -----
const thumbHTML = (b) => (b.photo ? `<img src="images/${b.photo}" alt="" loading="lazy">` : b.emoji);
function boothCard(b) {
  const saved = getSaved().includes(b.id);
  return `<div class="booth">
    <button class="booth-open" data-open="${b.id}">
      <span class="thumb">${thumbHTML(b)}</span>
      <span class="name">${b.name}</span><span class="tag">${b.tag}</span>
    </button>
    <button class="heart ${saved ? "on" : ""}" data-save="${b.id}" aria-label="${b.name} 찜" aria-pressed="${saved}">${saved ? "❤️" : "🤍"}</button>
  </div>`;
}

// ----- 부스 상세 (아래에서 올라오는 시트) -----
function fillSheet(id) {
  const b = BOOTHS.find((x) => x.id === id);
  const cat = CATEGORIES.find((c) => c.id === b.cat);
  const saved = getSaved().includes(id);
  $("#sheetThumb").innerHTML = thumbHTML(b);
  $("#sheetName").textContent = b.name;
  $("#sheetTag").textContent = b.tag;
  $("#sheetMeta").innerHTML = [
    `<li>${icon(cat.icon)}<b>분류</b><span class="v">${cat.name}</span></li>`,
    b.zone && `<li>${icon("time")}<b>${b.zone}</b><span class="v">${HOURS[b.zone] || ""}</span></li>`,
    b.spot && `<li>${icon("place")}<b>위치</b><span class="v">${b.spot}</span></li>`,
  ].filter(Boolean).join("");
  const save = $("#sheetSave");
  save.dataset.save = id;
  save.textContent = saved ? "찜 해제" : "찜하기";
  save.setAttribute("aria-pressed", saved);
  hydrateIcons($("#sheet"));
}
function openSheet(id) {
  fillSheet(id);
  $("#sheet").showModal();
}
$("#sheetSave").addEventListener("click", (e) => toggleSaved(Number(e.currentTarget.dataset.save)));
$("#sheetClose").addEventListener("click", () => $("#sheet").close());
$("#sheet").addEventListener("click", (e) => { if (e.target === e.currentTarget) $("#sheet").close(); }); // 바깥 누르면 닫기
$("#sheetMap").href = MAP_URL;
function emptyBox(text) {
  return `<div class="empty">${icon("empty")}${text}</div>`;
}

let currentCat = "all";
let query = "";

function renderBoothLists() {
  $("#featured").innerHTML = BOOTHS.filter((b) => b.featured).map(boothCard).join("");

  const q = query.trim();
  const list = BOOTHS.filter(
    (b) => (currentCat === "all" || b.cat === currentCat) &&
           (!q || (b.name + b.tag).includes(q))
  );
  $("#booths").innerHTML = list.length ? list.map(boothCard).join("") : emptyBox("검색 결과 없음");

  const saved = BOOTHS.filter((b) => getSaved().includes(b.id));
  $("#saved").innerHTML = saved.length
    ? saved.map(boothCard).join("")
    : emptyBox(isMember() ? "🤍를 눌러 저장" : "🤍를 눌러 저장<br><small>로그인하면 계속 남아요</small>");

  $$(".booth [data-save]").forEach((btn) =>
    btn.addEventListener("click", () => toggleSaved(Number(btn.dataset.save)))
  );
  hydrateIcons();
}

function renderChips() {
  const all = [{ id: "all", name: "전체" }, ...CATEGORIES];
  $("#chips").innerHTML = all
    .map((c) => `<button data-cat="${c.id}" class="${c.id === currentCat ? "active" : ""}">${c.name}</button>`)
    .join("");
  $$("#chips button").forEach((btn) =>
    btn.addEventListener("click", () => {
      currentCat = btn.dataset.cat;
      renderChips();
      renderBoothLists();
    })
  );
}

function renderHome() {
  $("#endDate").textContent = `${MARKET_END.getMonth() + 1}월 ${MARKET_END.getDate()}일`;
  $("#mapBtn").href = MAP_URL;

  $("#quick").innerHTML = QUICK.map((k) => {
    const f = FACTS.find((x) => x.icon === k);
    return `<button data-goto="info">${icon(k)}<span>${f.label}</span><small>${f.value}</small></button>`;
  }).join("");

  $("#cats").innerHTML = CATEGORIES.map(
    (c) => `<button data-cat-go="${c.id}">${icon(c.icon)}${c.name}</button>`
  ).join("");
  $$("[data-cat-go]").forEach((btn) =>
    btn.addEventListener("click", () => {
      currentCat = btn.dataset.catGo;
      renderChips();
      renderBoothLists();
      goTab("explore");
    })
  );

  $("#moods").innerHTML = MOODS.map((m) => `<button>${icon(m.icon)}${m.name}</button>`).join("");
  $$("#moods button").forEach((btn, i) =>
    btn.addEventListener("click", () => {
      $$("#moods button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const r = $("#pickResult");
      const picks = MOODS[i].booths.map((id) => BOOTHS.find((b) => b.id === id));
      r.innerHTML = `<p>${MOODS[i].text}</p><div class="pick-booths">${picks
        .map((b) => `<button data-open="${b.id}">${b.name}</button>`).join("")}</div>`;
      r.classList.remove("show");
      void r.offsetWidth;
      r.classList.add("show");
    })
  );

  const g = $("#gallery");
  g.innerHTML = PHOTOS.length
    ? PHOTOS.map((p) => `<img src="images/${p}" alt="" loading="lazy">`).join("")
    : emptyBox("사진 준비 중");
  $$("#gallery img").forEach((img) =>
    img.addEventListener("click", () => {
      $("#lightbox img").src = img.src;
      $("#lightbox").hidden = false;
    })
  );
}

function renderInfo() {
  $("#facts").innerHTML = FACTS.map(
    (f) => `<li>${icon(f.icon)}<b>${f.label}</b><span class="v">${f.value}</span></li>`
  ).join("");
}

function updateStatus() {
  const now = new Date();
  const el = $("#status");
  const end = new Date(MARKET_END);
  end.setHours(23, 59, 59);
  const h = now.getHours();
  const open = params.has("open") || (now <= end && h >= OPEN_HOUR && h < CLOSE_HOUR); // ?open → 시연용
  el.classList.toggle("open", open);
  if (open) el.textContent = "● 영업 중";
  else if (now > end) el.textContent = "올해 마켓 종료";
  else if (h < OPEN_HOUR) el.textContent = `${OPEN_HOUR}:00 오픈`;
  else el.textContent = "오늘 영업 종료";

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let xmas = new Date(now.getFullYear(), 11, 25);
  if (today > xmas) xmas = new Date(now.getFullYear() + 1, 11, 25);
  const d = Math.round((xmas - today) / 86400000);
  $("#dday").textContent = d === 0 ? "D-Day 🎉" : `D-${d}`;
}

function renderAll() {
  renderHome();
  renderInfo();
  renderChips();
  renderBoothLists();
  updateStatus();
  setInterval(updateStatus, 60000);
  hydrateIcons();
}

// ----- 탭 -----
function goTab(name) {
  $$(".tabbar button").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  $$(".tab").forEach((t) => t.classList.toggle("active", t.id === "tab-" + name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-tab],[data-goto]");
  if (t) goTab(t.dataset.tab || t.dataset.goto);
  const o = e.target.closest("[data-open]");
  if (o) openSheet(Number(o.dataset.open));
});

// ----- 검색 -----
$("#search").addEventListener("input", (e) => {
  query = e.target.value;
  if (query.trim()) {
    currentCat = "all";
    renderChips();
    goTab("explore");
  }
  renderBoothLists();
});

// ----- 토스트, 라이트박스 -----
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1400);
}
$("#lightbox").addEventListener("click", () => ($("#lightbox").hidden = true));

// ----- 눈 -----
function startSnow() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = $("#snow");
  const ctx = c.getContext("2d");
  let flakes = [];
  const resize = () => {
    c.width = innerWidth;
    c.height = innerHeight;
    flakes = Array.from({ length: Math.min(50, Math.floor(innerWidth / 8)) }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      r: Math.random() * 2 + 1, s: Math.random() * 0.6 + 0.3, d: Math.random() * 6,
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(255,255,255,.8)";
    for (const f of flakes) {
      f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.3;
      if (f.y > c.height) { f.y = -4; f.x = Math.random() * c.width; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  resize();
  addEventListener("resize", resize);
  draw();
}

// ----- 인터넷 없이도 열리게 (웹에 올렸을 때만 동작) -----
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// ----- 홈 화면에 설치 -----
const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
let installEvent = null;
addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();          // 안드로이드: 우리 버튼으로 설치 창을 띄워요
  installEvent = e;
  $("#installBtn").hidden = false;
});
if (!standalone && /iphone|ipad/i.test(navigator.userAgent)) {
  $("#installBtn").hidden = false; // 아이폰은 설치 창이 없어서 방법을 알려줘요
}
$("#installBtn").addEventListener("click", async () => {
  if (installEvent) {
    installEvent.prompt();
    await installEvent.userChoice;
    installEvent = null;
    $("#installBtn").hidden = true;
  } else {
    $("#installHint").hidden = false;
  }
});
addEventListener("appinstalled", () => ($("#installBtn").hidden = true));

hydrateIcons();
start();
