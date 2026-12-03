/* =========================================================
   共通の部品：かつお節の塊・削り節・袋・削り器
   形は全場面でこれだけを使う（形がばらばらだとAIっぽく見える）
   ※ あとでイラストレーターの絵に差し替えるときも、ここを入れ替える

   質感の考え方（2026/12/3 決定：ツヤなし・ガサッとした和の手触り）
   - 色はプロトタイプ（seafood-proto/svg）と同じ、平らな塗り。光るグラデーションや縁の光は使わない
   - 塊：kan.svg の形。縁はまっすぐ（切り出したよう）。燻してからは写真のような色むら（f-mottle）
   - 袋・削り器：乾いた繊維のすじ・ざらつき・縁のゆらぎをフィルター（f-matte）でかける
   - 削り節：数が多く動き続けるので、フィルターは使わず、繊維の模様（tex-fiber）を重ねて軽くする
   テーマで変わる色は css/style.css の --art-* にある
   ========================================================= */

const NS = "http://www.w3.org/2000/svg";

/* ---- 形 ---- */
const SHAPE = {
  // 塊：プロトタイプ seafood-proto/svg/kan.svg（左の塊）の形。両端がとがった、切り出したような形
  // 座標は kan.svg のまま。BLOCK_NORM で横向き・幅600（0〜620 の枠の中央）にそろえる
  body: "M718.72,397.37c-36.6-46.35-180.96-47.3-318.49-21.02-127.68,24.55-221.29,69.49-255.13,107.95,38.35,21.67,137.75,32.57,276.32,12.2C561.95,475.78,685.93,441.74,718.72,397.37Z",
  highlight: "M688.71,388.44c-46.91-24.22-158.02-20.87-285.7,3.67-117.83,22.81-202.99,58.13-234.62,86.05,54.11-15.63,141.35-39.14,239.83-56.5C526.4,400.82,626.27,391.33,688.71,388.44Z",
  grain: ["M668.44,400.14c-121.65,1.14-309.46,30.2-483.6,79.18", "M646.31,424.35c-123.86,11.69-300.78,44.91-439,67.25", "M595.68,390.63c-120.95,5.08-278.52,32.87-374.57,64.02"],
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
  woodTop: "#7E5A38",    // 削り器：刃のある台（本枯節の茶色と分かれるよう、濃い木の色）
  woodBox: "#6A4A2E",    // 削り器：箱
  woodGrain: "#4E3420",
  woodLine: "#2E1E10",
  aroma: "#E0A070",      // 香り（実際の色は css の --art-aroma）
  drop: "#8FA7B3",       // しずく（実際の色は css の --art-drop）
};

/* ---- 塊の形を横向きにそろえる変換（kan.svg の尾 (145,484) と頭 (718,397) を水平に） ---- */
const BLOCK_NORM = (() => {
  const ang = Math.atan2(397 - 484, 718 - 145) * 180 / Math.PI;
  const s = 600 / Math.hypot(718 - 145, 397 - 484);
  return `translate(10,107) scale(${s.toFixed(4)}) rotate(${(-ang).toFixed(3)}) translate(-145,-484)`;
})();

/* ---- 工程ごとの色（本体, 上の面）。mottle：色むら（燻してから出る） ---- */
const STAGES = [
  { name: "生",             body: "#C8473C", hl: "#D8675C", mottle: 0 },
  { name: "煮る",           body: "#B5735A", hl: "#C88A70", mottle: 0 },
  { name: "燻す",           body: "#3D2416", hl: "#6B4026", mottle: 1 },
  // カビ付け：荒節の黒っぽい茶色から、本枯節の写真のような、くすんだ黄土色の茶色へ近づく（2026/12/3 写真に合わせた）
  { name: "カビ付け　一番", body: "#4E3B2B", hl: "#65503B", mottle: 1 },
  { name: "カビ付け　二番", body: "#614E37", hl: "#786248", mottle: 1 },
  { name: "カビ付け　三番", body: "#756248", hl: "#8B7658", mottle: 1 },
  { name: "カビ付け　四番", body: "#877358", hl: "#9D8869", mottle: 1 },
];

