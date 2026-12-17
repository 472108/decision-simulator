// ---------- 시나리오 데이터 ----------
// signals: 이 대안을 고르는 것 자체가 시사하는 편향 {편향키: {s: 강도, why: 설명}}
const SAFE = (rate) => ({ name: "1년 정기예금", tag: "원금 보장", seen: [`연 ${rate}% 확정 이자`, "가격 변동 없음", "중도 해지 시 이자 감소"], er: rate, vol: 0 });

const PRESETS = [
  { key: "hype", title: "급등주 열풍", money: 10000000, horizon: "1년", rf: 3.2,
    situation: "여유 자금 1,000만 원이 생겼어요. 요즘 주변에서는 온통 한 AI 반도체 종목 이야기뿐이에요.",
    alts: [
      { name: "N테크 (AI 반도체 단일 종목)", tag: "화제의 급등주", seen: ["최근 3개월 +85% 상승", "커뮤니티 언급량 6배 증가", "주가수익비율(PER) 60배"], er: 12, vol: 55,
        signals: { herd: { s: 0.4, why: "최근 급등·화제성이 큰 대안을 선택" } } },
      { name: "글로벌 지수 ETF", tag: "분산 투자", seen: ["최근 3개월 +4%", "수천 개 기업에 나눠 투자", "연 보수 0.1%"], er: 7, vol: 16 },
      { name: "K바이오 추가 매수", tag: "이미 보유 중인 손실 종목", seen: ["내 매수가 대비 −35%", "임상 3상 결과 발표 지연", "추가 매수하면 평균 단가가 낮아짐"], er: 4, vol: 45,
        signals: { loss: { s: 0.45, why: "손실 중인 종목에 돈을 더 넣는 선택" }, anchor: { s: 0.25, why: "평균 단가를 낮추려는 선택은 매수가를 기준점으로 삼기 쉬움" } } },
      SAFE(3.2),
    ],
    example: { pick: "A", conf: 85, reason: "요즘 커뮤니티에서 다들 N테크 얘기뿐이고 3개월 만에 85%나 급등했어요. AI는 무조건 대세라 지금 안 사면 놓칠 것 같아요." } },

  { key: "crash", title: "갑작스러운 하락장", money: 10000000, horizon: "1년", rf: 3.2,
    situation: "1년 동안 모은 지수 ETF 1,000만 원이 3주 만에 −22%가 됐어요. 뉴스는 매일 경기침체를 경고하고 있어요.",
    alts: [
      { name: "전부 팔고 예금으로", tag: "손실 확정", seen: ["추가 하락은 피할 수 있음", "−22% 손실이 확정됨", "예금 연 3.2%"], er: 3.2, vol: 0,
        signals: { loss: { s: 0.35, why: "하락 직후 더 잃는 것이 두려워 위험 자산을 모두 정리하는 선택(근시안적 손실회피)" }, herd: { s: 0.2, why: "공포 뉴스가 쏟아질 때 다수와 함께 매도" } } },
      { name: "그대로 보유", tag: "계획 유지", seen: ["과거 큰 하락 뒤 대체로 1~2년 안에 회복", "오늘도 −3%", "매일 평가손실 알림"], er: 7, vol: 18 },
      { name: "절반만 팔기", tag: "위험 줄이기", seen: ["손실 절반 확정", "남은 절반은 회복 기회 유지", "마음이 조금 편해짐"], er: 5.1, vol: 9 },
      { name: "2배 레버리지 ETF로 갈아타기", tag: "반등 노리기", seen: ["반등하면 수익 2배", "커뮤니티: ‘지금이 바닥’", "하락이 이어지면 손실도 2배"], er: 8, vol: 50,
        signals: { herd: { s: 0.35, why: "‘지금이 바닥’이라는 다수 의견에 기대는 선택" }, over: { s: 0.3, why: "바닥을 맞힐 수 있다는 믿음이 필요한 선택" } } },
    ] },

  { key: "coin", title: "단톡방의 수익 인증", money: 5000000, horizon: "1년", rf: 3.2,
    situation: "친구가 6개월 만에 3배를 벌었다며 같은 코인을 추천했어요. 단톡방에는 매일 수익 인증이 올라와요. 투자할 돈은 500만 원이에요.",
    alts: [
      { name: "친구가 추천한 코인 X", tag: "지인 추천", seen: ["친구 수익 6개월 +200%", "단톡방 매일 수익 인증", "거래소 상장 1년 미만"], er: 15, vol: 85,
        signals: { herd: { s: 0.45, why: "지인과 단톡방의 수익 인증을 따라가는 선택" } } },
      { name: "고배당주 ETF", tag: "배당", seen: ["배당수익률 연 5% 수준", "최근 3개월 −2%", "주가 움직임이 느림"], er: 6.5, vol: 14 },
      { name: "단기 국채 ETF", tag: "채권", seen: ["연 3.6% 수준", "가격 변동 매우 작음", "언제든 매도 가능"], er: 3.6, vol: 3 },
      SAFE(3.2),
    ] },

  { key: "anchor", title: "15만 원의 기억", money: 10000000, horizon: "1년", rf: 3.2,
    situation: "1년 전 15만 원에 산 M전자 주식(1,000만 원어치)이 지금 9만 원이에요. 최근 실적은 조금 나아졌지만 업황 전망은 엇갈려요.",
    alts: [
      { name: "15만 원 회복까지 보유", tag: "원금 회복 대기", seen: ["내 매수가 15만 원", "현재 9만 원 (−40%)", "최근 분기 실적 소폭 개선"], er: 6, vol: 38,
        signals: { anchor: { s: 0.45, why: "‘15만 원’이라는 내 매수가를 목표로 삼는 선택" }, loss: { s: 0.3, why: "손실을 확정하지 않으려는 선택" } } },
      { name: "팔고 지수 ETF로 갈아타기", tag: "갈아타기", seen: ["손실 −40% 확정", "수천 개 기업에 분산", "연 보수 0.1%"], er: 7, vol: 16 },
      { name: "절반만 팔기", tag: "비중 줄이기", seen: ["손실 절반 확정", "나머지는 회복 기회 유지", "한 종목 쏠림 완화"], er: 6.5, vol: 20 },
      { name: "추가 매수로 평단 낮추기", tag: "물타기", seen: ["평균 단가 12만 원으로 하락", "회복 기준가가 낮아짐", "한 종목 비중이 더 커짐"], er: 6, vol: 42,
        signals: { loss: { s: 0.4, why: "손실 종목에 돈을 더 넣는 선택" }, anchor: { s: 0.35, why: "평균 단가를 기준점으로 삼는 선택" } } },
    ] },
];

