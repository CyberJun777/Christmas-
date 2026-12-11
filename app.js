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
// 카카오 로그인: Kakao Developers 앱의 "REST API 키". 비워 두면 예전처럼 데모 로그인(바로 들어가기)
// shortcut: 키가 브라우저 코드에 보여요(정적 사이트라 서버가 없음). 실제 서비스면 토큰 교환을 서버로 옮기기
const KAKAO_REST_KEY = "6ab9c170b3aff1fa60e742dc2fef115a";
const MAP_URL = "https://map.naver.com/v5/search/%EB%B0%94%EC%9D%B4%EB%82%98%ED%9D%90%ED%8A%BC%20%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4%20%EB%B0%95%EB%AC%BC%EA%B4%80";

// 아이콘: images/icons/<이름>.svg 파일이 있으면 그 이미지를, 없으면 이모지를 보여줘요
const ICONS = {
  "avatar":      "⛄",
  "logout":      "🚪",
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
  "fee":         "🎫",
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
const HOURS = { "야외": OUTDOOR, "실내": "10:30부터" };
const ZONE_ICON = { "야외": "time", "실내": "seller" };

// 부스 — 2026 현장 "크리스마스마켓 안내도"를 옮겼어요. 1–30은 안내도 부스 번호 그대로
// photo에 images 폴더 사진 파일 이름을 넣으면 사진이, 없으면 분류 아이콘이 나와요
// zone: "야외" 또는 "실내", spot: 마켓 안 위치. 모르면 "" → 화면에 안 나와요
const B = (id, cat, name, tag, spot, more = {}) => ({ id, cat, name, tag, spot, zone: id <= 30 ? "야외" : "", photo: "", ...more });
const BOOTHS = [
  B(1,  "food",  "박물관 공식부스", "뱅쇼 · 한정판 오너먼트", "주차장 앞 첫 줄", { featured: true, photo: "market/booth01-gluehwein.jpg" }),
  B(2,  "goods", "산타클로젯",     "잡화",                 "주차장 앞 첫 줄"),
  B(3,  "goods", "월정스캔들",     "무드등 · 크리스마스 잡화", "주차장 앞 둘째 줄"),
  B(4,  "craft", "ROH쥬얼리",     "실버쥬얼리 · 매듭공예",   "주차장 앞 둘째 줄"),
  B(5,  "craft", "니트홀릭",       "손뜨개 · 액세서리",      "주차장 앞 둘째 줄"),
  B(6,  "goods", "마트료미술점",   "마트료시카 · 러시아 잡화", "주차장 쪽 끝", { featured: true, photo: "market/booth06-matryoshka.jpg" }),
  B(7,  "craft", "바늘공작소",     "핸드메이드 인형 · 패브릭", "주차장 쪽 끝"),
  B(8,  "food",  "마담나탈리소셜클럽", "와인 등 주류",         "트리 오른쪽"),
  B(9,  "craft", "INANI",         "유리공예",              "트리 오른쪽"),
  B(10, "craft", "나무비제주",     "캔들 · 방향제 · 리스",    "트리 오른쪽", { photo: "market/booth10-namubi.jpg" }),
  B(11, "goods", "쭈니하니",       "크리스마스 소품 · 잡화",  "트리 오른쪽"),
  B(12, "craft", "하나아토",       "레진 액세서리 · 블럭",    "마당 가운데", { photo: "market/booth12-hanaato.jpg" }),
  B(13, "craft", "달님",          "가죽공예 · 업사이클링 유리잔", "마당 가운데"),
  B(14, "goods", "루돌프선물보따리", "크리스마스 잠옷",        "마당 가운데"),
  B(15, "craft", "제재공간",       "목공예 · 반려동물 뜨개",   "마당 가운데"),
  B(16, "craft", "테리베리스",     "뜨개 제품 · 잡화",        "마당 가운데 오른쪽"),
  B(17, "craft", "글라글라스",     "스테인드글라스 · 잡화",    "마당 가운데 오른쪽"),
  B(18, "goods", "제주로망스",     "스노우볼 · 오르골",       "산타스토어 앞", { featured: true }),
  B(19, "goods", "오마이제주",     "의류 · 패션 소품",        "산타스토어 앞"),
  B(20, "food",  "해수네",        "농산물 · 감귤칩 · 양말목",  "토마스하우스 앞"),
  B(21, "food",  "온정푸드",       "건어물 · 건과일 · 스낵",   "토마스하우스 앞"),
  B(22, "food",  "제주자연초",     "발효식초 · 과일청 · 시럽",  "토마스하우스 앞"),
  B(23, "craft", "숲속나무공방",   "목공예",                "토마스하우스 앞"),
  B(24, "craft", "크림앤페이퍼",   "케이크토퍼 · 크리스마스카드", "도로 쪽 아래"),
  B(25, "goods", "로우하이",       "아기 의류 · 소품",        "도로 쪽 아래"),
  B(26, "craft", "실버라이닝B",    "금속 오브제 · 실버쥬얼리",  "도로 쪽 아래"),
  B(27, "craft", "소꿉놀이",       "핸드메이드 패브릭 · 앞치마", "산타스토어 왼쪽 아래"),
  B(28, "craft", "사이공방",       "탄생석 · 원석 · 액세서리",  "산타스토어 왼쪽 아래"),
  B(29, "goods", "가가멜",        "크리스마스 선물 · 장난감",  "산타스토어 왼쪽 아래"),
  B(30, "goods", "스윗한홍가",     "슈링클즈 · 오너먼트 · 잡화", "산타스토어 왼쪽"),
  B(31, "sight", "크리스마스 박물관", "10:30부터 · 1,000원",    "입구 바로 앞 건물", { zone: "실내", photo: "market/museum-31.jpg", featured: true }),
  B(32, "food",  "예거가르텐",     "체험 · 와플 · 뱅쇼",      "박물관 왼쪽 건물", { featured: true }),
  B(33, "goods", "1225",          "의류 · 잡화",            "예거가르텐 아래 건물"),
  B(34, "food",  "리지코티지",     "쿠키 · 카페",            "도로 쪽 건물", { featured: true }),
  B(35, "goods", "산타스토어 · 시간여행자의집", "1층 크리스마스 잡화 · 2층 빈티지숍", "마당 아래 왼쪽 건물", { photo: "market/santa-store.jpg" }),
  B(36, "goods", "토마스하우스",   "미니카 · 피규어",         "마당 아래 오른쪽 건물", { photo: "market/thomas-house.jpg" }),
  B(37, "sight", "크리스마스 트리", "50살 비자나무에 꾸민 트리",    "마당 한가운데", { featured: true, photo: "market/bija-tree.jpg" }),
];

// 기분별 추천 (짧게) — booths: 누르면 바로 열리는 부스 번호
const MOODS = [
  { name: "실내",  icon: "mood-cold",   text: "뱅쇼 한 잔 → 실내 박물관",      booths: [1, 32, 31] },
  { name: "먹거리", icon: "mood-hungry", text: "와플 · 쿠키 · 제주 간식",       booths: [32, 34, 21] },
  { name: "기념품",  icon: "mood-gift",   text: "스노우볼 · 마트료시카 · 장난감", booths: [18, 6, 29] },
  { name: "포토스팟", icon: "mood-photo",  text: "트리 · 박물관 앞",          booths: [37, 31] },
];

// 지도 — 안내도를 보고 다시 그린 좌표 (지도 그림 0–414 × 0–250)
// 줄 부스: 가운데 선의 시작점·끝점, 두께. 칸은 ids 순서대로 고르게 나눠요
const MAP_ROWS = [
  { ids: [1, 2],          from: [219, 65],  to: [274, 101], w: 16 },
  { ids: [3, 4, 5],       from: [280, 111], to: [313, 132], w: 9 },
  { ids: [6, 7],          from: [328, 144], to: [328, 183], w: 10 },
  { ids: [8, 9],          from: [216, 111], to: [216, 168], w: 9.5 },
  { ids: [10, 11],        from: [226, 111], to: [226, 168], w: 9.5 },
  { ids: [12, 13],        from: [253, 130], to: [253, 168], w: 10 },
  { ids: [14, 15],        from: [263, 130], to: [263, 168], w: 10 },
  { ids: [16, 17],        from: [282, 158], to: [302, 158], w: 19 },
  { ids: [18, 19],        from: [153, 186], to: [220, 186], w: 9 },
  { ids: [20, 21, 22, 23], from: [244, 187], to: [311, 187], w: 10 },
  { ids: [24, 25, 26],    from: [66, 191],  to: [48, 224],  w: 10 },
  { ids: [27, 28, 29],    from: [52, 234],  to: [92, 234],  w: 9 },
  { ids: [30],            from: [99, 208],  to: [99, 228],  w: 10 },
];
// 건물: 꼭짓점들
const MAP_BUILDINGS = {
  32: [[108, 109], [130, 82], [159, 104], [140, 131]],
  33: [[87, 136], [108, 109], [140, 131], [121, 159]],
  34: [[66, 166], [82, 147], [115, 171], [99, 190]],
  35: [[108, 197], [197, 197], [197, 239], [108, 239]],
  36: [[210, 198], [292, 198], [292, 240], [210, 240]],
};

// 정보 (확인 안 된 건 "확인 필요"로 두고 나중에 채워요)
const FACTS = [
  { icon: "place",   label: "장소",  value: "서귀포 안덕면 서광리" },
  { icon: "date",    label: "기간",  value: "11. 21. ~ 2027. 1. 3." },
  { icon: "time",    label: "야외",  value: OUTDOOR },
  ...(LATE ? [] : [{ icon: "date", label: "12/26~", value: "14:00 – 18:00" }]),
  { icon: "seller",  label: "실내",  value: "10:30부터" },
  { icon: "seller",  label: "가게",  value: "60여 곳" },
  { icon: "fee",     label: "입장료", value: "마켓 무료 · 박물관 1,000원" },
  { icon: "parking", label: "주차",  value: "무료 · 주말 저녁 붐빔" },
];

// 갤러리 사진 — images 폴더 파일 이름
const PHOTOS = ["market/night-market.jpg", "market/snowglobes.jpg", "market/gluehwein.jpg", "market/snowglobe-shop.jpg", "market/museum-tree.jpg", "market/museum-ornaments.jpg", "market/wood-village.jpg", "market/indoor-tree.jpg"];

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
  kakaoPending.then(() => (localStorage.getItem(LOGIN_KEY) ? showApp() : showLogin()));
}
function start() {
  kakaoPending = finishKakaoLogin();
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
    else if (KAKAO_REST_KEY && !inPreview) return startKakaoLogin(); // 진짜 카카오 로그인 화면으로
    else becomeMember(type);
    $("#login").hidden = true;
    showApp();
  })
);
function becomeMember(type, name = "") {
  // 둘러보기 때 찜한 것도 로그인하면 함께 남겨요
  const merged = new Set([...JSON.parse(localStorage.getItem(SAVED_KEY) || "[]"), ...JSON.parse(sessionStorage.getItem(SAVED_KEY) || "[]")]);
  localStorage.setItem(SAVED_KEY, JSON.stringify([...merged]));
  sessionStorage.removeItem(SAVED_KEY);
  localStorage.setItem(LOGIN_KEY, type);
  if (name) localStorage.setItem(NAME_KEY, name);
}

