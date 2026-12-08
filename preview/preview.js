// 콘솔: 목업 크기 조절, 플로우차트 ↔ 앱 화면 연동 (알뜨르 프리뷰와 같은 구조)
(function () {
  const frame = document.getElementById("appFrame");
  const phone = document.getElementById("phone");
  const wrap = document.getElementById("phoneWrap");
  const scaleSelect = document.getElementById("scaleSelect");
  const autoToggle = document.getElementById("autoToggle");
  const currentName = document.getElementById("currentName");
  const nodes = document.querySelectorAll(".node[data-target]");

  // 기기 프로필 (CSS 포인트/dp 기준 뷰포트)
  const DEVICES = {
    iphone15pro:  { label: "iPhone 15 Pro", platform: "ios",     w: 393, h: 852, bezel: 12, radius: 68, screenRadius: 56, safeTop: 59, safeBottom: 34 },
    iphone13mini: { label: "iPhone 13 mini", platform: "ios",    w: 375, h: 812, bezel: 12, radius: 56, screenRadius: 44, safeTop: 50, safeBottom: 34 },
    galaxys23:    { label: "Galaxy S23",    platform: "android", w: 360, h: 780, bezel: 9,  radius: 42, screenRadius: 34, safeTop: 36, safeBottom: 20 },
  };
  let device = DEVICES[localStorage.getItem("wn-console:device")] ? localStorage.getItem("wn-console:device") : "iphone15pro";
  const phoneSize = () => {
    const d = DEVICES[device];
    return { w: d.w + d.bezel * 2, h: d.h + d.bezel * 2 };
  };
  const NAMES = { splash: "스플래시", login: "로그인", home: "홈", explore: "둘러보기", saved: "찜", info: "정보", booth: "부스 상세" };
  const EDGE_BY_VIA = {
    auto: "e-auto",
    social: "e-social",
    guest: "e-guest",
  };

  // ---- 목업 크기 ----
  function applyScale() {
    const { w, h } = phoneSize();
    let s = scaleSelect.value;
    if (s === "fit") {
      const header = document.querySelector(".pv-header").offsetHeight;
      const dock = document.querySelector(".pv-dock").offsetHeight;
      const avail = window.innerHeight - header - dock - 90;
      s = Math.min(1, Math.max(0.4, avail / h));
    }
    s = Number(s);
    phone.style.transform = `scale(${s})`;
    wrap.style.width = w * s + "px";
    wrap.style.height = h * s + "px";
  }

  // ---- 기기 전환 ----
  function setDevice(id) {
    device = id;
    const d = DEVICES[id];
    localStorage.setItem("wn-console:device", id);
    phone.dataset.device = id;
    phone.dataset.platform = d.platform;
    phone.style.setProperty("--w", d.w + "px");
    phone.style.setProperty("--h", d.h + "px");
    phone.style.setProperty("--bezel", d.bezel + "px");
    phone.style.setProperty("--radius", d.radius + "px");
    phone.style.setProperty("--screen-radius", d.screenRadius + "px");
    document.getElementById("deviceInfo").textContent = `${d.label} · ${d.w} × ${d.h}`;
    document.querySelectorAll("#deviceSeg button").forEach((b) => b.classList.toggle("active", b.dataset.device === id));
    sendDevice();
    applyScale();
  }
  function sendDevice() {
    const d = DEVICES[device];
    send({ type: "wn:device", platform: d.platform, safeTop: d.safeTop, safeBottom: d.safeBottom });
  }
  document.querySelectorAll("#deviceSeg button").forEach((b) => b.addEventListener("click", () => setDevice(b.dataset.device)));
  scaleSelect.addEventListener("change", applyScale);
  window.addEventListener("resize", applyScale);

  // ---- 앱으로 메시지 보내기 ----
  function send(msg) { frame.contentWindow.postMessage(msg, "*"); }

  setDevice(device);

  frame.addEventListener("load", () => {
    send({ type: "wn:auto", value: autoToggle.checked });
    sendDevice();
  });
  autoToggle.addEventListener("change", () => send({ type: "wn:auto", value: autoToggle.checked }));
  // 오프라인 흉내: 앱이 인터넷이 끊긴 것처럼 보이게 (받아 둔 코스·오프라인 표시 확인용)
  const offlineToggle = document.getElementById("offlineToggle");
  offlineToggle.addEventListener("change", () => send({ type: "wn:offline", value: offlineToggle.checked }));
  frame.addEventListener("load", () => send({ type: "wn:offline", value: offlineToggle.checked }));
  // 사용자 상태 바꾸기 (처음 방문 / 둘러보기 / 로그인) — 화면 차이를 비교해 보기 위한 콘솔 기능
  document.getElementById("authSelect").addEventListener("change", (e) => send({ type: "wn:auth", mode: e.target.value }));
  // 화면을 바꿀 때 휴대폰 목업이 화면 밖(예: 아래 플로우차트까지 내려가 있을 때)이면 다시 보이게 올림
  function showPhone() {
    const r = wrap.getBoundingClientRect();
    const top = document.querySelector(".pv-header").getBoundingClientRect().bottom;
    const bottom = document.querySelector(".pv-dock").getBoundingClientRect().top;
    if (r.top < top || r.top > bottom - 120) wrap.scrollIntoView({ block: "start" }); // 부드러운 스크롤은 화면 전환 중 끊길 수 있어 즉시 이동
  }
  document.getElementById("restartBtn").addEventListener("click", () => { showPhone(); send({ type: "wn:go", id: "splash" }); });

  nodes.forEach((n) => n.addEventListener("click", () => { showPhone(); send({ type: "wn:go", id: n.dataset.target }); }));

  // ---- 앱에서 오는 메시지 ----
  let lastScreen = null;
  window.addEventListener("message", (e) => {
    const msg = e.data || {};
    if (msg.type === "wn:screen") {
      if (lastScreen === "splash" && msg.id === "login" && !pendingVia) flashEdge("e-auto");
      if (lastScreen === "splash" && msg.id === "home" && !pendingVia) flashEdge("e-return"); // 다시 방문: 스플래시 → 홈
      lastScreen = msg.id;
      pendingVia = null;
      currentName.textContent = NAMES[msg.id] || msg.id;
            phone.dataset.statusbar = "light"; // 스플래시·로그인은 남색, 앱은 빨간 머리줄이라 늘 흰 상태바
      phone.dataset.screen = msg.id;
      if (msg.auth) document.getElementById("authSelect").value = msg.auth; // 앱의 로그인 상태와 맞춤
      nodes.forEach((n) => n.classList.toggle("active", n.dataset.target === msg.id));
    }
    if (msg.type === "wn:transition") {
      pendingVia = msg.via;
      if (EDGE_BY_VIA[msg.via]) flashEdge(EDGE_BY_VIA[msg.via]);
    }
  });
  let pendingVia = null;

  // 화면 전환에 쓰인 경로를 잠깐 강조
  function flashEdge(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("flash");
    setTimeout(() => el.classList.remove("flash"), 900);
  }
})();