const RISK_LEVELS = [
  { v: 0, label: "없음" }, { v: 5, label: "낮음" }, { v: 18, label: "보통" }, { v: 35, label: "높음" }, { v: 60, label: "매우 높음" },
];
const OWN_EXAMPLE = {
  sit: "작년에 산 2차전지 종목이 지금 −40%예요. 계속 들고 있을지, 정리하고 다른 데로 옮길지 고민 중이에요.",
  money: 800, horizon: "1년",
  alts: [
    { name: "계속 보유", info: "업황 회복 뉴스가 가끔 나옴", er: 8, vol: 35 },
    { name: "팔고 지수 ETF로", info: "손실 확정, 분산 투자", er: 7, vol: 18 },
    { name: "팔고 예금", info: "연 3% 정도", er: 3, vol: 0 },
    { name: "추가 매수", info: "평단을 낮출 수 있음", er: 8, vol: 60 },
  ],
};

const PROFILES = { stable: { label: "안정형", g: 3 }, neutral: { label: "중립형", g: 1.5 }, aggr: { label: "공격형", g: 0.6 } };

const BIASES = [
  { key: "loss", name: "손실회피",
    words: ["본전", "손절", "아깝", "아까워", "회복", "물타", "손실 확정", "기다리", "언젠가", "팔면 손해", "더 떨어질", "무서"],
    q: "지금 이 자산을 갖고 있지 않다고 가정해 보세요. 오늘 이 가격에 새로 사시겠어요?",
    info: "이미 잃은 돈(매몰비용)은 어떤 선택을 해도 돌아오지 않아요. 판단 기준은 ‘앞으로의 기대수익과 위험’이어야 해요." },
  { key: "herd", name: "군집행동",
    words: ["다들", "남들", "커뮤니티", "유튜브", "유튜버", "주변", "친구", "인기", "화제", "놓치", "뒤처", "급등", "대세", "FOMO", "단톡", "인증"],
    q: "이 대안이 화제가 되기 전이었어도 같은 선택을 했을까요? ‘남들이 한다’ 말고 남는 근거는 무엇인가요?",
    info: "많이 언급된다는 것은 수익의 근거가 아니에요. 이미 크게 오른 뒤라면 좋은 소식은 가격에 상당 부분 반영됐을 수 있어요." },
  { key: "confirm", name: "확증편향",
    words: ["확실", "무조건", "틀림없", "반드시", "당연", "믿", "역시", "호재"],
    q: "이 판단이 틀렸다고 말해 줄 근거를 세 가지 찾는다면 무엇일까요?",
    info: "자기 생각을 지지하는 정보만 모으면 확신은 커지지만 판단의 정확도는 올라가지 않아요. 반대 근거를 먼저 찾아보는 것이 교정의 시작이에요." },
  { key: "over", name: "과잉확신",
    words: ["내가 보기", "자신 있", "감이", "촉이", "100%", "절대", "잘 알", "바닥"],
    q: null, info: null },
  { key: "anchor", name: "앵커링",
    words: ["샀던", "매수가", "평단", "전고점", "예전 가격", "원래 가격", "고점 대비", "15만"],
    q: "과거 가격이나 내 매수가를 지우고, 현재 가치와 앞으로의 전망만으로 다시 판단해 보세요.",
    info: "시장은 내가 얼마에 샀는지 모르고 신경 쓰지 않아요. 기준점이 된 숫자가 판단을 끌어당기고 있지 않은지 점검해 보세요." },
];
const BIAS_KEYS = BIASES.map((b) => b.key);

const REASON_CATS = [
  { name: "위험 고려", words: ["위험", "변동", "리스크", "하락", "손실 가능", "떨어질"] },
  { name: "분산·비중", words: ["분산", "비중", "나눠", "포트폴리오", "일부만", "절반"] },
  { name: "기간·목표", words: ["기간", "장기", "1년", "목표", "필요한 돈"] },
  { name: "대안 비교", words: ["기회비용", "대안", "비교", "예금", "금리", "대신", "보다"] },
  { name: "수치·근거", words: ["실적", "PER", "밸류", "수익률", "배당", "재무", "기대수익", "확률", "%"] },
];

// ---------- 현재 시나리오 ----------
let SC = null;          // {title, situation, money, horizon, rf, alts[], own?, ai?, example?}
let ALTS = [];
const aiScenarios = []; // 이번 방문에서 AI가 만든 시나리오
const ID = ["A", "B", "C", "D"];

function setScenario(sc) {
  SC = sc;
  ALTS = sc.alts.map((a, i) => ({ signals: {}, ...a, id: ID[i] }));
}

// ---------- 계산 ----------
const $ = (id) => document.getElementById(id);
const won = (n) => Math.round(n).toLocaleString("ko-KR") + "원";
const wonS = (n) => (Math.round(n) < 0 ? "−" : "") + won(Math.abs(n));
const pct = (n, d = 1) => (n >= 0 ? "" : "−") + Math.abs(n).toFixed(d) + "%";

function erf(x) { // Abramowitz–Stegun 근사
  const s = Math.sign(x); x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return s * y;
}
const normCdf = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
function lossProb(a) { return a.vol === 0 ? (a.er < 0 ? 100 : 0) : normCdf((0 - a.er) / a.vol) * 100; }

// 확실성 등가 수익률(%) = 기대수익 − ½·γ·σ²
function ce(a, g) { return (a.er / 100 - 0.5 * g * (a.vol / 100) ** 2) * 100; }

function cbaTable(g) {
  const rows = ALTS.map((a) => ({ a, ce: ce(a, g), loss: lossProb(a) }));
  const max = Math.max(...rows.map((r) => r.ce));
  // 최적 대안 대비 위험조정 수익이 1%p 낮을 때마다 10점 감점
  rows.forEach((r) => { r.score = Math.max(0, Math.round(100 - 10 * (max - r.ce))); });
  const best = rows.reduce((b, r) => (r.ce > b.ce ? r : b));
  return { rows, best, max };
}

