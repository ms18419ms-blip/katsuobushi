/* =========================================================
   共通の部品：かつお節の塊・削り節・袋・削り器
   形は全場面でこれだけを使う（形がばらばらだとAIっぽく見える）
   ※ あとでイラストレーターの絵に差し替えるときも、ここを入れ替える
   ========================================================= */

const NS = "http://www.w3.org/2000/svg";

/* ---- 形 ---- */
const SHAPE = {
  body: "M18,112 C30,82 90,52 200,42 C320,32 470,44 560,74 C590,84 604,96 600,108 C596,122 570,134 520,142 C420,156 260,162 140,156 C70,152 26,138 18,124Z",
  highlight: "M40,104 C60,80 120,60 210,54 C330,46 470,56 555,82 C470,72 330,70 220,76 C130,82 70,94 40,104Z",
  underside: "M24,124 C70,146 240,160 420,152 C500,148 560,138 596,114 C590,124 570,134 520,142 C420,156 260,162 140,156 C70,152 30,140 24,124Z",
  grain: ["M60,118 C180,102 380,96 570,102", "M80,136 C220,130 400,128 545,126", "M120,86 C260,70 420,70 530,82"],
  flakes: [
    ["M0,18 C18,10 44,6 72,14 C70,22 71,28 68,34 C46,32 22,36 2,36 C4,30 1,24 0,18Z", "M0,18 C18,10 44,6 72,14 L71,18 C44,11 18,15 1,22Z"],
    ["M2,12 C26,8 50,10 70,18 C68,26 66,32 64,38 C42,32 22,30 4,32 C6,26 3,18 2,12Z", "M2,12 C26,8 50,10 70,18 L69,22 C50,15 26,13 3,17Z"],
    ["M4,22 C20,12 40,10 68,12 C70,20 70,28 66,34 C46,36 26,40 6,40 C6,34 2,28 4,22Z", "M4,22 C20,12 40,10 68,12 L68,16 C40,14 20,17 4,26Z"],
  ],
  drop: "M0,-9 C4,-3 6,2 0,7 C-6,2 -4,-3 0,-9Z",
};
const FLAKE_COLORS = ["#D99F78", "#C98A63", "#E3B28C"];

/* ---- 部品の色（墨色の背景に合わせた落ち着いた色） ---- */
const COLORS = {
  bag: "#C9BA9C",        // 袋：クラフト紙のような色
  bagWindow: "#B5A586",  // 袋の窓
  bagLine: "#6E604E",
  bagTop: "#6B4A34",     // 袋の口（閉じる帯）
  woodTop: "#7A6248",    // 削り器：刃のある台
  woodBox: "#5E4A38",    // 削り器：箱
  woodLine: "#2A211A",
  aroma: "#E0A070",      // 香りの粒
  drop: "#8FA7B3",       // 水のしずく
};

/* ---- 工程ごとの色（本体, ハイライト） ---- */
const STAGES = [
  { name: "生",             body: "#C8473C", hl: "#D8675C" },
  { name: "煮る",           body: "#B5735A", hl: "#C88A70" },
  { name: "燻す",           body: "#3D2416", hl: "#6B4026" },
  { name: "カビ付け　一番", body: "#55463A", hl: "#6B5B4C" },
  { name: "カビ付け　二番", body: "#665A4C", hl: "#776A5B" },
  { name: "カビ付け　三番", body: "#73695B", hl: "#837A6B" },
  { name: "カビ付け　四番", body: "#7E776A", hl: "#8E8779" },
];

/* ---- 毎回同じ並びになる乱数 ---- */
function makeRandom(seed) {
  return () => ((seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 4294967296);
}
const rand = makeRandom(2026);

/* ---- カビの粒の位置（72個、4回分に分ける） ---- */
const MOLD = [];
while (MOLD.length < 72) {
  const x = 45 + rand() * 530, t = (x - 18) / 586;
  const top = 100 - 50 * Math.pow(Math.sin(Math.PI * t), .6);
  const bot = 100 + 48 * Math.pow(Math.sin(Math.PI * t), .6);
  MOLD.push([x, top + 8 + rand() * (bot - top - 14), 2.5 + rand() * 4, rand() < .5 ? "#ECEBE3" : "#D8D6C9"]);
}

/* ---- SVG を作る小さな道具 ---- */
function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function svgText(parent, x, y, str, cls, anchor = "middle") {
  const t = el("text", { x, y, "text-anchor": anchor, class: cls }, parent);
  t.textContent = str;
  return t;
}

/* ---- かつお節の塊：中心(cx,cy)、大きさ scale ----
   戻り値 { outer, body, hl, molds[4] }。outer を GSAP で動かす */
function makeBlock(parent, cx, cy, scale, stage = 0, withMold = false) {
  const outer = el("g", {}, parent);
  const g = el("g", { transform: `translate(${cx},${cy}) scale(${scale}) translate(-310,-100)` }, outer);
  // ふちに細い光の線（暗い背景でも塊が沈まないように）
  const body = el("path", { d: SHAPE.body, fill: STAGES[stage].body, stroke: "#8C7A66", "stroke-width": 1.2 / scale, "stroke-opacity": .55 }, g);
  el("path", { d: SHAPE.underside, fill: "#000", opacity: .18 }, g);
  const hl = el("path", { d: SHAPE.highlight, fill: STAGES[stage].hl }, g);
  const gr = el("g", { fill: "none", stroke: "#000", "stroke-opacity": .18, "stroke-width": 2 / scale, "stroke-linecap": "round" }, g);
  SHAPE.grain.forEach(d => el("path", { d }, gr));
  const molds = [];
  if (withMold) {
    for (let i = 0; i < 4; i++) {
      const mg = el("g", { opacity: 0 }, g);
      MOLD.slice(i * 18, i * 18 + 18).forEach(([x, y, r, c]) => el("circle", { cx: x, cy: y, r, fill: c }, mg));
      molds.push(mg);
    }
  }
  return { outer, body, hl, molds };
}

/* ---- 削り節：1枚 ---- */
function makeFlake(parent, x, y, rot, scale, i) {
  const g = el("g", { transform: `translate(${x},${y}) rotate(${rot}) scale(${scale}) translate(-36,-22)` }, parent);
  const [body, hi] = SHAPE.flakes[i % 3];
  el("path", { d: body, fill: FLAKE_COLORS[(i >> 1) % 3] }, g);
  el("path", { d: hi, fill: "#F3D6BC" }, g);
  return g;
}

/* ---- パックの袋：中心(cx,cy)、幅w・高さh ---- */
function makeBag(parent, cx, cy, w, h, label = true) {
  const g = el("g", {}, parent);
  el("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, fill: COLORS.bag, stroke: COLORS.bagLine, "stroke-width": 1.5 }, g);
  el("rect", { x: cx - w * .32, y: cy - h * .27, width: w * .64, height: h * .53, fill: COLORS.bagWindow, stroke: COLORS.bagLine, "stroke-width": 1 }, g);
  if (label) svgText(g, cx, cy + h * .41, "かつおぶし", "svg-small");
  return g;
}
