// =====================================================
//  여기만 고치면 내용이 바뀌어요
// =====================================================

const MARKET_END = new Date(2027, 0, 3); // 마지막 날 (월은 0부터: 0 = 1월)
// 야외 마켓 시간: 12월 26일부터 14–18시로 바뀌어요 (jeju.com 2026 안내)
const LATE_FROM = new Date(2026, 11, 26);
const LATE = new Date() >= LATE_FROM;
const OPEN_HOUR = LATE ? 14 : 16;
const CLOSE_HOUR = LATE ? 18 : 20;
const OUTDOOR = `${OPEN_HOUR}:00 – ${CLOSE_HOUR}:00`;
const MAP_URL = "https://map.naver.com/v5/search/%EB%B0%94%EC%9D%B4%EB%82%98%ED%9D%90%ED%8A%BC%20%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4%20%EB%B0%95%EB%AC%BC%EA%B4%80";

// 아이콘: images/icons/<이름>.svg 파일이 있으면 그 이미지를, 없으면 이모지를 보여줘요
const ICONS = {
  "avatar":      "⛄",
  "logout":      "↩",
  "search":      "🔍",
  "map":         "📍",
  "tab-home":    "🏠",
  "tab-explore": "🏮",
  "tab-saved":   "💛",
  "heart":       "🤍",
  "heart-on":    "❤️",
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
const HOURS = { "야외": OUTDOOR, "실내": "10:30 –" };

// 부스 — 업체 명단과 배치도는 공개된 게 없어요(2026-12 검색). 품목은 기사·답사로 확인한 것
// photo에 images 폴더 사진 파일 이름을 넣으면 사진이, 없으면 분류 아이콘이 나와요
// zone: "야외" 또는 "실내", spot: 마켓 안 위치. 모르면 "" → 화면에 안 나와요
// map: 지도 위 핀 자리 (아래 지도 그림의 x, y). 없으면 핀이 안 나와요
const BOOTHS = [
  { id: 1, cat: "food",  name: "뱅쇼",         tag: "따뜻한 와인",   photo: "market/gluehwein.jpg", zone: "야외", spot: "박물관 앞마당", featured: true, map: [150, 150] },
  { id: 2, cat: "food",  name: "독일 간식",     tag: "프레첼 · 소시지", photo: "", zone: "야외", spot: "박물관 앞마당", featured: true, map: [190, 170] },
  { id: 3, cat: "food",  name: "핫초코",        tag: "커피 · 코코아",  photo: "", zone: "야외", spot: "박물관 앞마당", map: [230, 150] },
  { id: 4, cat: "goods", name: "오너먼트",      tag: "트리 장식",     photo: "market/ornament.jpg", zone: "야외", spot: "박물관 앞마당", featured: true, map: [130, 190] },
  { id: 5, cat: "goods", name: "빈티지 소품",    tag: "유럽풍 인테리어", photo: "", zone: "야외", spot: "박물관 앞마당", map: [270, 175] },
  { id: 6, cat: "craft", name: "제주 작가 공예", tag: "핸드메이드",     photo: "", zone: "야외", spot: "박물관 앞마당", featured: true, map: [160, 200] },
  { id: 7, cat: "craft", name: "랜덤 선물 박스", tag: "깜짝 선물",      photo: "", zone: "야외", spot: "박물관 앞마당", map: [240, 200] },
  { id: 8, cat: "sight", name: "크리스마스 박물관", tag: "10:30부터 실내 · 1,000원", photo: "market/indoor-tree.jpg", zone: "실내", spot: "앞마당 안쪽 건물", map: [200, 62] },
  { id: 9, cat: "sight", name: "조명 포토존",    tag: "17시 이후 추천",  photo: "", zone: "야외", spot: "입구 나무길", featured: true, map: [300, 262] },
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
  { icon: "date",    label: "기간",  value: "11. 21. ~ 2027. 1. 3." },
  { icon: "time",    label: "야외",  value: OUTDOOR },
  ...(LATE ? [] : [{ icon: "time", label: "12/26~", value: "14:00 – 18:00" }]),
  { icon: "time",    label: "실내",  value: "10:30 –" },
  { icon: "seller",  label: "가게",  value: "60여 곳" },
  { icon: "fee",     label: "입장료", value: "마켓 무료 · 박물관 1,000원" },
  { icon: "parking", label: "주차",  value: "무료 · 주말 저녁 붐빔" },
];

// 홈 상단 빠른 정보 — FACTS의 label. "확인 필요"인 건 건너뛰고 앞에서 3개만 보여요
const QUICK = ["야외", "실내", "입장료", "주차", "가게"];

// 갤러리 사진 — images 폴더 파일 이름
const PHOTOS = ["market/snowglobes.jpg", "market/gluehwein.jpg", "market/indoor-tree.jpg"];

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
let splashDone = false;
let autoSplash = true; // 미리보기 화면에서 끌 수 있어요
let splashWait = 2200;
function leaveSplash() {
  if (splashDone) return;
  splashDone = true;
  const splash = $("#splash");
  splash.classList.add("hide");
  setTimeout(() => (splash.hidden = true), 500);
  localStorage.getItem(LOGIN_KEY) ? showApp() : showLogin();
}
function start() {
  splashWait = localStorage.getItem(LOGIN_KEY) ? 900 : 2200; // 다시 온 사람은 짧게
  $("#splash").addEventListener("click", leaveSplash); // 눌러서 건너뛰기
  setTimeout(() => autoSplash && leaveSplash(), splashWait);
  report("splash");
}

function showLogin() {
  $("#app").hidden = true;
  $("#login").hidden = false;
  report("login");
}

$$("[data-login]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const type = btn.dataset.login;
    if (inPreview) parent.postMessage({ type: "wn:transition", via: type === "guest" ? "guest" : "social" }, "*");
    if (type === "guest") sessionStorage.setItem(LOGIN_KEY, "guest");
    else {
      // 둘러보기 때 찜한 것도 로그인하면 함께 남겨요
      const merged = new Set([...JSON.parse(localStorage.getItem(SAVED_KEY) || "[]"), ...JSON.parse(sessionStorage.getItem(SAVED_KEY) || "[]")]);
      localStorage.setItem(SAVED_KEY, JSON.stringify([...merged]));
      sessionStorage.removeItem(SAVED_KEY);
      localStorage.setItem(LOGIN_KEY, type);
    }
    $("#login").hidden = true;
    showApp();
  })
);