// ---------- 기회비용 (통합사회 교과서 방식) ----------
// 편익 = 선택한 대안의 확실성 등가 수익률 × 투자금 (위험 부담을 반영한 수익 가치이며, 보장된 수익금이 아님)
// 명시적 비용 = 수수료 등 실제로 지출하는 비용 (대안에 fee(원)가 없으면 0원으로 가정)
// 암묵적 비용 = 선택하지 않은 대안 중 가장 큰 가치 (그 대안의 명시적 비용을 뺀 가치)
// 기회비용 = 명시적 비용 + 암묵적 비용,  순편익 = 편익 − 기회비용
// 합리성 점수에는 반영하지 않음 (선택의 질은 기존 대안 점수를 그대로 사용)
const feeOf = (a) => Math.max(0, Number(a.fee) || 0);
function costBenefit(rows, pickId, money) {
  const valueOf = (x) => (x.ce / 100) * money;
  const chosen = rows.find((x) => x.a.id === pickId);
  const benefit = valueOf(chosen);
  const explicit = feeOf(chosen.a);
  let forgone = null;
  rows.forEach((x) => {
    if (x.a.id === pickId) return;
    const value = valueOf(x) - feeOf(x.a);
    if (!forgone || value > forgone.value) forgone = { a: x.a, ce: x.ce, value };
  });
  // 포기한 대안의 가치가 모두 0보다 작으면 포기한 이익이 없으므로 암묵적 비용은 0원
  const implicit = forgone ? Math.max(0, forgone.value) : 0;
  const opportunity = explicit + implicit;
  return { benefit, explicit, implicit, forgone, opportunity, net: benefit - opportunity };
}

function findWords(text, words) { return words.filter((w) => text.includes(w)); }

function analyze(pickId, reason, conf, g) {
  const alt = ALTS.find((a) => a.id === pickId);
  const biases = BIASES.map((b) => {
    const hits = findWords(reason, b.words);
    let s = Math.min(0.7, hits.length * 0.35);
    const why = [];
    if (hits.length) why.push("표현: " + hits.map((h) => "‘" + h + "’").join(", "));
    const sig = alt.signals && alt.signals[b.key];
    if (sig) { s += sig.s; why.push(sig.why); }
    if (b.key === "over" && conf >= 80 && alt.vol >= 35) { s += 0.5; why.push("확신 " + conf + "%로 변동성 " + alt.vol + "%인 대안 선택"); }
    if (b.key === "confirm" && conf >= 90) { s += 0.2; why.push("매우 높은 확신"); }
    s = Math.min(1, s);
    const level = s >= 0.67 ? "high" : s >= 0.34 ? "mid" : "low";
    return { ...b, strength: s, level, hits, why };
  });

  const cats = REASON_CATS.filter((c) => findWords(reason, c.words).length);
  const reasonScore = Math.min(100, cats.length * 25);

  const cba = cbaTable(g);
  const row = cba.rows.find((r) => r.a.id === pickId);
  const gapPct = cba.max - row.ce; // 최적 대안과의 가치 차이(%p): 대안 점수와 같은 기준
  const cb = costBenefit(cba.rows, pickId, SC.money);
  const biasLoad = biases.reduce((s, b) => s + b.strength, 0);
  const biasControl = Math.max(0, Math.round(100 - biasLoad * 35));
  const total = Math.round(row.score * 0.5 + biasControl * 0.3 + reasonScore * 0.2);

  return { pickId, alt, reason, conf, biases, cats, reasonScore, cba, row, gapPct, gapWon: gapPct / 100 * SC.money, cb, biasControl, total };
}

// AI 판정이 있으면 편향 통제·근거의 질을 AI 기준으로 계산
const AI_STR = { low: 0, mid: 0.5, high: 0.9 };
function scores(r, useAi) {
  const ai = useAi && r.ai;
  const bc = ai ? Math.max(0, Math.round(100 - r.ai.biases.reduce((s, b) => s + AI_STR[b.level], 0) * 35)) : r.biasControl;
  const rs = ai ? r.ai.reasonQuality : r.reasonScore;
  return { choice: r.row.score, bc, rs, total: Math.round(r.row.score * 0.5 + bc * 0.3 + rs * 0.2), ai: !!ai };
}

