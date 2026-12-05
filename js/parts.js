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
  // 削り節：[本体, めくれた縁, 繊維の線]。design/illust/02_kezuribushi.svg（Illustrator で縁をぎざぎざに仕上げたもの）を 1/4 に戻した座標
  flakes: [
    ["M-0.5,17.7 1.4,16.8 3.4,17 4.8,15.5 6.7,15.5 8.5,15 10.1,14.3 11.9,13.9 13.4,12.9 15.4,13.4 17.1,12.7 18.7,11.7 20.4,11.2 22.3,11.6 24,10.8 25.9,11.2 27.5,9.9 29.4,10 31.2,10.4 33,9.9 34.7,9.3 36.5,9.4 38.3,9.2 40.1,9.8 41.9,9.4 43.7,10 45.5,10.1 47.3,10.3 49.1,10.2 50.9,9.6 52.6,10.8 54.5,10.2 56.2,10.5 58,10.8 59.8,11.3 61.5,11.5 63.3,11.8 65.1,12.1 66.9,12.2 68.5,13.1 70.3,13.4 71.8,14.1 71.4,15.8 71.2,17.7 70.7,19.5 71.2,21.4 70.7,23.2 70.7,25.1 69.5,26.8 69.8,28.7 69.6,30.6 69,32.4 68.1,34.1 66.3,33.4 64.4,33.8 62.6,34.2 60.9,33.3 59.1,34.1 57.3,32.9 55.5,33.2 53.7,33.1 52,34 50.2,33.9 48.4,33.2 46.6,34 44.8,33.3 43,33.5 41.3,34.4 39.5,34.1 37.7,33.7 35.9,34.5 34.1,33.7 32.3,34.6 30.6,35 28.7,34.4 27,34.9 25.2,35.2 23.4,35 21.7,35.5 19.9,35.8 18.1,35.6 16.3,35.7 14.5,36 12.7,36.1 11,36.3 9.2,35.8 7.4,35.7 5.6,35.8 3.8,36.1 2.3,35.8 2.1,34.2 2.4,32.4 2.3,30.6 2.2,28.8 1.5,27.1 1.2,25.3 1.7,23.3 1.2,21.5 0.5,19.8 -0.5,17.7Z", "M0.6,18.1 1.8,17.6 3.3,16.5 5,16 6.6,15.1 8.3,14.7 10.2,14.7 11.9,14.2 13.5,13.1 15.2,12.5 16.9,12.1 18.9,12.6 20.5,11.3 22.4,11.8 24,10.9 25.8,10.3 27.7,10.9 29.4,10.3 31.1,9.8 33,10.5 34.8,10.2 36.5,9.9 38.3,9.5 40.1,9.5 41.9,10.3 43.7,9.3 45.5,9.5 47.3,10.4 49.1,10 50.9,10.2 52.7,9.7 54.5,10 56.2,10.5 58.1,10.4 59.8,10.8 61.6,11.1 63.4,11.6 65,12.4 66.7,12.9 68.4,13.6 70.2,13.7 72.2,14 72,15.8 71.2,17.3 71.1,19.1 69.3,18.7 67.5,18.3 65.8,18 64,17.5 62.3,17.2 60.6,16.6 58.9,16 57,16.5 55.2,16.3 53.5,15.7 51.8,15.2 50,15 48.1,16 46.4,15.6 44.6,15.1 42.8,15.3 41,15.4 39.2,14.9 37.4,14.9 35.7,15.2 33.9,16.1 32.1,16 30.4,16.5 28.5,15.8 26.8,15.9 25.1,17 23.3,17.3 21.6,17.3 19.7,17.1 18,17.5 16.3,18.3 14.5,18.3 12.9,19.4 11.1,19.4 9.4,20 7.8,21 5.9,20.8 4.2,21.3 2.8,22.9 0.8,23.1 0.5,21.4 -0.2,19.7 0.6,18.1Z", "M10,28 C28,24 46,22 62,24"],
    ["M2.4,12.3 3.8,11.4 5.6,11.3 7.4,11.3 9.2,10.8 11,10.7 12.8,10.1 14.6,10 16.4,10.1 18.3,10.5 20.1,9.8 21.9,9.7 23.7,9.5 25.5,9.8 27.3,9.6 29.2,10.4 31,10.3 32.8,10.3 34.6,10.9 36.5,10.1 38.3,10.1 40,11 41.8,11.2 43.7,11.2 45.4,11.6 47.2,12 49,12.3 50.8,12.7 52.8,12.2 54.5,12.8 56,14.1 58,13.8 59.6,14.8 61.4,15 63,16.1 64.9,16.1 66.7,16.5 68.2,17.5 70.1,18 70,19.8 69.7,21.5 68.9,23.1 67.9,24.7 67.9,26.5 67.6,28.2 66.3,29.6 66.7,31.6 65.8,33.1 64.7,34.6 64.9,36.5 64.1,38.2 62.3,37.4 60.7,36.8 58.9,36.5 57.1,36.1 55.4,35.5 53.5,35.8 51.8,35.6 50.1,35.1 48.5,33.8 46.6,34 44.9,33.7 43,33.9 41.3,33.6 39.6,32.9 37.9,32.1 36.1,32.2 34.3,31.7 32.4,32.5 30.7,31.6 28.9,32.2 27.2,31.5 25.4,31.4 23.6,31.9 21.8,31.6 20,31.5 18.3,30.9 16.5,30.7 14.7,31.6 12.9,31.7 11.1,31.8 9.3,31.2 7.5,31.7 5.8,31.7 4.4,31.7 4.8,30.3 4.1,28.4 4.4,26.5 4,24.8 4.3,22.9 4.2,21 3,19.4 2.5,17.6 2.2,15.8 1.8,13.9 2.4,12.3Z", "M2.1,12 3.8,12.1 5.7,11.9 7.4,11.5 9.2,11.1 11,10.9 12.8,10.9 14.6,10 16.5,10.8 18.2,10 20,10 21.8,9.9 23.7,9.7 25.5,9.9 27.3,10.3 29.1,10.6 30.9,10.6 32.7,10.3 34.6,9.8 36.3,10.8 38.2,10.5 40,10.4 41.8,10.8 43.7,10.6 45.3,11.7 47.3,11.2 48.8,12.5 50.8,12 52.6,12.5 54.4,12.8 56,13.8 57.8,14.1 59.6,14.4 61.2,15.5 63.1,15.2 64.7,16.3 66.4,16.7 68,17.7 69.5,18.1 69.4,19.6 69.3,21.4 68.7,22.9 67,22.9 65.6,21.4 63.8,20.9 61.9,20.9 60.3,20 58.4,20.4 56.7,19.8 55.1,18.7 53.1,19.2 51.6,17.7 49.7,17.8 47.9,17.6 46.2,16.7 44.3,17.3 42.5,17 40.8,16.1 38.9,17 37.2,16 35.3,16.4 33.5,16.5 31.8,16 30,16.4 28.2,16.3 26.3,16.3 24.5,16.5 22.7,16.2 21,16.7 19.1,16.4 17.3,16.2 15.5,16.2 13.7,16.7 12,17 10.2,17.5 8.3,17.3 6.5,16.8 4.7,17.2 2.7,18.2 3.2,15.9 2,14.1 2.1,12Z", "M10,24 C28,22 46,24 60,28"],
    ["M4.2,22.1 5.3,20.8 6.8,19.8 8.5,19.1 10.4,19 12.1,18.4 13.3,16.7 15.2,16.5 16.8,16 18.5,15.2 20.3,15.3 22.1,14.9 23.8,14.4 25.4,13.3 27.1,12.9 29,13.3 30.7,12.4 32.5,12.9 34.3,12.5 35.9,11.4 37.8,12 39.5,11.5 41.3,11.1 43.1,11.5 44.8,11.1 46.6,11.1 48.4,11.4 50.2,11.5 52,11.9 53.8,10.9 55.6,11.5 57.3,11.7 59.1,11.4 60.9,12.1 62.7,11.7 64.4,11.7 66.2,12.3 68.3,11.6 68.6,13.7 69.2,15.4 68.6,17.2 69.7,18.9 69.5,20.6 69.3,22.4 69.8,24.2 68.6,25.8 69.3,27.7 68.4,29.4 67.5,30.9 66.9,32.5 65.8,33.6 64.3,34.5 62.5,34.7 60.8,35.1 58.9,34.6 57.2,35.4 55.4,35.5 53.7,35.7 51.9,35.4 50.1,35.5 48.3,35.7 46.6,36.3 44.9,36.7 43.2,37.4 41.3,36.5 39.6,37.6 37.8,37.3 36.1,38.1 34.3,37.8 32.6,38.8 30.8,38.2 28.9,38 27.2,38.3 25.5,39.3 23.8,39.6 22,39.7 20.2,39.2 18.4,39.9 16.6,39.5 14.9,40 13.1,39.8 11.3,39.6 9.6,40.3 7.8,39.6 6.3,39.7 6.5,38.1 5.2,36.5 4.9,34.7 4.4,32.9 3.8,31.2 3.3,29.4 3.1,27.5 3,25.6 3.4,23.8 4.2,22.1Z", "M3.5,21.9 5.5,21.1 7,20.1 8.7,19.5 10.3,18.7 11.7,17.5 13.5,17.1 15.2,16.6 16.7,15.6 18.5,15.3 20.3,15.1 21.9,14.1 23.6,13.5 25.5,14 27.2,13.3 28.9,13 30.6,12.3 32.4,12.3 34.3,12.6 36,12.2 37.7,11.3 39.6,12.1 41.3,11.8 43.1,10.9 44.9,11.7 46.7,11.4 48.4,11.9 50.2,10.8 52,11.1 53.8,11.9 55.6,11.3 57.3,11.9 59.1,11.6 60.9,11.7 62.7,12.1 64.5,11.3 66.3,11.6 67.6,12.2 67.6,13.7 67.8,15.3 67.9,17 66.3,16.6 64.4,16.9 62.7,17.3 60.9,16.3 59.1,16.8 57.4,16.6 55.6,16.6 53.8,15.9 52,16.7 50.3,16.9 48.5,16.9 46.7,17 44.9,16.2 43.1,16.5 41.4,16.9 39.6,17 37.8,17.3 36,16.9 34.3,18 32.5,17.6 30.8,17.8 29,18.1 27.3,18.8 25.6,19.1 23.7,18.9 22,19.3 20.4,20.3 18.8,21.2 17.1,21.6 15.2,21.5 13.4,22 11.8,22.6 10.2,23.5 8.7,24.4 6.9,24.8 5.6,26.2 4.4,26.8 3.6,25.3 4.5,23.6 3.5,21.9Z", "M12,30 C30,26 48,24 62,24"],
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

/* ---- パックの袋：中心(cx,cy)、幅w・高さh ----
   形の割合は design/illust/03_fukuro.svg（Illustrator で窓を広げたもの。袋 520×352）に合わせる
   重なり順：袋 → 窓の地 → 中身（g.inside：窓の形で切り抜く）→ フィルムの薄い膜 → 窓の枠 → 文字
   削り節は g.inside に入れると、袋の中に収まって見える */
const BAG = { winX: 36 / 520, winY: 28.3 / 352, winW: 449 / 520, winH: 313 / 352, fold: 26 / 520, label: 327.3 / 352 };
let bagCount = 0;
function makeBag(parent, cx, cy, w, h, label = true) {
  const g = el("g", { "data-part": "bag" }, parent);
  const x = cx - w / 2, y = cy - h / 2;
  groundShadow(g, cx, cy + h / 2 + 6, w * .52, Math.max(6, h * .045));
  const m = el("g", { filter: "url(#f-matte)" }, g);
  el("rect", { x, y, width: w, height: h, class: "art-bag", fill: COLORS.bag }, m);
  // 袋の両脇の折り目
  const fold = el("g", { stroke: "#000", "stroke-opacity": .1, "stroke-width": 1.5 }, m);
  el("line", { x1: x + w * BAG.fold, y1: y + 4, x2: x + w * BAG.fold, y2: y + h - 4 }, fold);
  el("line", { x1: x + w * (1 - BAG.fold), y1: y + 4, x2: x + w * (1 - BAG.fold), y2: y + h - 4 }, fold);
  el("rect", { x, y, width: w, height: h, fill: "none", stroke: COLORS.bagLine, "stroke-width": 1.5 }, m);
  // 窓（中が見えるフィルム）
  const wx = x + w * BAG.winX, wy = y + h * BAG.winY, ww = w * BAG.winW, wh = h * BAG.winH;
  el("rect", { x: wx, y: wy, width: ww, height: wh, class: "art-bag-window", fill: COLORS.bagWindow }, g);
  const clipId = "clip-bag-" + (++bagCount);
  const labelTop = y + h * BAG.label - w * .085;   // 「かつおぶし」の文字の少し上
  // 中身は窓の中、文字より上だけに見える（文字にかからない）
  el("rect", { x: wx, y: wy, width: ww, height: (label ? labelTop : wy + wh) - wy }, el("clipPath", { id: clipId }, g));
  g.inside = el("g", { "clip-path": `url(#${clipId})` }, g);
  el("rect", { x: wx, y: wy, width: ww, height: wh, fill: COLORS.bagWindow, opacity: .22 }, g);   // フィルムの膜：中身を少しだけくもらせる
  el("rect", { x: wx, y: wy, width: ww, height: wh, fill: "none", stroke: COLORS.bagLine, "stroke-width": 1.5 }, g);
  g.win = { x: wx, y: wy, w: ww, h: wh, labelTop: label ? labelTop : wy + wh };   // 中身を置ける範囲（文字より上）
  if (label) {
    const t = svgText(g, cx, y + h * BAG.label, "かつおぶし", "svg-small");
    t.style.fontSize = (15 * w / 260).toFixed(1) + "px";   // 袋の大きさに合わせる
  }
  return g;
}

/* ---- 袋の中に削り節を詰める：窓の中（文字より上）に cols×rows を少しずつずらして置く ----
   位置は GSAP の x / y で持たせる（あとで落とす動きに使える）。戻り値は削り節の配列 */
function packFlakes(bag, cols, rows, scale) {
  const { x, y, w, labelTop } = bag.win, r = makeRandom(cols * 31 + rows), out = [];
  const cw = w / cols, ch = (labelTop - y) / rows;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols + (j % 2); i++) {   // 半分ずらす行は1枚多く（左右の端まで埋める）
    const n = out.length;
    // 寝かせて重ねる（袋の中で横に積もっている感じ）。行ごとに半分ずらす
    const f = makeFlake(bag.inside, 0, 0, (r() - .5) * 50 + (r() < .25 ? (r() < .5 ? 35 : -35) : 0), scale * (.85 + r() * .3), n);
    gsap.set(f, { x: x + cw * (i + (j % 2 ? 0 : .5)) + (r() - .5) * cw * .5, y: y + ch * (j + .5) + (r() - .5) * ch * .4 });
    out.push(f);
  }
  return out;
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
