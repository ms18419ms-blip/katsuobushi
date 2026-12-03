/* =========================================================
   共通の部品：かつお節の塊・削り節・袋・削り器
   形は全場面でこれだけを使う（形がばらばらだとAIっぽく見える）
   ※ あとでイラストレーターの絵に差し替えるときも、ここを入れ替える

   質感の考え方（2026/12/3 決定：ツヤなし・ガサッとした和の手触り）
   - 色はプロトタイプ（seafood-proto/svg）と同じ、平らな塗り。光るグラデーションや縁の光は使わない
   - 塊・袋・削り器：乾いた繊維のすじ・ざらつき・縁のゆらぎをフィルター（f-matte）でかける
   - 削り節：数が多く動き続けるので、フィルターは使わず、繊維の模様（tex-fiber）を重ねて軽くする
   テーマで変わる色は css/style.css の --art-* にある
   ========================================================= */

const NS = "http://www.w3.org/2000/svg";

/* ---- 形 ---- */
const SHAPE = {
  body: "M18,112 C30,82 90,52 200,42 C320,32 470,44 560,74 C590,84 604,96 600,108 C596,122 570,134 520,142 C420,156 260,162 140,156 C70,152 26,138 18,124Z",
  highlight: "M40,104 C60,80 120,60 210,54 C330,46 470,56 555,82 C470,72 330,70 220,76 C130,82 70,94 40,104Z",
  underside: "M24,124 C70,146 240,160 420,152 C500,148 560,138 596,114 C590,124 570,134 520,142 C420,156 260,162 140,156 C70,152 30,140 24,124Z",
  grain: ["M60,118 C180,102 380,96 570,102", "M80,136 C220,130 400,128 545,126", "M120,86 C260,70 420,70 530,82", "M150,98 C300,88 420,90 500,96"],
  // 削り節：[本体, めくれた縁, 繊維の線]
  flakes: [
    ["M0,18 C18,10 44,6 72,14 C70,22 71,28 68,34 C46,32 22,36 2,36 C4,30 1,24 0,18Z", "M0,18 C18,10 44,6 72,14 L71,19 C44,12 18,16 1,23Z", "M10,28 C28,24 46,22 62,24"],
    ["M2,12 C26,8 50,10 70,18 C68,26 66,32 64,38 C42,32 22,30 4,32 C6,26 3,18 2,12Z", "M2,12 C26,8 50,10 70,18 L69,23 C50,16 26,14 3,18Z", "M10,24 C28,22 46,24 60,28"],
    ["M4,22 C20,12 40,10 68,12 C70,20 70,28 66,34 C46,36 26,40 6,40 C6,34 2,28 4,22Z", "M4,22 C20,12 40,10 68,12 L68,17 C40,15 20,18 4,27Z", "M12,30 C30,26 48,24 62,24"],
  ],
  drop: "M0,-9 C4,-3 6,2 0,7 C-6,2 -4,-3 0,-9Z",
};
// 削り節の表（桃色）と裏（白っぽい面）。プロトタイプの色
const FLAKE_COLORS = ["#D99F78", "#C98A63", "#E3B28C"];
const FLAKE_BACK = ["#F2D3B5", "#EBC6A3", "#F6DEC6"];

/* ---- 部品の色（テーマで変わらないもの） ---- */
const COLORS = {
  bag: "#CDB892",        // 袋（実際の色は css の --art-bag）
  bagWindow: "#E9DFCB",
  bagLine: "#7A6550",
  bagTop: "#8A6A4A",     // 袋の口（閉じる帯）
  woodTop: "#B48A58",    // 削り器：刃のある台
  woodBox: "#9C7446",    // 削り器：箱
  woodGrain: "#7A5530",
  woodLine: "#4A3018",
  aroma: "#E0A070",      // 香り（実際の色は css の --art-aroma）
  drop: "#8FA7B3",       // しずく（実際の色は css の --art-drop）
};