// ----- 카카오 로그인 (REST API, 닉네임만 받아요. 토큰은 저장하지 않아요) -----
const NAME_KEY = "wn_name";
const KAKAO_REDIRECT = location.origin + location.pathname.replace(/index\.html$/, "");
let kakaoPending = Promise.resolve();
function startKakaoLogin() {
  const state = crypto.randomUUID();
  sessionStorage.setItem("wn_kakao_state", state);
  location.href = "https://kauth.kakao.com/oauth/authorize?" +
    new URLSearchParams({ client_id: KAKAO_REST_KEY, redirect_uri: KAKAO_REDIRECT, response_type: "code", scope: "profile_nickname", state });
}
async function finishKakaoLogin() {
  const code = params.get("code"), state = params.get("state"), err = params.get("error");
  if (!code && !err) return;
  history.replaceState(null, "", KAKAO_REDIRECT); // 주소창에서 code를 지워요
  const expected = sessionStorage.getItem("wn_kakao_state");
  sessionStorage.removeItem("wn_kakao_state");
  try {
    if (err) throw new Error(err === "access_denied" ? "로그인을 취소했어요" : err);
    if (!expected || state !== expected) throw new Error("다시 시도해 주세요"); // 다른 곳에서 온 요청 막기
    const tok = await fetch("https://kauth.kakao.com/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" },
      body: new URLSearchParams({ grant_type: "authorization_code", client_id: KAKAO_REST_KEY, redirect_uri: KAKAO_REDIRECT, code }),
    }).then((r) => r.json());
    if (!tok.access_token) throw new Error(tok.error_description || "토큰을 못 받았어요");
    const me = await fetch("https://kapi.kakao.com/v2/user/me", { headers: { Authorization: "Bearer " + tok.access_token } }).then((r) => r.json());
    becomeMember("kakao", me.kakao_account?.profile?.nickname || me.properties?.nickname || "");
  } catch (e) {
    loginMsg(`카카오 로그인 실패 · ${e.message}`);
  }
}
if (KAKAO_REST_KEY) $("#loginHint").textContent = "로그인하면 찜이 앱을 닫아도 남아요 · 카카오 닉네임만 받아요";
function loginMsg(text) {
  const m = $("#loginMsg");
  m.textContent = text;
  m.hidden = !text;
}