// ---------- 화면 ----------
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function highlight(text) {
  const all = [...new Set(BIASES.flatMap((b) => b.words))].sort((a, b) => b.length - a.length);
  const re = new RegExp(all.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g");
  return escapeHtml(text).replace(re, (m) => "<mark>" + m + "</mark>");
}

function renderScenarioCard() {
  const src = SC.own ? "내 실제 투자" : SC.ai ? "AI가 만든 연습 시나리오" : "연습 시나리오";
  $("scenarioCard").innerHTML = `
    <span class="label">${src}</span>
    <h2>${escapeHtml(SC.title)}</h2>
    <p class="sit">${escapeHtml(SC.situation)}</p>
    <div class="facts">
      <div><span class="label">투자금</span><strong class="num">${won(SC.money)}</strong></div>
      <div><span class="label">기간</span><strong>${escapeHtml(SC.horizon)}</strong></div>
      <div><span class="label">무위험 수익률(예금)</span><strong class="num">${SC.rf}%</strong></div>
    </div>`;
  $("altsNote").textContent = SC.own ? "내가 적은 선택지예요. 수치는 분석 단계에서 함께 보여드려요." : "지금은 실제 투자자가 흔히 보는 정보만 보여드려요.";
  $("cbaTitle").textContent = SC.own ? "비용-편익 분석: 내 추정치 기준" : "비용-편익 분석: 숨겨져 있던 정보";
}

function renderAlts(container, name, withNumbers, g, preset) {
  const cba = withNumbers ? cbaTable(g) : null;
  container.innerHTML = ALTS.map((a) => {
    const r = cba && cba.rows.find((x) => x.a.id === a.id);
    const isBest = cba && cba.best.a.id === a.id;
    return `<label class="alt">
      <input type="radio" name="${name}" id="${name}-${a.id}" value="${a.id}" ${preset === a.id ? "checked" : ""}>
      <div class="alt-top"><span class="alt-id">${a.id}</span><h3>${escapeHtml(a.name)}</h3>${a.tag ? `<span class="alt-tag">${escapeHtml(a.tag)}</span>` : ""}</div>
      ${a.seen && a.seen.length ? `<ul>${a.seen.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>` : ""}
      ${r ? `<div class="metrics num">
        <span>기대수익 ${pct(a.er)}</span><span>변동성 ${a.vol}%</span><span>손실확률 ${r.loss.toFixed(0)}%</span><span>점수 ${r.score}</span>
        ${isBest ? '<span class="best-flag">내 성향 기준 최적</span>' : ""}</div>` : ""}
    </label>`;
  }).join("");
}

function picked(name) { const el = document.querySelector(`input[name="${name}"]:checked`); return el ? el.value : null; }

function setStep(n) {
  document.querySelectorAll("#steps li").forEach((li) => {
    const s = +li.dataset.s;
    li.className = s < n ? "done" : s === n ? "now" : "";
  });
}

function stripHtml(r) {
  const s = scores(r, true);
  const basis = s.ai ? "AI 판정 반영" : "규칙 기반";
  return `
    <div class="total"><span class="label">합리성 점수</span><span class="big">${s.total}</span><span class="muted" style="font-size:.78rem">100점 만점 · ${basis}</span></div>
    <div><span class="label">선택의 질 (50%)</span><span class="big">${s.choice}</span><span class="muted" style="font-size:.78rem">비용-편익 점수</span></div>
    <div><span class="label">편향 통제 (30%)</span><span class="big">${s.bc}</span><span class="muted" style="font-size:.78rem">${s.ai ? "규칙 기반은 " + r.biasControl : "편향 신호가 적을수록 높음"}</span></div>
    <div><span class="label">근거의 질 (20%)</span><span class="big">${s.rs}</span><span class="muted" style="font-size:.78rem">${s.ai ? "규칙 기반은 " + r.reasonScore : r.cats.length ? r.cats.map((c) => c.name).join(" · ") : "고려한 요소 없음"}</span></div>`;
}

const LV = { low: "낮음", mid: "의심", high: "높음" };

function renderAnalysis(r, g) {
  $("strip1").innerHTML = stripHtml(r);
  $("quote1").innerHTML = `<span class="label">내가 쓴 이유 · ${r.alt.id}. ${escapeHtml(r.alt.name)} · 확신 ${r.conf}%</span><br>${highlight(r.reason)}`;
  $("bias1").innerHTML = r.biases.map((b) => {
    const ai = r.ai && r.ai.biases.find((x) => x.key === b.key);
    const lvl = ai ? ai.level : b.level;
    const width = ai ? { low: 8, mid: 50, high: 90 }[ai.level] : Math.max(4, b.strength * 100);
    const pills = ai
      ? `<span class="pill-pair"><span class="pill dim lv-${b.level}">규칙 ${LV[b.level]}</span><span class="pill lv-${ai.level}">AI ${LV[ai.level]}</span></span>`
      : `<span class="pill lv-${b.level}">${LV[b.level]}</span>`;
    const why = [];
    if (b.why.length) why.push((ai ? "규칙: " : "") + escapeHtml(b.why.join(" / ")));
    if (ai && ai.evidence) why.push("<strong>AI:</strong> " + escapeHtml(ai.evidence));
    return `<div class="bias">
      <span class="bias-name">${b.name}</span>
      <div class="meter"><span class="fill-${lvl}" style="width:${width}%"></span></div>
      ${pills}
      ${why.length ? `<span class="bias-why">${why.join("<br>")}</span>` : ""}
    </div>`;
  }).join("");

  const sumParts = [];
  if (r.ai && r.ai.summary) sumParts.push(escapeHtml(r.ai.summary));
  if (r.ai && r.ai.estimateNote) sumParts.push("<strong>내 추정치 점검:</strong> " + escapeHtml(r.ai.estimateNote));
  $("aiSummary").hidden = !sumParts.length;
  $("aiSummary").innerHTML = sumParts.join("<br><br>");
  updateAiAvailability();

  const cba = r.cba;
  $("cbaTable").innerHTML = `<thead><tr><th>대안</th><th>기대수익</th><th>변동성(위험)</th><th>1년 뒤 손실확률</th><th>확실성 등가 수익률</th><th>위험 고려 수익 가치</th><th>점수</th></tr></thead>
    <tbody>${cba.rows.map((x) => `<tr class="${x.a.id === r.pickId ? "is-chosen" : ""} ${x.a.id === cba.best.a.id ? "is-best" : ""}">
      <td>${x.a.id}. ${escapeHtml(x.a.name)}</td><td class="num">${pct(x.a.er)}</td><td class="num">${x.a.vol}%</td>
      <td class="num">${x.loss.toFixed(0)}%</td><td class="num">${pct(x.ce, 2)}</td><td class="num">${wonS(x.ce / 100 * SC.money)}</td><td class="num">${x.score}</td></tr>`).join("")}</tbody>`;

  $("ocBox").innerHTML = ocHtml(r);

  const qs = [];
  if (r.ai && r.ai.questions.length) {
    r.ai.questions.forEach((x) => qs.push({ q: escapeHtml(x.q), info: escapeHtml(x.why), ai: true }));
  } else r.biases.filter((b) => b.level !== "low").forEach((b) => {
    if (b.key === "over") {
      qs.push({ q: `확신이 ${r.conf}%라고 하셨어요. 그런데 이 선택이 1년 뒤 손실일 확률은 약 ${lossProb(r.alt).toFixed(0)}%예요. 확신의 근거는 무엇인가요?`,
        info: `기대수익 ${r.alt.er}%, 변동성 ${r.alt.vol}%를 정규분포로 단순화해 계산했어요. 변동성이 큰 자산은 결과가 넓게 퍼져서 확신과 실제 확률 사이의 차이가 커지기 쉬워요.` });
    } else qs.push({ q: b.q, info: b.info });
  });
  const cb = r.cb, fg = cb.forgone;
  const fgName = fg ? `${fg.a.id}. ${escapeHtml(fg.a.name)}` : "포기한 대안";
  if (cb.net < -0.5) {
    qs.push({ q: `이 선택의 편익(위험을 고려한 수익 가치)은 ${wonS(cb.benefit)}인데, 포기한 대안 중 가치가 가장 큰 ${fgName}의 가치가 ${won(cb.implicit)}이라 기회비용이 ${won(cb.opportunity)}, 순편익은 ${wonS(cb.net)}이에요. 순편익이 0보다 작은데도 이 선택을 할 이유가 있나요?`,
      info: "기회비용은 명시적 비용(수수료 등 실제 지출)과 암묵적 비용(포기한 대안 중 가장 큰 가치)을 더한 값이에요. 순편익이 0보다 작으면 얻는 것보다 포기하는 것이 더 크다는 뜻이에요." });
  } else {
    qs.push({ q: `순편익이 ${wonS(cb.net)}으로 0보다 작지 않아요. 포기한 ${fgName}의 가치(${won(cb.implicit)})만큼 기회비용이 있지만, 이 선택의 가치가 그보다 커요. 같은 선택을 유지한다면 이유를 더 구체적으로 적어 볼까요?`,
      info: "가장 나은 대안을 골라도 기회비용은 0원이 아니에요. 포기한 차선 대안의 가치가 암묵적 비용이 돼요. 위험, 기간, 대안 비교를 이유에 담아 보세요." });
  }
  if (!r.ai && r.reasonScore < 50) {
    qs.push({ q: "이유에 위험, 투자 기간, 다른 대안과의 비교가 거의 없어요. 이 중 하나를 넣어 다시 써 본다면?",
      info: "근거의 질 점수는 위험 고려, 분산·비중, 기간·목표, 대안 비교, 수치·근거 다섯 가지 중 몇 가지를 언급했는지로 계산해요." });
  }
  $("questions").innerHTML = qs.map((x) => `<li>${x.ai ? '<span class="tag">AI 질문</span>' : ""}<span class="q">${x.q}</span><span class="info">${x.info}</span></li>`).join("");
}

// 기회비용과 순편익 계산 과정 표시
function ocHtml(r) {
  const cb = r.cb, fg = cb.forgone, a = r.alt;
  const money = won(SC.money);
  const plus = (n) => (Math.round(n) > 0 ? "+" : "") + wonS(n);
  const explicitHow = cb.explicit > 0 ? "수수료 등 실제로 지출하는 비용"
    : "수수료 등 실제로 지출하는 비용<br>별도 비용이 없어 0원으로 가정";
  const implicitHow = !fg ? "포기한 대안이 없어요"
    : `포기한 대안 중 가장 큰 가치: ${fg.a.id}. ${escapeHtml(fg.a.name)}<br>확실성 등가 수익률 ${pct(fg.ce, 2)} × 투자금 <span class="nw">${money}</span>${feeOf(fg.a) ? " − 수수료 " + won(feeOf(fg.a)) : ""}`
      + (fg.value < 0 ? "<br>이 가치가 0보다 작아 포기한 이익이 없으므로 0원" : "");
  const verdict = cb.net < -0.5
    ? `순편익이 0보다 작아요. 이 선택으로 얻는 가치보다 포기한 ${fg ? fg.a.id + ". " + escapeHtml(fg.a.name) : "대안"}의 가치가 더 커요.`
    : cb.net > 0.5
      ? "순편익이 0보다 커요. 포기한 대안 중 가장 큰 가치보다 이 선택의 가치가 더 커요."
      : "순편익이 0이에요. 이 선택과 포기한 대안의 가치가 같아요.";
  const best = r.cba.best.a;
  const gap = r.gapWon < 0.5
    ? `최적 대안을 골라서 <strong>최적 대안과의 가치 차이는 0원</strong>이에요. 그래도 포기한 차선 대안의 가치만큼 기회비용이 생겨요.`
    : `<strong>최적 대안과의 가치 차이: ${won(r.gapWon)}</strong> (최적 대안 ${best.id}. ${escapeHtml(best.name)} 대비). 대안 점수는 이 차이를 기준으로 매겨요.`;
  return `<div class="oc-steps">
      <div class="oc-row"><span class="oc-name">편익</span><span class="oc-how">선택한 ${a.id}. ${escapeHtml(a.name)}의 위험을 고려한 수익 가치<br>확실성 등가 수익률 ${pct(r.row.ce, 2)} × 투자금 <span class="nw">${money}</span></span><span class="oc-val">${wonS(cb.benefit)}</span></div>
      <div class="oc-row"><span class="oc-name">명시적 비용</span><span class="oc-how">${explicitHow}</span><span class="oc-val">${won(cb.explicit)}</span></div>
      <div class="oc-row"><span class="oc-name">암묵적 비용</span><span class="oc-how">${implicitHow}</span><span class="oc-val">${won(cb.implicit)}</span></div>
      <div class="oc-row oc-sum"><span class="oc-name">기회비용</span><span class="oc-how">명시적 비용 + 암묵적 비용<br>${won(cb.explicit)} + ${won(cb.implicit)}</span><span class="oc-val">${won(cb.opportunity)}</span></div>
      <div class="oc-row oc-net ${cb.net < -0.5 ? "neg" : "pos"}"><span class="oc-name">순편익</span><span class="oc-how">편익 − 기회비용<br>${wonS(cb.benefit)} − ${won(cb.opportunity)}</span><span class="oc-val">${plus(cb.net)}</span></div>
    </div>
    <p class="oc-verdict">${verdict}</p>
    <p class="oc-note">※ 편익은 실제로 보장되는 수익금이 아니에요. 기대수익에서 위험 부담만큼을 뺀 확실성 등가 수익률로 계산한 ‘위험을 고려한 수익 가치’예요. 실제 결과는 이보다 클 수도 있고, 손실이 날 수도 있어요.</p>
    <p class="oc-gap">${gap}</p>`;
}

function bar(label, before, after) {
  return `<div class="cmp-row"><span class="bias-name">${label}</span><div class="cmp-bars">
    <div class="cmp-bar"><span class="muted">전</span><div class="track"><span class="bar-before" style="width:${before}%"></span></div><span class="num">${before}</span></div>
    <div class="cmp-bar"><span>후</span><div class="track"><span class="bar-after" style="width:${after}%"></span></div><span class="num">${after}</span></div>
  </div></div>`;
}

function renderCompare(a, b) {
  const both = !!(a.ai && b.ai);
  const sa = scores(a, both), sb = scores(b, both);
  const d = sb.total - sa.total;
  const verdict = d >= 10 ? "판단이 눈에 띄게 합리적으로 바뀌었어요." : d > 0 ? "판단이 조금 더 합리적으로 바뀌었어요." : d === 0 ? "점수는 그대로예요." : "이번 재판단은 오히려 점수가 낮아졌어요.";
  const lvOf = (r, i) => (both ? r.ai.biases[i].level : r.biases[i].level);
  const shifts = a.biases.map((x, i) => `<span>${x.name}: ${LV[lvOf(a, i)]} → <strong>${LV[lvOf(b, i)]}</strong></span>`).join("");
  $("compare").innerHTML = `
    <div class="score-strip" style="grid-template-columns:repeat(3,minmax(0,1fr))">
      <div><span class="label">재검토 전</span><span class="big">${sa.total}</span></div>
      <div class="total"><span class="label">재검토 후</span><span class="big">${sb.total}</span></div>
      <div><span class="label">변화</span><span class="big ${d >= 0 ? "delta-up" : "delta-down"}">${d >= 0 ? "+" : "−"}${Math.abs(d)}</span></div>
    </div>
    <p class="verdict">${verdict}</p>
    <p class="basis">비교 기준: ${both ? "두 판단 모두 AI 판정 반영" : "두 판단 모두 규칙 기반"}</p>
    ${b.ai && b.ai.change ? `<div class="ai-summary"><span class="tag">AI 코멘트</span><br>${escapeHtml(b.ai.change)}</div>` : ""}
    ${bar("합리성 점수", sa.total, sb.total)}
    ${bar("선택의 질", sa.choice, sb.choice)}
    ${bar("편향 통제", sa.bc, sb.bc)}
    ${bar("근거의 질", sa.rs, sb.rs)}
    <div class="field"><span class="label">선택 변화</span>
      <p>${a.alt.id}. ${escapeHtml(a.alt.name)} → <strong>${b.alt.id}. ${escapeHtml(b.alt.name)}</strong></p>
      <p class="muted">기회비용: ${won(a.cb.opportunity)} → <span class="num">${won(b.cb.opportunity)}</span> · 순편익: ${wonS(a.cb.net)} → <span class="num">${wonS(b.cb.net)}</span></p>
      <p class="muted">최적 대안과의 가치 차이: ${won(a.gapWon)} → <span class="num">${won(b.gapWon)}</span> · 확신: ${a.conf}% → ${b.conf}%</p>
    </div>
    <div class="field"><span class="label">편향 신호 변화</span><div class="bias-shift">${shifts}</div></div>
    <div class="field"><span class="label">재판단 이유</span><div class="quote">${highlight(b.reason)}</div></div>`;
}

// ---------- AI 연결 (서버 함수 /api/ai 를 거쳐 Claude 호출) ----------
let aiState = "loading"; // loading | ready | off | offline
let aiNeedsCode = false;
const CODE_KEY = "dsim.accessCode";
const getCode = () => { try { return localStorage.getItem(CODE_KEY) || ""; } catch { return ""; } };
const setCode = (v) => { try { v ? localStorage.setItem(CODE_KEY, v) : localStorage.removeItem(CODE_KEY); } catch {} };

async function checkAi() {
  if (!navigator.onLine) { aiState = "offline"; updateAiAvailability(); return; }
  try {
    const r = await fetch("/api/ai", { cache: "no-store" });
    const s = await r.json();
    aiState = s.enabled ? "ready" : "off";
    aiNeedsCode = !!s.needsCode;
  } catch {
    aiState = navigator.onLine ? "off" : "offline";
  }
  updateAiAvailability();
}
window.addEventListener("online", checkAi);
window.addEventListener("offline", () => { aiState = "offline"; updateAiAvailability(); });

function updateAiAvailability() {
  const btn = $("aiBtn"), gen = $("genBtn");
  $("codeBox").hidden = !(aiState === "ready" && aiNeedsCode);
  if (aiState === "loading") { btn.disabled = gen.disabled = true; btn.textContent = gen.textContent = "AI 연결 중…"; return; }
  if (aiState !== "ready") {
    btn.disabled = gen.disabled = true; btn.textContent = "AI 분석 사용 불가"; gen.textContent = "AI 사용 불가";
    $("aiIntro").textContent = aiState === "offline"
      ? "인터넷에 연결되어 있지 않아 AI를 쓸 수 없어요. 규칙 기반 분석은 그대로 쓸 수 있어요."
      : "지금은 AI 기능이 꺼져 있어서 규칙 기반 결과만 보여드려요. 나머지 기능은 그대로 쓸 수 있어요.";
    return;
  }
  $("aiIntro").textContent = "아래 결과는 키워드와 수치만 본 규칙 기반 분석이에요. AI는 문장의 맥락을 읽고 편향을 다시 판정하고, 이 판단에 맞춘 재검토 질문을 만들어요.";
  if (!genBusy) { gen.disabled = false; gen.textContent = "AI로 만들기"; }
  if (!aiBusy) { btn.disabled = false; btn.textContent = first && first.ai ? "AI 분석 다시 받기" : "AI로 분석하기"; }
}

function aiErrCopy(code) {
  return ({
    access_code: "접속 코드가 맞지 않아요. 맨 아래 ‘AI 접속 코드’ 칸에 받은 코드를 넣어 주세요.",
    rate_limited: "요청이 너무 많아요. 몇 분 뒤 다시 눌러 주세요.",
    overloaded: "AI 서버가 바빠요. 잠시 뒤 다시 눌러 주세요.",
    invalid_json: "AI 답변 형식을 읽지 못했어요. 한 번 더 눌러 주세요.",
    disabled: "AI 기능이 꺼져 있어요. 규칙 기반 결과로 계속할 수 있어요.",
    server_key: "서버의 API 키 설정에 문제가 있어요. 앱 관리자에게 알려 주세요.",
    no_credit: "API 크레딧이 부족해요. 앱 관리자에게 알려 주세요.",
    network: "인터넷 연결을 확인한 뒤 다시 눌러 주세요.",
  })[code] || "AI 연결에 문제가 생겼어요. 다시 시도해 주세요.";
}

// 서버 함수 호출. 실패하면 {code}를 던짐
async function callAi(payload, signal) {
  let r;
  try {
    r = await fetch("/api/ai", {
      method: "POST",
      headers: { "content-type": "application/json", "x-access-code": getCode() },
      body: JSON.stringify(payload),
      signal,
    });
  } catch (e) {
    throw { code: e && e.name === "AbortError" ? "cancelled" : "network" };
  }
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw { code: data.error || "upstream_error" };
  return data.result;
}

// AI에게 보낼 편익·기회비용 (원 단위)
function costPayload(r) {
  const cb = r.cb;
  return { benefit: cb.benefit, explicit: cb.explicit, implicit: cb.implicit, forgoneId: cb.forgone ? cb.forgone.a.id : null,
    opportunity: cb.opportunity, net: cb.net, gap: r.gapWon };
}

function aiPayload(r, prev) {
  const t = cbaTable(g());
  return {
    type: "analyze",
    scenario: { title: SC.title, situation: SC.situation, money: SC.money, horizon: SC.horizon, rf: SC.rf, own: !!SC.own },
    profile: PROFILES[$("profile").value].label,
    alts: t.rows.map((x) => ({ name: x.a.name, tag: x.a.tag || "", seen: x.a.seen || [], er: x.a.er, vol: x.a.vol, loss: x.loss, ce: x.ce, score: x.score })),
    pick: { id: r.alt.id, conf: r.conf, reason: r.reason, cost: costPayload(r) },
    prev: prev ? { id: prev.alt.id, conf: prev.conf, reason: prev.reason, cost: costPayload(prev) } : null,
  };
}

function cleanAi(raw, rule) {
  if (!raw || typeof raw !== "object") throw { code: "invalid_json" };
  const list = Array.isArray(raw.biases) ? raw.biases : [];
  const okLv = (v) => (["low", "mid", "high"].includes(v) ? v : null);
  const biases = BIASES.map((b) => {
    const f = list.find((x) => x && x.key === b.key) || {};
    const ruleLv = rule.biases.find((x) => x.key === b.key).level;
    return { key: b.key, name: b.name, level: okLv(f.level) || ruleLv, evidence: String(f.evidence || "") };
  });
  const rq = Math.round(Number(raw.reasonQuality));
  return {
    biases,
    reasonQuality: Number.isFinite(rq) ? Math.max(0, Math.min(100, rq)) : rule.reasonScore,
    summary: String(raw.summary || ""),
    questions: (Array.isArray(raw.questions) ? raw.questions : []).filter((q) => q && q.q).slice(0, 4).map((q) => ({ q: String(q.q), why: String(q.why || "") })),
    change: raw.change ? String(raw.change) : "",
    estimateNote: raw.estimateNote ? String(raw.estimateNote) : "",
  };
}

let aiBusy = false, genBusy = false;

async function runAi(r, prev, statusEl, stopEl) {
  const ctl = new AbortController();
  aiBusy = true;
  stopEl.hidden = false;
  stopEl.onclick = () => ctl.abort();
  statusEl.textContent = "AI가 판단 과정을 읽고 있어요. 보통 10~40초 걸려요.";
  try {
    const raw = await callAi(aiPayload(r, prev), ctl.signal);
    r.ai = cleanAi(raw, r);
    statusEl.textContent = "";
    return true;
  } catch (e) {
    const code = e && e.code;
    if (code === "disabled") aiState = "off";
    if (code === "access_code") { aiNeedsCode = true; $("codeBox").hidden = false; }
    statusEl.textContent = code === "cancelled" ? "AI 분석을 멈췄어요. 규칙 기반 결과로 계속할 수 있어요." : aiErrCopy(code);
    return false;
  } finally {
    stopEl.hidden = true;
    aiBusy = false;
  }
}

// ---------- AI 시나리오 생성 ----------
function cleanScenario(raw) {
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.alts)) throw { code: "invalid_json" };
  const num = (v, lo, hi, d) => { const n = Number(v); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d; };
  const alts = raw.alts.filter((a) => a && a.name).slice(0, 4).map((a) => {
    const signals = {};
    if (a.signals && typeof a.signals === "object") {
      for (const [k, v] of Object.entries(a.signals)) {
        if (BIAS_KEYS.includes(k)) signals[k] = { s: num(v, 0, 0.5, 0.3), why: "이 대안의 성격상 " + BIASES.find((b) => b.key === k).name + " 가능성이 있는 선택" };
      }
    }
    return {
      name: String(a.name).slice(0, 40), tag: String(a.tag || "").slice(0, 20),
      seen: (Array.isArray(a.seen) ? a.seen : []).slice(0, 3).map((s) => String(s).slice(0, 80)),
      er: Math.round(num(a.er, -20, 40, 5) * 10) / 10, vol: Math.round(num(a.vol, 0, 120, 20)), signals,
    };
  });
  if (alts.length < 2) throw { code: "invalid_json" };
  const safe = alts.find((a) => a.vol === 0);
  return {
    title: String(raw.title || "AI 시나리오").slice(0, 30),
    situation: String(raw.situation || "").slice(0, 300),
    money: Math.round(num(raw.money, 1000000, 100000000, 10000000)),
    horizon: String(raw.horizon || "1년").slice(0, 12),
    rf: safe ? safe.er : 3.2,
    alts, ai: true,
  };
}