/* ---- 工程ごとの色（本体, 上の面） ---- */
const STAGES = [
  { name: "生",             body: "#C8473C", hl: "#D8675C" },
  { name: "煮る",           body: "#B5735A", hl: "#C88A70" },
  { name: "燻す",           body: "#3D2416", hl: "#6B4026" },
  { name: "カビ付け　一番", body: "#55463A", hl: "#6B5B4C" },
  { name: "カビ付け　二番", body: "#665A4C", hl: "#776A5B" },
  { name: "カビ付け　三番", body: "#73695B", hl: "#837A6B" },
  { name: "カビ付け　四番", body: "#7E776A", hl: "#958E80" },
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
  MOLD.push([x, top + 8 + rand() * (bot - top - 14), 2 + rand() * 4, rand() < .5 ? "#ECE8DC" : "#D9D4C6", .6 + rand() * .35]);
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

/* ---- 削り節に重ねる繊維の模様（最初に1回だけ描いて、画像として使い回す） ---- */
function makeFiberTexture() {
  const S = 160, c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d"), r = makeRandom(77);
  // 繊維のすじ：横向きの細い線（削り節の長い向きにそろう）
  for (let i = 0; i < 170; i++) {
    const x = r() * S, y = r() * S, len = 8 + r() * 46, a = (r() - .5) * .12;
    g.strokeStyle = r() < .6 ? `rgba(120,60,30,${.08 + r() * .16})` : `rgba(255,244,228,${.12 + r() * .2})`;
    g.lineWidth = .6 + r() * 1.1;
    g.beginPath();
    for (const dx of [-S, 0, S]) { g.moveTo(x + dx, y); g.lineTo(x + dx + Math.cos(a) * len, y + Math.sin(a) * len); }
    g.stroke();
  }
  // ざらつきの点
  for (let i = 0; i < 700; i++) {
    g.fillStyle = `rgba(90,45,20,${.05 + r() * .12})`;
    g.fillRect(r() * S, r() * S, .8 + r(), .8 + r());
  }
  return c.toDataURL("image/png");
}

/* ---- 共通の質感・グラデーション（ページに1回だけ作る） ---- */
(function makeSharedDefs() {
  const holder = el("svg", { width: 0, height: 0, "aria-hidden": "true", style: "position:absolute;width:0;height:0;overflow:hidden" });
  document.body.prepend(holder);
  const defs = el("defs", {}, holder);
  // 塊・袋・削り器の質感：乾いた繊維のすじ（暗い・明るい）＋ ざらつき ＋ 縁のゆらぎ
  defs.insertAdjacentHTML("beforeend", `
    <filter id="f-matte" x="-6%" y="-30%" width="112%" height="160%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.010 0.30" numOctaves="2" seed="5" result="f1"/>
      <feColorMatrix in="f1" type="matrix" values="0 0 0 0 0.08  0 0 0 0 0.05  0 0 0 0 0.02  -1.2 0 0 0 0.44" result="dk"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.26" numOctaves="2" seed="19" result="f2"/>
      <feColorMatrix in="f2" type="matrix" values="0 0 0 0 1  0 0 0 0 0.93  0 0 0 0 0.82  -1.2 0 0 0 0.40" result="lt"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="3" result="f3"/>
      <feColorMatrix in="f3" type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 0 0.05  -2 0 0 0 0.68" result="sp"/>
      <feMerge result="tex"><feMergeNode in="dk"/><feMergeNode in="lt"/><feMergeNode in="sp"/></feMerge>
      <feComposite in="tex" in2="SourceAlpha" operator="in" result="texIn"/>
      <feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="texIn"/></feMerge>
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="8" result="e"/>
      <feDisplacementMap in="m" in2="e" scale="5" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`);
  // 削り節の繊維の模様
  const pat = el("pattern", { id: "tex-fiber", patternUnits: "userSpaceOnUse", width: 160, height: 160 }, defs);
  el("image", { href: makeFiberTexture(), width: 160, height: 160 }, pat);
  // 香り：輪郭のない、やわらかい粒（香りは形のないものなので、ここだけはぼかす）
  const ar = el("radialGradient", { id: "g-aroma" }, defs);
  [[0, .9], [.55, .45], [1, 0]].forEach(([o, op]) => el("stop", { offset: o, "stop-color": COLORS.aroma, "stop-opacity": op, class: "st-aroma" }, ar));
})();

/* ---- 接地影：平らな楕円（ぼかさない） ---- */
function groundShadow(parent, cx, cy, rx, ry) {
  return el("ellipse", { cx, cy, rx, ry, class: "art-shadow" }, parent);
}

/* ---- かつお節の塊：中心(cx,cy)、大きさ scale ----
   戻り値 { outer, body, hl, molds[4] }。outer を GSAP で動かす
   body / hl の fill は工程の色（GSAP で変える） */
function makeBlock(parent, cx, cy, scale, stage = 0, withMold = false) {
  const outer = el("g", { "data-part": "block" }, parent);
  const g = el("g", { transform: `translate(${cx},${cy}) scale(${scale}) translate(-310,-100)` }, outer);
  groundShadow(g, 310, 162, 285, 11);
  const m = el("g", { filter: "url(#f-matte)" }, g);
  const body = el("path", { d: SHAPE.body, fill: STAGES[stage].body }, m);
  el("path", { d: SHAPE.underside, fill: "#000", opacity: .2 }, m);
  const hl = el("path", { d: SHAPE.highlight, fill: STAGES[stage].hl }, m);
  // 木目のすじ（どの工程の色の上でも見える、明るい線）
  const gr = el("g", { fill: "none", stroke: "#E9B98F", "stroke-opacity": .35, "stroke-width": 2 / scale, "stroke-linecap": "round" }, m);
  SHAPE.grain.forEach(d => el("path", { d }, gr));
  const molds = [];
  if (withMold) {
    for (let i = 0; i < 4; i++) {
      const mg = el("g", { opacity: 0 }, m);
      MOLD.slice(i * 18, i * 18 + 18).forEach(([x, y, r, c, op]) => el("circle", { cx: x, cy: y, r, fill: c, opacity: op }, mg));
      molds.push(mg);
    }
  }
  return { outer, body, hl, molds };
}

/* ---- 削り節：1枚 ----
   表（桃色）と裏（白っぽい）を出し分け、少し斜めにして重ねる */
function makeFlake(parent, x, y, rot, scale, i) {
  const g = el("g", { transform: `translate(${x},${y}) rotate(${rot}) scale(${scale}) translate(-36,-22)` }, parent);
  const inner = el("g", { transform: `skewX(${((i * 37) % 21) - 10})` }, g);
  const [body, curl, fiber] = SHAPE.flakes[i % 3];
  const back = i % 4 === 3;   // 4枚に1枚は裏を見せる
  const front = FLAKE_COLORS[(i >> 1) % 3], rear = FLAKE_BACK[(i >> 1) % 3];
  el("path", { d: body, fill: back ? rear : front }, inner);
  el("path", { d: body, fill: "url(#tex-fiber)" }, inner);
  el("path", { d: fiber, fill: "none", stroke: "#A8603C", "stroke-width": 1.1, "stroke-linecap": "round", opacity: back ? .3 : .55 }, inner);
  // めくれた縁：反対の面の色
  el("path", { d: curl, fill: back ? front : rear }, inner);
  return g;
}

/* ---- パックの袋：中心(cx,cy)、幅w・高さh ---- */
function makeBag(parent, cx, cy, w, h, label = true) {
  const g = el("g", { "data-part": "bag" }, parent);
  const x = cx - w / 2, y = cy - h / 2;
  groundShadow(g, cx, cy + h / 2 + 6, w * .52, Math.max(6, h * .045));
  const m = el("g", { filter: "url(#f-matte)" }, g);
  el("rect", { x, y, width: w, height: h, class: "art-bag", fill: COLORS.bag }, m);
  // 袋の両脇の折り目
  const fold = el("g", { stroke: "#000", "stroke-opacity": .14, "stroke-width": 1.5 }, m);
  el("line", { x1: x + w * .05, y1: y + 4, x2: x + w * .05, y2: y + h - 4 }, fold);
  el("line", { x1: x + w * .95, y1: y + 4, x2: x + w * .95, y2: y + h - 4 }, fold);
  // 窓（中が見えるフィルム）
  const wx = cx - w * .32, wy = cy - h * .27, ww = w * .64, wh = h * .53;
  el("rect", { x: wx, y: wy, width: ww, height: wh, class: "art-bag-window", fill: COLORS.bagWindow }, m);
  el("rect", { x: wx, y: wy, width: ww, height: wh, fill: "none", stroke: COLORS.bagLine, "stroke-width": 1.5 }, m);
  el("rect", { x, y, width: w, height: h, fill: "none", stroke: COLORS.bagLine, "stroke-width": 1.5 }, m);
  if (label) svgText(g, cx, cy + h * .41, "かつおぶし", "svg-small");
  return g;
}

/* ---- 削り器：中心 C（解説②の丸ごとだけで使う） ----
   台（刃のある板）と、引き出しのある箱 */
function makePlane(parent, C) {
  const kz = el("g", { "data-part": "plane" }, parent);
  groundShadow(kz, C, 622, 450, 12);
  const m = el("g", { filter: "url(#f-matte)" }, kz);
  // 台と箱
  el("rect", { x: C - 420, y: 372, width: 840, height: 44, fill: COLORS.woodTop }, m);
  el("rect", { x: C - 420, y: 416, width: 840, height: 200, fill: COLORS.woodBox }, m);
  el("rect", { x: C - 420, y: 416, width: 840, height: 12, fill: "#000", opacity: .18 }, m);   // 台の下の影
  // 木目
  const grain = el("g", { fill: "none", stroke: COLORS.woodGrain, "stroke-width": 2, opacity: .7, "stroke-linecap": "round" }, m);
  ["M-400,452 C-200,444 0,456 400,448", "M-400,488 C-160,482 60,494 400,486", "M-400,604 C-180,598 40,610 400,602", "M-380,392 C-150,388 120,398 380,390"]
    .forEach(d => el("path", { d, transform: `translate(${C},0)` }, grain));
  // 輪郭
  const line = el("g", { fill: "none", stroke: COLORS.woodLine, "stroke-width": 3 }, m);
  el("rect", { x: C - 420, y: 372, width: 840, height: 244 }, line);
  el("line", { x1: C - 420, y1: 416, x2: C + 420, y2: 416 }, line);
  // 刃の口：暗いすき間 ＋ 刃（金属）
  el("rect", { x: C - 22, y: 377, width: 134, height: 7, fill: "#2A1C10" }, kz);
  el("rect", { x: C - 20, y: 381, width: 130, height: 3, fill: "#B9BEC0" }, kz);
  // 引き出しの中（前の板を引き出すと見える）：暗い箱の中に、たまった削り節
  const clipId = "clip-drawer-" + C;
  el("rect", { x: C - 372, y: 522, width: 744, height: 76 }, el("clipPath", { id: clipId }, kz));
  const inside = el("g", { "clip-path": `url(#${clipId})` }, kz);
  el("rect", { x: C - 372, y: 522, width: 744, height: 76, fill: "#3A2614" }, inside);
  el("rect", { x: C - 372, y: 522, width: 744, height: 10, fill: "#000", opacity: .35 }, inside);   // 奥の影
  const r = makeRandom(5);
  for (let i = 0; i < 30; i++) makeFlake(inside, C - 330 + r() * 660, 540 + r() * 22, r() * 360, .55 + r() * .25, i);
  // 引き出しの前の板とつまみ（GSAP で手前に引き出す）
  const drawer = el("g", { "data-part": "drawer" }, kz);
  const dm = el("g", { filter: "url(#f-matte)" }, drawer);
  el("rect", { x: C - 380, y: 522, width: 760, height: 76, fill: COLORS.woodBox }, dm);
  el("path", { d: `M${C - 360},572 C${C - 160},566 ${C + 60},578 ${C + 360},570`, fill: "none", stroke: COLORS.woodGrain, "stroke-width": 2, opacity: .7 }, dm);
  el("rect", { x: C - 380, y: 522, width: 760, height: 76, fill: "none", stroke: "#5E3F22", "stroke-width": 3 }, dm);
  el("circle", { cx: C, cy: 560, r: 10, fill: "#5E3F22" }, drawer);
  kz.drawer = drawer;
  return kz;
}