/* ---- 毎回同じ並びになる乱数 ---- */
function makeRandom(seed) {
  return () => ((seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 4294967296);
}
const rand = makeRandom(2026);

/* ---- カビの粒の位置（72個、4回分に分ける。kan.svg の座標。はみ出しは塊の形で切る） ---- */
const MOLD = [];
while (MOLD.length < 72) {
  const t = .08 + rand() * .84, x = 145 + (718 - 145) * t, yAxis = 484 + (397 - 484) * t;
  const thick = 75 * Math.pow(Math.sin(Math.PI * t), .7);
  MOLD.push([x, yAxis - thick * (.15 + rand() * .75), 2.5 + rand() * 4.5, rand() < .5 ? "#E2D8C2" : "#CDBFA2", .5 + rand() * .4]);   // カビの粉：白すぎず、茶色になじむ色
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
  // 塊の色むら：写真のような赤茶と黒っぽいまだら。縁はゆらさない（切り出したようなまっすぐな線）
  // 黒で塗った形にかけると、色むらだけが出る（重ねて使う）
  defs.insertAdjacentHTML("beforeend", `
    <filter id="f-mottle" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.03 0.1" numOctaves="3" seed="4" result="n1"/>
      <feColorMatrix in="n1" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.66 0 0 0 0.345" result="dark"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.035 0.12" numOctaves="2" seed="13" result="n2"/>
      <feColorMatrix in="n2" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.25  0 0 0 0 0.14  -0.768 0 0 0 0.384" result="warm"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="2" result="n3"/>
      <feColorMatrix in="n3" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.25 0 0 0 0.1375" result="fine"/>
      <feMerge result="tex"><feMergeNode in="warm"/><feMergeNode in="dark"/><feMergeNode in="fine"/></feMerge>
      <feComposite in="tex" in2="SourceAlpha" operator="in"/>
    </filter>
    <clipPath id="clip-block"><path d="${SHAPE.body}"/></clipPath>`);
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
   戻り値 { outer, body, hl, mottle, molds[4] }。outer を GSAP で動かす
   body / hl の fill は工程の色、mottle の opacity は色むら（どちらも GSAP で変える） */
function makeBlock(parent, cx, cy, scale, stage = 0, withMold = false) {
  const outer = el("g", { "data-part": "block" }, parent);
  const g = el("g", { transform: `translate(${cx},${cy}) scale(${scale}) translate(-310,-100)` }, outer);
  groundShadow(g, 310, 150, 290, 9);
  const k = el("g", { transform: BLOCK_NORM }, g);
  const body = el("path", { d: SHAPE.body, fill: STAGES[stage].body }, k);
  const hl = el("path", { d: SHAPE.highlight, fill: STAGES[stage].hl }, k);
  const mottle = el("path", { d: SHAPE.body, fill: "#000", filter: "url(#f-mottle)", opacity: STAGES[stage].mottle }, k);
  // 木目のすじ（どの工程の色の上でも見える、明るい線）
  const gr = el("g", { fill: "none", stroke: "#E9B98F", "stroke-opacity": .35, "stroke-width": 2 / scale, "stroke-linecap": "round" }, k);
  SHAPE.grain.forEach(d => el("path", { d }, gr));
  const molds = [];
  if (withMold) {
    const mk = el("g", { "clip-path": "url(#clip-block)" }, k);
    for (let i = 0; i < 4; i++) {
      const mg = el("g", { opacity: 0 }, mk);
      MOLD.slice(i * 18, i * 18 + 18).forEach(([x, y, r, c, op]) => el("circle", { cx: x, cy: y, r, fill: c, opacity: op }, mg));
      molds.push(mg);
    }
  }
  return { outer, body, hl, mottle, molds };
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
  el("rect", { x: C - 372, y: 522, width: 744, height: 76, fill: "#21150B" }, inside);
  el("rect", { x: C - 372, y: 522, width: 744, height: 10, fill: "#000", opacity: .35 }, inside);   // 奥の影
  const r = makeRandom(5);
  for (let i = 0; i < 30; i++) makeFlake(inside, C - 330 + r() * 660, 540 + r() * 22, r() * 360, .55 + r() * .25, i);
  // 引き出しの前の板とつまみ（GSAP で手前に引き出す）
  const drawer = el("g", { "data-part": "drawer" }, kz);
  const dm = el("g", { filter: "url(#f-matte)" }, drawer);
  el("rect", { x: C - 380, y: 522, width: 760, height: 76, fill: COLORS.woodBox }, dm);
  el("path", { d: `M${C - 360},572 C${C - 160},566 ${C + 60},578 ${C + 360},570`, fill: "none", stroke: COLORS.woodGrain, "stroke-width": 2, opacity: .7 }, dm);
  el("rect", { x: C - 380, y: 522, width: 760, height: 76, fill: "none", stroke: "#3A2716", "stroke-width": 3 }, dm);
  el("circle", { cx: C, cy: 560, r: 10, fill: "#3A2716" }, drawer);
  kz.drawer = drawer;
  return kz;
}
