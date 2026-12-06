// 내 컴퓨터에서 앱을 시험하는 서버:  npm run dev  →  http://localhost:3000
// .env 에 ANTHROPIC_API_KEY 가 있으면 실제 Claude를, 없으면 가짜(모의) AI 답변을 씁니다.
import http from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";

// .env 읽기 (있을 때만)
if (existsSync(".env")) {
  for (const line of readFileSync(".env", "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && m[2] && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

const MOCK = !process.env.ANTHROPIC_API_KEY;
if (MOCK) {
  process.env.ANTHROPIC_API_KEY = "mock";
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts) => {
    if (!String(url).startsWith("https://api.anthropic.com/")) return realFetch(url, opts);
    const prompt = JSON.parse(opts.body).messages[0].content;
    await new Promise((r) => setTimeout(r, 600));
    const json = prompt.startsWith("학습용 가상 투자 시나리오")
      ? { title: "모의 시나리오", situation: "모의 AI가 만든 상황이에요. 투자금은 700만 원이에요.", money: 7000000, horizon: "1년",
          alts: [ { name: "가상 테마주", tag: "화제", seen: ["한 달 +40%", "뉴스 도배", "적자 기업"], er: 5, vol: 60, signals: { herd: 0.4 } },
                  { name: "지수 ETF", tag: "분산", seen: ["한 달 +2%", "분산 투자", "보수 낮음"], er: 7, vol: 16, signals: {} },
                  { name: "채권 ETF", tag: "채권", seen: ["연 3.8%", "변동 작음", "매도 쉬움"], er: 3.8, vol: 4, signals: {} },
                  { name: "정기예금", tag: "원금 보장", seen: ["연 3.2%", "변동 없음", "중도 해지 시 손해"], er: 3.2, vol: 0, signals: {} } ] }
      : { biases: [ { key: "loss", level: "low", evidence: "모의 판정: 손실 회피 신호는 약해요." },
                    { key: "herd", level: "high", evidence: "모의 판정: 다른 사람의 움직임이 주된 근거예요." },
                    { key: "confirm", level: "mid", evidence: "모의 판정: 반대 근거를 찾지 않았어요." },
                    { key: "over", level: "mid", evidence: "모의 판정: 확신이 위험에 비해 높아요." },
                    { key: "anchor", level: "low", evidence: "모의 판정: 기준 가격 언급은 없어요." } ],
          reasonQuality: 30, summary: "모의 AI 총평이에요. 실제 키를 넣으면 진짜 분석이 나와요.",
          questions: [ { q: "모의 질문 1: 이 선택이 틀렸다면 이유는 무엇일까요?", why: "반대 근거를 찾는 연습이에요." },
                       { q: "모의 질문 2: 1년 뒤 손실이라면 어떻게 하시겠어요?", why: "최악의 경우를 미리 생각해요." },
                       { q: "모의 질문 3: 다른 대안과 비교해 보셨나요?", why: "기회비용을 따져 봐요." } ],
          ...(prompt.includes("[이전 판단]") ? { change: "모의 코멘트: 근거에 위험과 대안 비교가 들어가 나아졌어요." } : {}),
          ...(prompt.includes("estimateNote") ? { estimateNote: "모의 점검: 회복 기대수익이 조금 낙관적일 수 있어요." } : {}) };
    return new Response(JSON.stringify({ content: [{ type: "text", text: "```json\n" + JSON.stringify(json) + "\n```" }] }),
      { status: 200, headers: { "content-type": "application/json" } });
  };
}

const { default: aiHandler } = await import("./api/ai.js");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".webmanifest": "application/manifest+json", ".png": "image/png", ".json": "application/json" };
const PORT = Number(process.env.PORT) || 3000;

http.createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (path === "/api/ai") return aiHandler(req, res);
  const file = normalize(join("public", path === "/" ? "index.html" : path));
  if (!file.startsWith("public")) { res.statusCode = 403; return res.end(); }
  try {
    const data = await readFile(file);
    res.setHeader("Content-Type", TYPES[extname(file)] || "application/octet-stream");
    if (file.endsWith("sw.js")) res.setHeader("Cache-Control", "no-cache");
    res.end(data);
  } catch {
    res.statusCode = 404;
    res.end("Not found");
  }
}).listen(PORT, () => {
  console.log(`시뮬레이터: http://localhost:${PORT}  (${MOCK ? "모의 AI" : "실제 Claude AI"} 사용 중)`);
});