$("#logout").addEventListener("click", () => {
  if (!confirm("로그아웃할까요?")) return;
  localStorage.removeItem(LOGIN_KEY);
  localStorage.removeItem(NAME_KEY);
  sessionStorage.removeItem(LOGIN_KEY);
  showLogin();
});

let appReady = false;
function showApp() {
  $("#app").hidden = false;
  const name = isMember() && localStorage.getItem(NAME_KEY);
  $("#userName").textContent = name ? `${name}님` : "방문객님";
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
      <span class="name">${b.name}</span><span class="tag">${b.id <= 30 ? b.id + "번 · " : ""}${b.tag}</span>
    </button>
    ${heartBtn(b, saved)}
  </div>`;
}
const heartBtn = (b, saved) =>
  `<button class="heart ${saved ? "on" : ""}" data-save="${b.id}" aria-label="${b.name} 찜" aria-pressed="${saved}">${icon(saved ? "heart-on" : "heart")}</button>`;
// 사진 없는 부스는 한 줄로: 지도와 같은 색 번호표 + 이름 + 품목
function boothRow(b) {
  const saved = getSaved().includes(b.id);
  const badge = b.id <= 30 ? b.id : icon(CATEGORIES.find((c) => c.id === b.cat).icon);
  return `<div class="booth-row">
    <button class="booth-open" data-open="${b.id}">
      <span class="num" style="--c:${MAP_COLOR[b.cat]}">${badge}</span>
      <span class="txt"><b>${b.name}</b><small>${b.tag}</small></span>
    </button>
    ${heartBtn(b, saved)}
  </div>`;
}
// 사진 있는 부스를 먼저 크게, 나머지는 한 줄 목록
const listHTML = (list) => list.filter((b) => b.photo).map(boothCard).join("") + list.filter((b) => !b.photo).map(boothRow).join("");

// ----- 부스 상세 (아래에서 올라오는 시트) -----
function fillSheet(id) {
  const b = BOOTHS.find((x) => x.id === id);
  const cat = CATEGORIES.find((c) => c.id === b.cat);
  const saved = getSaved().includes(id);
  $("#sheetThumb").innerHTML = thumbHTML(b);
  $("#sheetName").textContent = b.name;
  $("#sheetTag").textContent = (b.id <= 30 ? b.id + "번 부스 · " : "") + b.tag;
  $("#sheetLocate").dataset.locate = id;
  $("#sheetMeta").innerHTML = [
    `<li>${icon(cat.icon)}<b>분류</b><span class="v">${cat.name}</span></li>`,
    b.zone && `<li>${icon(ZONE_ICON[b.zone])}<b>${b.zone}</b><span class="v">${HOURS[b.zone] || ""}</span></li>`,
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
$("#sheetLocate").addEventListener("click", (e) => {
  $("#sheet").close();
  locateOnMap(Number(e.currentTarget.dataset.locate));
});

// ----- 마켓 지도 -----
const MAP_COLOR = { food: "#b3192b", goods: "#2f7a55", craft: "#e0a83a", sight: "#1e1a4d" };
const pts = (p) => p.map(([x, y]) => `${x},${y}`).join(" ");
function renderMap() {
  const cells = MAP_ROWS.flatMap(({ ids, from: [x1, y1], to: [x2, y2], w }) => {
    const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    const nx = (-uy * w) / 2, ny = (ux * w) / 2, step = len / ids.length;
    return ids.map((id, i) => {
      const a = [x1 + ux * step * i, y1 + uy * step * i], z = [a[0] + ux * step, a[1] + uy * step];
      const poly = [[a[0] + nx, a[1] + ny], [z[0] + nx, z[1] + ny], [z[0] - nx, z[1] - ny], [a[0] - nx, a[1] - ny]];
      return { id, poly, c: [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2] };
    });
  });
  const center = (p) => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
  const booth = (id) => BOOTHS.find((b) => b.id === id);
  const label = (name) => name.replace(" · ", "\n").split("\n");
  $("#mapBooths").innerHTML =
    cells.map(({ id, poly, c: [x, y] }) => `<g class="m-spot" data-open="${id}" data-cat="${booth(id).cat}" role="button" tabindex="0" aria-label="${id}번 ${booth(id).name}">
      <polygon points="${pts(poly)}" fill="${MAP_COLOR[booth(id).cat]}"/>
      <circle cx="${x}" cy="${y}" r="5.2"/><text x="${x}" y="${y + 2.4}">${id}</text></g>`).join("") +
    Object.entries(MAP_BUILDINGS).map(([id, poly]) => {
      const b = booth(Number(id)), [x, y] = center(poly), lines = label(b.name);
      return `<g class="m-spot m-bld" data-open="${id}" data-cat="${b.cat}" role="button" tabindex="0" aria-label="${b.name}">
        <polygon points="${pts(poly)}" fill="${MAP_COLOR[b.cat]}"/>
        ${lines.map((t, i) => `<text x="${x}" y="${y + 2.5 + (i - (lines.length - 1) / 2) * 9}">${t}</text>`).join("")}</g>`;
    }).join("");
  $$("#marketMap .m-spot").forEach((g) =>
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSheet(Number(g.dataset.open)); } })
  );
  mapCenters = [...cells.map(({ id, c }) => [id, c]), ...Object.entries(MAP_BUILDINGS).map(([id, p]) => [Number(id), center(p)]), [31, [168, 62]], [37, [190, 130]]];
}
// 부스 칸이 작아서, 칸 사이를 눌러도 가장 가까운 부스(그림 단위 16 안)를 열어요
let mapCenters = [];
$("#marketMap").addEventListener("click", (e) => {
  if (e.target.closest("[data-open]")) return;
  const svg = e.currentTarget, p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  let best = null, bestD = 16;
  for (const [id, [x, y]] of mapCenters) {
    const d = Math.hypot(x - p.x, y - p.y);
    if (d < bestD) [best, bestD] = [id, d];
  }
  if (best) openSheet(best);
});
function locateOnMap(id) {
  clearFilters();
  goTab("explore");
  const g = $(`#marketMap [data-open="${id}"]`);
  if (!g) return;
  $$("#marketMap .picked").forEach((x) => x.classList.remove("picked"));
  g.classList.add("picked");
  const [, [x, y]] = mapCenters.find(([i]) => i === id);
  const name = BOOTHS.find((b) => b.id === id).name.split(" · ")[0];
  const w = name.length * 6.4 + 12, top = y < 30 ? y + 10 : y - 22; // 이름표: 부스 위(위쪽 끝이면 아래)
  $("#mapPick").innerHTML = `<rect x="${x - w / 2}" y="${top}" width="${w}" height="13" rx="6.5"/><text x="${x}" y="${top + 9.2}">${name}</text>`;  centerOnMap(g);
  g.classList.remove("flash"); void g.getBoundingClientRect(); g.classList.add("flash");
}
// 검색·분류를 풀어서 지도가 다 보이게
function clearFilters() {
  query = $("#search").value = "";
  currentCat = "all";
  renderChips();
  renderBoothLists();
}
function centerOnMap(el) {
  const box = $(".map-scroll");
  if (!box.dataset.centered) box.dataset.centered = 1; // goTab의 처음 가운데 맞추기를 건너뛰어요
  const r = el.getBoundingClientRect(), br = box.getBoundingClientRect();
  box.scrollBy({ left: r.left + r.width / 2 - (br.left + br.width / 2), behavior: "smooth" });
}