// ---------- 흐름 ----------
let first = null;
const g = () => PROFILES[$("profile").value].g;

function resetStages() {
  first = null;
  ["stage2", "stage3", "stage4"].forEach((id) => ($(id).hidden = true));
  $("aiStatus").textContent = "";
  $("err1").hidden = true;
  setStep(1);
}

function startScenario(sc, { scroll = false } = {}) {
  setScenario(sc);
  resetStages();
  renderScenarioCard();
  const ex = sc.example;
  renderAlts($("alts1"), "pick1", false, g(), ex ? ex.pick : null);
  $("reason1").value = ex ? ex.reason : "";
  const c = ex ? ex.conf : 70;
  $("conf1").value = c; $("conf1v").textContent = c + "%";
  $("exampleChip").hidden = !ex;
  $("stage1").hidden = false;
  renderScenarioChips();
  if (scroll) $("stage1").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderScenarioChips() {
  const all = [...PRESETS, ...aiScenarios];
  $("scenarioChips").innerHTML = all.map((s, i) =>
    `<button type="button" class="chip" data-i="${i}" aria-pressed="${!SC.own && SC === s}">${escapeHtml(s.title)}${s.ai ? '<span class="ai-mark">AI</span>' : ""}</button>`).join("");
}
$("scenarioChips").addEventListener("click", (e) => {
  const b = e.target.closest(".chip"); if (!b) return;
  const all = [...PRESETS, ...aiScenarios];
  startScenario(all[+b.dataset.i]);
});

$("genBtn").addEventListener("click", async () => {
  if (aiState !== "ready" || genBusy) return;
  genBusy = true;
  const ctl = new AbortController();
  $("genBtn").disabled = true; $("genBtn").textContent = "만드는 중…";
  $("genStop").hidden = false; $("genStop").onclick = () => ctl.abort();
  $("genStatus").textContent = "AI가 새 상황을 설계하고 있어요. 보통 10~40초 걸려요.";
  try {
    const raw = await callAi({ type: "scenario", theme: $("genTheme").value.trim() }, ctl.signal);
    const sc = cleanScenario(raw);
    aiScenarios.push(sc);
    $("genStatus").textContent = "";
    startScenario(sc, { scroll: true });
  } catch (e) {
    const code = e && e.code;
    if (code === "disabled") aiState = "off";
    if (code === "access_code") { aiNeedsCode = true; $("codeBox").hidden = false; }
    $("genStatus").textContent = code === "cancelled" ? "시나리오 만들기를 멈췄어요." : aiErrCopy(code);
  } finally {
    genBusy = false;
    $("genStop").hidden = true;
    updateAiAvailability();
  }
});

// 모드 전환
function setMode(own) {
  $("modePractice").setAttribute("aria-selected", String(!own));
  $("modeOwn").setAttribute("aria-selected", String(own));
  $("practicePane").hidden = own;
  $("ownPane").hidden = !own;
  if (own) {
    resetStages();
    $("stage1").hidden = !(SC && SC.own);
  } else if (!SC || SC.own) {
    startScenario(PRESETS[0]);
  } else {
    $("stage1").hidden = false;
  }
}
$("modePractice").addEventListener("click", () => setMode(false));
$("modeOwn").addEventListener("click", () => setMode(true));

// 내 투자 입력 폼
function renderOwnForm(data) {
  $("ownSit").value = data ? data.sit : "";
  $("ownMoney").value = data ? data.money : "";
  $("ownHorizon").value = data ? data.horizon : "1년";
  const rows = [0, 1, 2, 3].map((i) => {
    const a = data && data.alts[i] || { name: "", info: "", er: "", vol: 18 };
    return `<div class="own-alt">
      <span class="alt-id">${ID[i]}</span>
      <div class="field f-name"><label for="oName${i}">선택지</label><input type="text" id="oName${i}" value="${escapeHtml(a.name)}" placeholder="${i < 2 ? "예: 계속 보유" : "(선택)"}"></div>
      <div class="field f-info"><label for="oInfo${i}">내가 아는 정보</label><input type="text" id="oInfo${i}" value="${escapeHtml(a.info)}" placeholder="예: 최근 실적 개선"></div>
      <div class="field"><label for="oEr${i}">기대수익 %/년</label><input type="number" id="oEr${i}" step="0.5" value="${a.er}" inputmode="decimal"></div>
      <div class="field"><label for="oVol${i}">위험</label><select id="oVol${i}">${RISK_LEVELS.map((r) => `<option value="${r.v}" ${r.v === a.vol ? "selected" : ""}>${r.label}</option>`).join("")}</select></div>
    </div>`;
  });
  $("ownAlts").innerHTML = rows.join("");
}
renderOwnForm(OWN_EXAMPLE);
$("ownClear").addEventListener("click", () => { renderOwnForm(null); $("ownExampleChip").hidden = true; $("ownSit").focus(); });

$("ownStart").addEventListener("click", () => {
  const sit = $("ownSit").value.trim();
  const money = Number($("ownMoney").value);
  const alts = [];
  let bad = "";
  for (let i = 0; i < 4; i++) {
    const name = $("oName" + i).value.trim();
    if (!name) continue;
    const erRaw = $("oEr" + i).value.trim();
    const er = Number(erRaw);
    if (erRaw === "" || !Number.isFinite(er)) { bad = `‘${name}’의 기대수익을 숫자로 적어 주세요. 모르겠으면 대략적인 값도 괜찮아요.`; break; }
    const info = $("oInfo" + i).value.trim();
    alts.push({ name, tag: "", seen: info ? [info] : [], er: Math.max(-50, Math.min(100, er)), vol: Number($("oVol" + i).value) });
  }
  if (!bad && sit.length < 5) bad = "어떤 상황인지 한 문장 이상 적어 주세요.";
  if (!bad && !(money > 0)) bad = "투자금을 만 원 단위 숫자로 적어 주세요.";
  if (!bad && alts.length < 2) bad = "비교할 선택지를 2개 이상 적어 주세요.";
  if (bad) { $("ownErr").textContent = bad; $("ownErr").hidden = false; return; }
  $("ownErr").hidden = true;
  const safe = alts.find((a) => a.vol === 0);
  startScenario({ title: "내 투자 고민", situation: sit, money: money * 10000, horizon: $("ownHorizon").value, rf: safe ? safe.er : 3.2, alts, own: true }, { scroll: true });
});

// 첫 판단 → 분석
$("clearExample").addEventListener("click", () => {
  $("reason1").value = ""; $("exampleChip").hidden = true;
  document.querySelectorAll('input[name="pick1"]').forEach((i) => (i.checked = false));
  $("reason1").focus();
});
$("conf1").addEventListener("input", (e) => ($("conf1v").textContent = e.target.value + "%"));
$("conf2").addEventListener("input", (e) => ($("conf2v").textContent = e.target.value + "%"));

$("analyzeBtn").addEventListener("click", () => {
  const p = picked("pick1"), reason = $("reason1").value.trim();
  if (!p || reason.length < 5) {
    $("err1").textContent = !p ? "대안을 하나 골라 주세요." : "이유를 한 문장 이상 적어 주세요.";
    $("err1").hidden = false; return;
  }
  $("err1").hidden = true;
  first = analyze(p, reason, +$("conf1").value, g());
  $("aiStatus").textContent = "";
  renderAnalysis(first, g());
  $("stage2").hidden = false; $("stage3").hidden = true; $("stage4").hidden = true;
  setStep(2);
  $("stage2").scrollIntoView({ behavior: "smooth", block: "start" });
});

$("aiBtn").addEventListener("click", async () => {
  if (aiState !== "ready" || !first || aiBusy) return;
  $("aiBtn").disabled = true;
  const target = first;
  const ok = await runAi(target, null, $("aiStatus"), $("aiStop"));
  if (ok && target === first) renderAnalysis(first, g());
  updateAiAvailability();
});

$("toStage3").addEventListener("click", () => {
  renderAlts($("alts2"), "pick2", true, g(), null);
  $("reason2").value = "";
  $("stage3").hidden = false; $("stage4").hidden = true;
  setStep(3);
  $("stage3").scrollIntoView({ behavior: "smooth", block: "start" });
});

$("compareBtn").addEventListener("click", async () => {
  const p = picked("pick2"), reason = $("reason2").value.trim();
  if (!p || reason.length < 5) {
    $("err2").textContent = !p ? "다시 고를 대안을 선택해 주세요." : "다시 고른 이유를 한 문장 이상 적어 주세요.";
    $("err2").hidden = false; return;
  }
  $("err2").hidden = true;
  const second = analyze(p, reason, +$("conf2").value, g());
  $("stage4").hidden = false; setStep(4);
  $("aiStatus2").textContent = "";
  $("compare").innerHTML = "";
  $("stage4").scrollIntoView({ behavior: "smooth", block: "start" });
  // 첫 판단을 AI로 분석했다면, 재판단도 AI로 분석해 같은 기준으로 비교
  if (first.ai && aiState === "ready" && !aiBusy) {
    $("compareBtn").disabled = true;
    await runAi(second, first, $("aiStatus2"), $("aiStop2"));
    $("compareBtn").disabled = false;
  }
  renderCompare(first, second);
});

$("profile").addEventListener("change", () => {
  if (!$("stage2").hidden && first) {
    const hadAi = !!first.ai;
    first = analyze(first.pickId, first.reason, first.conf, g());
    $("aiStatus").textContent = hadAi ? "위험 성향이 바뀌어서 AI 분석을 다시 받아야 해요." : "";
    renderAnalysis(first, g());
  }
  if (!$("stage3").hidden) renderAlts($("alts2"), "pick2", true, g(), picked("pick2"));
});

$("restart").addEventListener("click", () => {
  startScenario(SC);
  window.scrollTo({ top: 0, behavior: "smooth" });
});
$("otherScenario").addEventListener("click", () => {
  resetStages();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

startScenario(PRESETS[0]);

// ---------- AI 접속 코드 ----------
$("accessCode").value = getCode();
$("codeSave").addEventListener("click", () => {
  setCode($("accessCode").value.trim());
  $("codeMsg").textContent = getCode() ? "저장했어요. 이제 AI 버튼을 다시 눌러 보세요." : "코드를 지웠어요.";
});

// ---------- 앱 설치 (PWA) ----------
let installEvt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installEvt = e;
  $("installBtn").hidden = false;
});
$("installBtn").addEventListener("click", async () => {
  if (!installEvt) return;
  installEvt.prompt();
  await installEvt.userChoice.catch(() => null);
  installEvt = null;
  $("installBtn").hidden = true;
});
window.addEventListener("appinstalled", () => { $("installBtn").hidden = true; });
const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
$("iosHint").hidden = !(isIos && !standalone);

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

checkAi();