$("#logout").addEventListener("click", () => {
  if (!confirm("로그아웃할까요?")) return;
  localStorage.removeItem(LOGIN_KEY);
  sessionStorage.removeItem(LOGIN_KEY);
  showLogin();
});

let appReady = false;
function showApp() {
  $("#app").hidden = false;
  report(currentTab);
  if (appReady) return renderBoothLists(); // 다시 로그인하면 그 사람의 찜으로 다시 그려요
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
  const guestFirst = on && !isMember() && s.size === 1;
  toast(guestFirst ? "찜했어요 · 로그인하면 앱을 닫아도 남아요" : on ? "찜했어요" : "찜 해제", guestFirst ? 3000 : 1400);
  renderBoothLists();
  if ($("#sheet").open) fillSheet(id);
}

// ----- 화면 그리기 -----
const photoSrc = (p) => "images/" + p;
const thumbHTML = (b) =>
  b.photo ? `<img src="${photoSrc(b.photo)}" alt="" loading="lazy">` : icon(CATEGORIES.find((c) => c.id === b.cat).icon);
function boothCard(b) {
  const saved = getSaved().includes(b.id);
  return `<div class="booth">
    <button class="booth-open" data-open="${b.id}">
      <span class="thumb">${thumbHTML(b)}</span>
      <span class="name">${b.name}</span><span class="tag">${b.tag}</span>
    </button>
    <button class="heart ${saved ? "on" : ""}" data-save="${b.id}" aria-label="${b.name} 찜" aria-pressed="${saved}">${icon(saved ? "heart-on" : "heart")}</button>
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
  report("booth");
}
$("#sheet").addEventListener("close", () => report(currentTab));
$("#sheetSave").addEventListener("click", (e) => toggleSaved(Number(e.currentTarget.dataset.save)));
$("#sheetClose").addEventListener("click", () => $("#sheet").close());
$("#sheet").addEventListener("click", (e) => { if (e.target === e.currentTarget) $("#sheet").close(); }); // 바깥 누르면 닫기
$("#sheetMap").href = MAP_URL;
function emptyBox(text, action = "") {
  return `<div class="empty">${icon("empty")}${text}${action}</div>`;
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
  const PIN = { food: "#b3192b", goods: "#2f7a55", craft: "#f2c46d", sight: "#1e1a4d" };
  $("#mapPins").innerHTML = list.filter((b) => b.map).map(({ id, cat, name, map: [x, y] }) =>
    `<g class="pin" data-open="${id}" role="button" tabindex="0" aria-label="${name}">
      <circle cx="${x}" cy="${y}" r="20" fill="transparent"/>
      <circle cx="${x}" cy="${y}" r="11" fill="${PIN[cat]}" stroke="#4a2c1a" stroke-width="3"/>
    </g>`).join("");
  $("#booths").innerHTML = list.length
    ? list.map(boothCard).join("")
    : emptyBox(`"${q}" 부스가 없어요`, `<button class="btn-red empty-action" data-clear-search>전체 보기</button>`);

  const saved = BOOTHS.filter((b) => getSaved().includes(b.id));
  $("#saved").innerHTML = saved.length
    ? saved.map(boothCard).join("")
    : emptyBox(isMember() ? "하트를 눌러 저장" : "하트를 눌러 저장<br><small>로그인하면 계속 남아요</small>");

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
  $("#bannerHours").textContent = OUTDOOR;
  $("#mapBtn").href = MAP_URL;

  $("#quick").innerHTML = QUICK.map((label) => FACTS.find((f) => f.label === label))
    .filter((f) => f && f.value !== "확인 필요")
    .slice(0, 3)
    .map((f) => `<button data-goto="info">${icon(f.icon)}<span>${f.label}</span><small>${f.value}</small></button>`)
    .join("");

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
    ? PHOTOS.map((p) => `<button class="photo" aria-label="사진 크게 보기"><img src="${photoSrc(p)}" alt="" loading="lazy"></button>`).join("")
    : emptyBox("사진 준비 중");
  $$("#gallery .photo").forEach((btn) =>
    btn.addEventListener("click", () => {
      $("#lightbox img").src = $("img", btn).src;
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
  if (open) el.textContent = `● 영업 중 · ${CLOSE_HOUR}:00까지`;
  else if (now > end) el.textContent = "올해 마켓 종료";
  else if (h < OPEN_HOUR) el.textContent = `${OPEN_HOUR}:00 오픈`;
  else el.textContent = "오늘 영업 종료";

  // 크리스마스가 지나면 마켓 마지막 날까지 세요
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const afterXmas = new Date(MARKET_END.getFullYear() - 1, 11, 26);
  let target, label;
  if (today >= afterXmas && today <= MARKET_END) [target, label] = [MARKET_END, "마켓 마지막 날"];
  else {
    target = new Date(now.getFullYear(), 11, 25);
    if (today > target) target = new Date(now.getFullYear() + 1, 11, 25);
    label = "크리스마스";
  }
  const d = Math.round((target - today) / 86400000);
  $("#ddayLabel").textContent = label;
  $("#dday").textContent = d === 0 ? "D-Day" : `D-${d}`;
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
let currentTab = "home";
function goTab(name) {
  currentTab = name;
  report(name);
  $$(".tabbar button").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === name);
    b.toggleAttribute("aria-current", b.dataset.tab === name);
  });
  $$(".tab").forEach((t) => t.classList.toggle("active", t.id === "tab-" + name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-tab],[data-goto]");
  if (t) goTab(t.dataset.tab || t.dataset.goto);
  const o = e.target.closest("[data-open]");
  if (o) openSheet(Number(o.dataset.open));
  if (e.target.closest("[data-clear-search]")) {
    $("#search").value = query = "";
    renderBoothLists();
  }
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
function toast(msg, ms = 1400) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), ms);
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

// ----- 오프라인 표시 -----
let fakeOffline = false;
function updateOnline() {
  $("#offline").hidden = navigator.onLine && !fakeOffline;
}
addEventListener("online", updateOnline);
addEventListener("offline", updateOnline);
updateOnline();

// ----- 미리보기(관리자 화면)와 주고받기: 앱을 그냥 열면 아무 일도 안 해요 -----
const inPreview = window.parent !== window;
function authMode() {
  return localStorage.getItem(LOGIN_KEY) ? "user" : sessionStorage.getItem(LOGIN_KEY) ? "guest" : "first";
}
function report(id) {
  if (inPreview) parent.postMessage({ type: "wn:screen", id, auth: authMode() }, "*");
}
function previewGo(id) {
  if (id === "splash") return location.reload();
  if ($("#sheet").open) $("#sheet").close();
  splashDone = true;
  $("#splash").hidden = true;
  if (id === "login") return showLogin();
  if (authMode() === "first") sessionStorage.setItem(LOGIN_KEY, "guest");
  $("#login").hidden = true;
  showApp();
  if (id === "booth") {
    goTab("explore");
    openSheet(BOOTHS[0].id);
  } else goTab(id);
}
if (inPreview) {
  addEventListener("message", (e) => {
    if (e.source !== parent) return;
    const m = e.data || {};
    if (m.type === "wn:go") previewGo(m.id);
    if (m.type === "wn:auto") {
      autoSplash = m.value;
      if (autoSplash && !splashDone) setTimeout(() => autoSplash && leaveSplash(), splashWait);
    }
    if (m.type === "wn:offline") { fakeOffline = m.value; updateOnline(); }
    if (m.type === "wn:device") {
      document.documentElement.style.setProperty("--sat", m.safeTop + "px");
      document.documentElement.style.setProperty("--sab", m.safeBottom + "px");
    }
    if (m.type === "wn:auth") {
      localStorage.removeItem(LOGIN_KEY);
      sessionStorage.removeItem(LOGIN_KEY);
      if (m.mode === "first") return location.reload();
      if (m.mode === "user") localStorage.setItem(LOGIN_KEY, "kakao");
      else sessionStorage.setItem(LOGIN_KEY, "guest");
      previewGo(splashDone && !$("#app").hidden ? currentTab : "home");
    }
  });
}

hydrateIcons();
start();