function emptyBox(text, action = "") {
  return `<div class="empty">${icon("empty")}${text}${action}</div>`;
}

let currentCat = "all";
let query = "";

function renderBoothLists() {
  $("#featured").innerHTML = BOOTHS.filter((b) => b.featured).sort((a, b) => !!b.photo - !!a.photo).map(boothCard).join(""); // 사진 있는 부스 먼저

  const q = query.trim();
  const list = BOOTHS.filter(
    (b) => (currentCat === "all" || b.cat === currentCat) &&
           (!q || (b.name + b.tag).includes(q))
  );
  const shown = new Set(list.map((b) => String(b.id)));
  $$("#marketMap .m-spot").forEach((g) => g.classList.toggle("dim", !shown.has(g.dataset.open)));
  $("#tab-explore").classList.toggle("searching", !!q); // 검색 중엔 지도를 접고 결과부터
  $("#booths").innerHTML = list.length
    ? listHTML(list)
    : emptyBox(`"${q}" 부스가 없어요`, `<button class="btn-red empty-action" data-clear-search>전체 보기</button>`);

  const saved = BOOTHS.filter((b) => getSaved().includes(b.id));
  $("#saved").innerHTML = saved.length
    ? listHTML(saved)
    : emptyBox(isMember() ? "하트를 눌러 저장" : "하트를 눌러 저장<br><small>로그인하면 계속 남아요</small>");

  $$(".booth [data-save], .booth-row [data-save]").forEach((btn) =>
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

  // 바로가기: 화장실·주차는 지도에서 표시, 뱅쇼는 검색
  $$("[data-go-map]").forEach((btn) =>
    btn.addEventListener("click", () => {
      clearFilters();
      goTab("explore");
      const els = $$(btn.dataset.goMap === "wc" ? "#marketMap .m-wc" : "#marketMap .m-park");
      centerOnMap(els[Math.floor(els.length / 2)]);
      els.forEach((el) => { el.classList.remove("flash"); void el.getBoundingClientRect(); el.classList.add("flash"); });
    })
  );
  $$("[data-go-search]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const s = $("#search");
      s.value = btn.dataset.goSearch;
      s.dispatchEvent(new Event("input"));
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
  renderMap();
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
  const box = $(".map-scroll"); // 지도는 처음 열 때 박물관·마당이 가운데 오게
  if (name === "explore" && !box.dataset.centered) { box.scrollLeft = (box.scrollWidth - box.clientWidth) * 0.45; box.dataset.centered = 1; }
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
