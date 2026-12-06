/* =========================================================
   共通の部品：かつお節の塊・削り節・袋・削り器
   形は全場面でこれだけを使う（形がばらばらだとAIっぽく見える）
   ※ あとでイラストレーターの絵に差し替えるときも、ここを入れ替える

   質感の考え方（2026/12/3 決定：ツヤなし・ガサッとした和の手触り）
   - 色はプロトタイプ（seafood-proto/svg）と同じ、平らな塗り。光るグラデーションや縁の光は使わない
   - 塊：design/illust/01_katamari.svg の形。縁はまっすぐ（切り出したよう）。燻してからは写真のような色むら（f-mottle）
   - 袋・削り器：乾いた繊維のすじ・ざらつき・縁のゆらぎをフィルター（f-matte）でかける
   - 削り節：数が多く動き続けるので、フィルターは使わず、繊維の模様（tex-fiber）を重ねて軽くする
   テーマで変わる色は css/style.css の --art-* にある
   ========================================================= */

const NS = "http://www.w3.org/2000/svg";

/* ---- 形 ---- */
const SHAPE = {
  // 塊：design/illust/01_katamari.svg（Illustrator で直したもの。960×250）の座標そのまま
  // BLOCK_NORM で 0〜620 の枠に戻す（両端 (45,141)・(946,141) が枠の (10,107)・(610,107) にくる）
  body: "M946,141.2c-45.4-79.7-266.8-114.8-484-106.5-201.8,8-356,55.1-416.9,106.3,53.8,42.2,203.9,82.1,421.4,83.1C687,225.1,885.3,201.7,946,141.2Z",
  highlight: "M902,120.5c-66.3-48.1-237.7-68.8-439.5-60.9-186.2,7.5-325.2,41.9-380.2,77.4,86.7-11.4,226.1-27.2,381.3-30.8C650,101.7,805.5,110.4,902,120.5Z",
  // 木目：線ではなく、両端が細くなる塗りの形
  grain: ["M868.2,133.8c-142-17.4-285.4-18.9-428.2-14.9-91,2.7-182.9,8.9-273.5,17.6-17.3,1.6-41.8,4.4-59.2,6.1,22-2.8,49-6.4,71-8.7,142-15.8,285.6-22.6,428.5-20.1C693.9,115.5,781.9,120.9,868.2,133.8H868.2Z", "M828.6,165.8c-199.8-7.5-403.5-.5-603.5.8-28.7,0-57.5.2-86.2,0,197.6-4.3,406.7-11.5,603.5-5.2C770.6,162.4,800.5,163.9,828.6,165.8H828.6Z", "M758.7,102.2c-122.2-10.9-246.7-12.6-369.2-7.8-55.1,2.1-111,5.9-165.8,11.8-17.1,1.8-38,4.6-55,7,11.1-1.8,25.6-4.5,36.5-5.9,23.6-3.4,49.7-6.7,73.4-8.8C437.9,83.8,599.7,83.7,758.7,102.2H758.7Z"],
  // 削り節：[本体, めくれた縁, 繊維の線]。design/illust/02_kezuribushi.svg（Illustrator で縁をぎざぎざに仕上げたもの）を 1/4 に戻した座標
  flakes: [
    ["M-0.5,17.7 1.4,16.8 3.4,17 4.8,15.5 6.7,15.5 8.5,15 10.1,14.3 11.9,13.9 13.4,12.9 15.4,13.4 17.1,12.7 18.7,11.7 20.4,11.2 22.3,11.6 24,10.8 25.9,11.2 27.5,9.9 29.4,10 31.2,10.4 33,9.9 34.7,9.3 36.5,9.4 38.3,9.2 40.1,9.8 41.9,9.4 43.7,10 45.5,10.1 47.3,10.3 49.1,10.2 50.9,9.6 52.6,10.8 54.5,10.2 56.2,10.5 58,10.8 59.8,11.3 61.5,11.5 63.3,11.8 65.1,12.1 66.9,12.2 68.5,13.1 70.3,13.4 71.8,14.1 71.4,15.8 71.2,17.7 70.7,19.5 71.2,21.4 70.7,23.2 70.7,25.1 69.5,26.8 69.8,28.7 69.6,30.6 69,32.4 68.1,34.1 66.3,33.4 64.4,33.8 62.6,34.2 60.9,33.3 59.1,34.1 57.3,32.9 55.5,33.2 53.7,33.1 52,34 50.2,33.9 48.4,33.2 46.6,34 44.8,33.3 43,33.5 41.3,34.4 39.5,34.1 37.7,33.7 35.9,34.5 34.1,33.7 32.3,34.6 30.6,35 28.7,34.4 27,34.9 25.2,35.2 23.4,35 21.7,35.5 19.9,35.8 18.1,35.6 16.3,35.7 14.5,36 12.7,36.1 11,36.3 9.2,35.8 7.4,35.7 5.6,35.8 3.8,36.1 2.3,35.8 2.1,34.2 2.4,32.4 2.3,30.6 2.2,28.8 1.5,27.1 1.2,25.3 1.7,23.3 1.2,21.5 0.5,19.8 -0.5,17.7Z", "M0.6,18.1 1.8,17.6 3.3,16.5 5,16 6.6,15.1 8.3,14.7 10.2,14.7 11.9,14.2 13.5,13.1 15.2,12.5 16.9,12.1 18.9,12.6 20.5,11.3 22.4,11.8 24,10.9 25.8,10.3 27.7,10.9 29.4,10.3 31.1,9.8 33,10.5 34.8,10.2 36.5,9.9 38.3,9.5 40.1,9.5 41.9,10.3 43.7,9.3 45.5,9.5 47.3,10.4 49.1,10 50.9,10.2 52.7,9.7 54.5,10 56.2,10.5 58.1,10.4 59.8,10.8 61.6,11.1 63.4,11.6 65,12.4 66.7,12.9 68.4,13.6 70.2,13.7 72.2,14 72,15.8 71.2,17.3 71.1,19.1 69.3,18.7 67.5,18.3 65.8,18 64,17.5 62.3,17.2 60.6,16.6 58.9,16 57,16.5 55.2,16.3 53.5,15.7 51.8,15.2 50,15 48.1,16 46.4,15.6 44.6,15.1 42.8,15.3 41,15.4 39.2,14.9 37.4,14.9 35.7,15.2 33.9,16.1 32.1,16 30.4,16.5 28.5,15.8 26.8,15.9 25.1,17 23.3,17.3 21.6,17.3 19.7,17.1 18,17.5 16.3,18.3 14.5,18.3 12.9,19.4 11.1,19.4 9.4,20 7.8,21 5.9,20.8 4.2,21.3 2.8,22.9 0.8,23.1 0.5,21.4 -0.2,19.7 0.6,18.1Z", "M10,28 C28,24 46,22 62,24"],
    ["M2.4,12.3 3.8,11.4 5.6,11.3 7.4,11.3 9.2,10.8 11,10.7 12.8,10.1 14.6,10 16.4,10.1 18.3,10.5 20.1,9.8 21.9,9.7 23.7,9.5 25.5,9.8 27.3,9.6 29.2,10.4 31,10.3 32.8,10.3 34.6,10.9 36.5,10.1 38.3,10.1 40,11 41.8,11.2 43.7,11.2 45.4,11.6 47.2,12 49,12.3 50.8,12.7 52.8,12.2 54.5,12.8 56,14.1 58,13.8 59.6,14.8 61.4,15 63,16.1 64.9,16.1 66.7,16.5 68.2,17.5 70.1,18 70,19.8 69.7,21.5 68.9,23.1 67.9,24.7 67.9,26.5 67.6,28.2 66.3,29.6 66.7,31.6 65.8,33.1 64.7,34.6 64.9,36.5 64.1,38.2 62.3,37.4 60.7,36.8 58.9,36.5 57.1,36.1 55.4,35.5 53.5,35.8 51.8,35.6 50.1,35.1 48.5,33.8 46.6,34 44.9,33.7 43,33.9 41.3,33.6 39.6,32.9 37.9,32.1 36.1,32.2 34.3,31.7 32.4,32.5 30.7,31.6 28.9,32.2 27.2,31.5 25.4,31.4 23.6,31.9 21.8,31.6 20,31.5 18.3,30.9 16.5,30.7 14.7,31.6 12.9,31.7 11.1,31.8 9.3,31.2 7.5,31.7 5.8,31.7 4.4,31.7 4.8,30.3 4.1,28.4 4.4,26.5 4,24.8 4.3,22.9 4.2,21 3,19.4 2.5,17.6 2.2,15.8 1.8,13.9 2.4,12.3Z", "M2.1,12 3.8,12.1 5.7,11.9 7.4,11.5 9.2,11.1 11,10.9 12.8,10.9 14.6,10 16.5,10.8 18.2,10 20,10 21.8,9.9 23.7,9.7 25.5,9.9 27.3,10.3 29.1,10.6 30.9,10.6 32.7,10.3 34.6,9.8 36.3,10.8 38.2,10.5 40,10.4 41.8,10.8 43.7,10.6 45.3,11.7 47.3,11.2 48.8,12.5 50.8,12 52.6,12.5 54.4,12.8 56,13.8 57.8,14.1 59.6,14.4 61.2,15.5 63.1,15.2 64.7,16.3 66.4,16.7 68,17.7 69.5,18.1 69.4,19.6 69.3,21.4 68.7,22.9 67,22.9 65.6,21.4 63.8,20.9 61.9,20.9 60.3,20 58.4,20.4 56.7,19.8 55.1,18.7 53.1,19.2 51.6,17.7 49.7,17.8 47.9,17.6 46.2,16.7 44.3,17.3 42.5,17 40.8,16.1 38.9,17 37.2,16 35.3,16.4 33.5,16.5 31.8,16 30,16.4 28.2,16.3 26.3,16.3 24.5,16.5 22.7,16.2 21,16.7 19.1,16.4 17.3,16.2 15.5,16.2 13.7,16.7 12,17 10.2,17.5 8.3,17.3 6.5,16.8 4.7,17.2 2.7,18.2 3.2,15.9 2,14.1 2.1,12Z", "M10,24 C28,22 46,24 60,28"],
    ["M4.2,22.1 5.3,20.8 6.8,19.8 8.5,19.1 10.4,19 12.1,18.4 13.3,16.7 15.2,16.5 16.8,16 18.5,15.2 20.3,15.3 22.1,14.9 23.8,14.4 25.4,13.3 27.1,12.9 29,13.3 30.7,12.4 32.5,12.9 34.3,12.5 35.9,11.4 37.8,12 39.5,11.5 41.3,11.1 43.1,11.5 44.8,11.1 46.6,11.1 48.4,11.4 50.2,11.5 52,11.9 53.8,10.9 55.6,11.5 57.3,11.7 59.1,11.4 60.9,12.1 62.7,11.7 64.4,11.7 66.2,12.3 68.3,11.6 68.6,13.7 69.2,15.4 68.6,17.2 69.7,18.9 69.5,20.6 69.3,22.4 69.8,24.2 68.6,25.8 69.3,27.7 68.4,29.4 67.5,30.9 66.9,32.5 65.8,33.6 64.3,34.5 62.5,34.7 60.8,35.1 58.9,34.6 57.2,35.4 55.4,35.5 53.7,35.7 51.9,35.4 50.1,35.5 48.3,35.7 46.6,36.3 44.9,36.7 43.2,37.4 41.3,36.5 39.6,37.6 37.8,37.3 36.1,38.1 34.3,37.8 32.6,38.8 30.8,38.2 28.9,38 27.2,38.3 25.5,39.3 23.8,39.6 22,39.7 20.2,39.2 18.4,39.9 16.6,39.5 14.9,40 13.1,39.8 11.3,39.6 9.6,40.3 7.8,39.6 6.3,39.7 6.5,38.1 5.2,36.5 4.9,34.7 4.4,32.9 3.8,31.2 3.3,29.4 3.1,27.5 3,25.6 3.4,23.8 4.2,22.1Z", "M3.5,21.9 5.5,21.1 7,20.1 8.7,19.5 10.3,18.7 11.7,17.5 13.5,17.1 15.2,16.6 16.7,15.6 18.5,15.3 20.3,15.1 21.9,14.1 23.6,13.5 25.5,14 27.2,13.3 28.9,13 30.6,12.3 32.4,12.3 34.3,12.6 36,12.2 37.7,11.3 39.6,12.1 41.3,11.8 43.1,10.9 44.9,11.7 46.7,11.4 48.4,11.9 50.2,10.8 52,11.1 53.8,11.9 55.6,11.3 57.3,11.9 59.1,11.6 60.9,11.7 62.7,12.1 64.5,11.3 66.3,11.6 67.6,12.2 67.6,13.7 67.8,15.3 67.9,17 66.3,16.6 64.4,16.9 62.7,17.3 60.9,16.3 59.1,16.8 57.4,16.6 55.6,16.6 53.8,15.9 52,16.7 50.3,16.9 48.5,16.9 46.7,17 44.9,16.2 43.1,16.5 41.4,16.9 39.6,17 37.8,17.3 36,16.9 34.3,18 32.5,17.6 30.8,17.8 29,18.1 27.3,18.8 25.6,19.1 23.7,18.9 22,19.3 20.4,20.3 18.8,21.2 17.1,21.6 15.2,21.5 13.4,22 11.8,22.6 10.2,23.5 8.7,24.4 6.9,24.8 5.6,26.2 4.4,26.8 3.6,25.3 4.5,23.6 3.5,21.9Z", "M12,30 C30,26 48,24 62,24"],
  ],
  // 水のしずく（手描き：少しゆがんだ形＋白い光の切れ込み）。design/illust/06_shizuku.svg を 1/4 に戻した座標
  drop: "M0,-13 C2,-8 9,-1 8,5 C7,10 3,12 -1,12 C-6,12 -9,8 -8,3 C-7,-3 -2,-7 0,-13Z",
  dropHl: "M-4.5,1 C-5,4 -3.5,7 -1,8 C-3,6 -3.8,3.5 -4.5,1Z",
};
// 削り節の表（桃色）と裏（白っぽい面）。プロトタイプの色
const FLAKE_COLORS = ["#D99F78", "#C98A63", "#E3B28C"];
const FLAKE_BACK = ["#F2D3B5", "#EBC6A3", "#F6DEC6"];

/* ---- 部品の色（テーマで変わらないもの） ---- */
const COLORS = {
  // 袋・削り器の色は design/illust の SVG ファイルの中に書いてある（下の ILLUST）
  bagWindow: "#E9DFCB",  // 袋の窓にかけるフィルムの膜
  drop: "#8FA7B3",       // しずく（実際の色は css の --art-drop）
};

/* ---- 塊の絵（01_katamari.svg の座標）を 0〜620 の枠に戻す変換：1.5 倍で書き出したので 2/3 に ---- */
const BLOCK_NORM = "scale(0.6667) translate(-30,20)";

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

/* ---- カビの粒の位置（72個、4回分に分ける。01_katamari.svg の座標。はみ出しは塊の形で切る） ----
   塊の上半分（両端 x=45〜946、中心の線 y=141、いちばん厚いところで上へ約105）にまく */
const MOLD = [];
while (MOLD.length < 72) {
  const t = .08 + rand() * .84, x = 45 + (946 - 45) * t, yAxis = 141;
  const thick = 105 * Math.pow(Math.sin(Math.PI * t), .7);
  MOLD.push([x, yAxis - thick * (.15 + rand() * .75), (2.5 + rand() * 4.5) * 1.55, rand() < .5 ? "#E2D8C2" : "#CDBFA2", .5 + rand() * .4]);   // カビの粉：白すぎず、茶色になじむ色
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
})();

/* ---- 香り：根元がとがり、上でもくもくふくらむ吹き出しの形（2026/12/6 ラフをもとに決定） ----
   根元(0,0)。下は左へふくらみ、くびれて、上は右へ傾く。左右のふちのふくらみは互い違い。
   色は css の --art-aroma。Illustrator で直すための書き出し：design/illust/05_kaori.svg（根元が (100,290)）
   ※ AROMA_D（入り抜きの線）は線の案を比べたときのもの。いまは AROMA_FILL_D（塗り）を使う */
let AROMA_FILL_D = "";
const AROMA_D = (() => {
  const H = 270, W = 54, N = 140;
  const prof = t => Math.pow(t, 1.1) * Math.pow(1 - t, .4) * (1 - .25 * Math.exp(-Math.pow((t - .45) / .13, 2)));
  let pk = 0; for (let i = 0; i <= 200; i++) pk = Math.max(pk, prof(i / 200));
  const cx = t => .42 * H * t * t - 26 * Math.sin(Math.PI * t);
  const ramp = t => Math.min(1, Math.max(0, (t - .15) / .2));
  const bump = (t, ph) => 1 + .4 * ramp(t) * (Math.pow(Math.abs(Math.sin(Math.PI * 2 * t + ph)), .8) - .5);
  const Lf = [], Rt = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, x = cx(t), y = -H * t;
    const dx = cx(Math.min(1, t + .005)) - cx(Math.max(0, t - .005)), dy = -H * .01;
    const n = Math.hypot(dx, dy), nx = -dy / n, ny = dx / n, w = W * prof(t) / pk;
    const wl = w * bump(t, 0), wr = w * bump(t, Math.PI / 2);
    Lf.push([x - nx * wl, y - ny * wl]); Rt.push([x + nx * wr, y + ny * wr]);
  }
  const loop = Lf.concat(Rt.reverse().slice(1));          // 根元 → 左 → てっぺん → 右 → 根元
  AROMA_FILL_D = "M" + loop.map(p => p.map(v => v.toFixed(1)).join(",")).join(" L") + "Z";   // 塗りで使うときの形
  const A = [], B = [], m = loop.length;
  for (let i = 0; i < m; i++) {
    const u = i / (m - 1);
    const w = 7 * (.25 + .75 * Math.pow(Math.sin(Math.PI * u), .6)) * (1 + .25 * Math.sin(u * Math.PI * 6));
    const a = loop[Math.max(0, i - 1)], b = loop[Math.min(m - 1, i + 1)];
    const ddx = b[0] - a[0], ddy = b[1] - a[1], k = Math.hypot(ddx, ddy) || 1;
    A.push([loop[i][0] - ddy / k * w / 2, loop[i][1] + ddx / k * w / 2]);
    B.push([loop[i][0] + ddy / k * w / 2, loop[i][1] - ddx / k * w / 2]);
  }
  return "M" + A.concat(B.reverse()).map(p => p.map(v => v.toFixed(1)).join(",")).join(" L") + "Z";
})();
/* 根元を (x,y) に置く。戻り値の g を GSAP で動かす（立ちのぼる・消える） */
function makeAroma(parent, x, y, s) {
  const g = el("g", { opacity: 0 }, parent);
  const inner = el("g", { transform: `translate(${x},${y}) scale(${s})` }, g);
  // 2026/12/6 決定：線ではなく、薄いベージュの塗り（背景と塊になじみ、主張しすぎない）
  el("path", { d: AROMA_FILL_D, class: "art-aroma" }, inner);
  return g;
}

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
  groundShadow(g, 310, 160, 290, 9);   // 影：塊の下の縁（枠の y≈163）のすぐ上
  const k = el("g", { transform: BLOCK_NORM }, g);
  const body = el("path", { d: SHAPE.body, fill: STAGES[stage].body }, k);
  const hl = el("path", { d: SHAPE.highlight, fill: STAGES[stage].hl }, k);
  const mottle = el("path", { d: SHAPE.body, fill: "#000", filter: "url(#f-mottle)", opacity: STAGES[stage].mottle }, k);
  // 木目のすじ（どの工程の色の上でも見える、明るい色。濃さはイラレのファイルのまま）
  const gr = el("g", { fill: "#E9B98F", opacity: .6 }, k);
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

/* ---- Illustrator の SVG をそのまま使う ----
   design/illust の SVG ファイルの中身を、下の ILLUST にそのまま貼ってある（書き出したままの文字列）。
   Illustrator で直したら、ファイルの中身を丸ごと貼りかえるだけで、ページの絵が変わる。
   レイヤー名（data-name）で部品を取り出す。.st0 などのクラスはファイルごとに意味が違うので、
   取り出すときに、そのファイルの <style> の中身を各図形に直接書きこむ（ページの css とぶつからない） */
function illustLayers(src) {
  const doc = new DOMParser().parseFromString(src, "image/svg+xml");
  const css = [...doc.querySelectorAll("style")].map(s => s.textContent).join("\n");
  const rules = [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)].map(m => ({
    cls: m[1].split(",").map(s => s.trim().replace(/^\./, "")), decl: m[2].replace(/\s+/g, " ").trim() }));
  doc.querySelectorAll("[class]").forEach(n => {
    const mine = n.getAttribute("class").split(/\s+/);
    const decl = rules.filter(r => r.cls.some(c => mine.includes(c))).map(r => r.decl).join(" ");
    n.setAttribute("style", decl + " " + (n.getAttribute("style") || ""));
    n.removeAttribute("class");
  });
  const layers = {};
  doc.querySelectorAll("svg > g[data-name]").forEach(g => { layers[g.getAttribute("data-name")] = document.importNode(g, true); });
  return layers;
}
const rectOf = n => { const r = n.querySelector("rect"); return { x: +r.getAttribute("x"), y: +r.getAttribute("y"), w: +r.getAttribute("width"), h: +r.getAttribute("height") }; };

const ILLUST = {
  // design/illust/03_fukuro.svg（パックの袋）
  fukuro: `<?xml version="1.0" encoding="UTF-8"?>
<svg id="_レイヤー_1" data-name="レイヤー_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 560 452">
  <!-- Generator: Adobe Illustrator 31.0.0, SVG Export Plug-In . SVG Version: 2.1.5 Build 84)  -->
  <defs>
    <style>
      .st0, .st1 {
        stroke: #7a6550;
      }

      .st0, .st1, .st2 {
        stroke-width: 3px;
      }

      .st0, .st2 {
        fill: none;
      }

      .st3 {
        fill: #3f3529;
        font-family: YuGothic-Regular, 'Yu Gothic';
        font-size: 30px;
        isolation: isolate;
        letter-spacing: 0em;
      }

      .st4 {
        fill: #8a6a4a;
      }

      .st1 {
        fill: #e9dfcb;
      }

      .st2 {
        stroke: #000;
        stroke-opacity: .1;
      }

      .st5 {
        fill: #cdb892;
      }
    </style>
  </defs>
  <g id="_袋" data-name="袋">
    <rect class="st5" x="20" y="60" width="520" height="352"/>
    <line class="st2" x1="46" y1="68" x2="46" y2="404"/>
    <line class="st2" x1="514" y1="68" x2="514" y2="404"/>
    <rect class="st0" x="20" y="60" width="520" height="352"/>
  </g>
  <g id="_窓" data-name="窓">
    <rect class="st1" x="56" y="88.3" width="449" height="313"/>
  </g>
  <g id="_ギザギザの口" data-name="ギザギザの口">
    <path class="st0" d="M20,60l26-20,26,20,26-20,26,20,26-20,26,20,26-20,26,20,26-20,26,20,26-20,26,20,26-20,26,20,26-20,26,20,26-20,26,20,26-20,26,20"/>
  </g>
  <g id="_口の帯_動く" data-name="口の帯_動く">
    <rect class="st4" x="20" y="12" width="520" height="28"/>
  </g>
  <g id="_文字" data-name="文字">
    <text class="st3" transform="translate(195 387.3)"><tspan x="0" y="0">かつおぶし</tspan></text>
  </g>
</svg>`,
  // design/illust/04_kezuriki.svg（削り器）
  kezuriki: `<?xml version="1.0" encoding="UTF-8"?>
<svg id="_レイヤー_1" data-name="レイヤー_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 880 300">
  <!-- Generator: Adobe Illustrator 31.0.0, SVG Export Plug-In . SVG Version: 2.1.5 Build 84)  -->
  <defs>
    <style>
      .st0 {
        fill: #7e5a38;
      }

      .st0, .st1, .st2 {
        stroke-width: 3px;
      }

      .st0, .st2 {
        stroke: #2e1e10;
      }

      .st3 {
        fill: #b9bec0;
      }

      .st4 {
        opacity: .2;
      }

      .st4, .st5 {
        isolation: isolate;
      }

      .st1 {
        stroke: #3a2716;
      }

      .st1, .st2 {
        fill: #6a4a2e;
      }

      .st6 {
        fill: #2a1c10;
      }

      .st5, .st7 {
        fill: none;
        stroke: #4e3420;
        stroke-width: 2px;
      }

      .st5, .st8 {
        opacity: .7;
      }

      .st9 {
        fill: #21150b;
      }

      .st7 {
        stroke-linecap: round;
      }

      .st10 {
        fill: #3a2716;
      }
    </style>
  </defs>
  <g id="_台" data-name="台">
    <rect class="st0" x="20" y="32" width="840" height="44"/>
  </g>
  <g id="_箱" data-name="箱">
    <rect class="st2" x="20" y="76" width="840" height="200"/>
    <rect class="st4" x="20" y="76" width="840" height="12"/>
  </g>
  <g id="_木目" data-name="木目" class="st8">
    <path class="st7" d="M40,117c200-8,400,4,800-4"/>
    <path class="st7" d="M40,153c240-6,460,6,800-2"/>
    <path class="st7" d="M40,268c220-6,440,6,800-2"/>
    <path class="st7" d="M60,56c230-4,500,6,760-2"/>
  </g>
  <g id="_刃の口" data-name="刃の口">
    <rect class="st6" x="418" y="37" width="134" height="7"/>
    <rect class="st3" x="420" y="41" width="130" height="3"/>
  </g>
  <g id="_引き出しの中" data-name="引き出しの中">
    <rect class="st9" x="68" y="182" width="744" height="76"/>
  </g>
  <g id="_引き出し_動く" data-name="引き出し_動く">
    <rect class="st1" x="60" y="182" width="760" height="76"/>
    <path class="st5" d="M80,222c200-6,420,6,720-2"/>
    <circle class="st10" cx="440" cy="220" r="10"/>
  </g>
</svg>`,
};

/* ---- パックの袋：袋の本体の中心(cx,cy)、幅w・高さh ----
   絵は design/illust/03_fukuro.svg をそのまま使う（袋の本体 520×352 を w×h に合わせて伸ばす）
   重なり順：袋 → 窓の地 → 中身（g.inside：窓の形で切り抜く）→ フィルムの薄い膜 → 窓の枠 → 文字
   袋の上には、ギザギザの口（g.mouth）と口の帯（g.band：あとから出せるよう別に返す）
   削り節は g.inside に入れると、袋の中に収まって見える */
let bagCount = 0;
function makeBag(parent, cx, cy, w, h, label = true) {
  const L = illustLayers(ILLUST.fukuro);
  const B = rectOf(L["袋"]), W = rectOf(L["窓"]);
  const sx = w / B.w, sy = h / B.h, x = cx - w / 2, y = cy - h / 2;
  const T = `translate(${x - B.x * sx},${y - B.y * sy}) scale(${sx},${sy})`;   // ファイルの座標 → ページの座標
  const P = (px, py) => [x + (px - B.x) * sx, y + (py - B.y) * sy];
  const g = el("g", { "data-part": "bag" }, parent);
  groundShadow(g, cx, cy + h / 2 + 6, w * .52, Math.max(6, h * .045));
  // 袋（ざらつきをかける）。色はテーマで変わるので css の --art-bag
  const m = el("g", { filter: "url(#f-matte)", transform: T }, g);
  m.appendChild(L["袋"]);
  const bagRect = L["袋"].querySelector("rect");
  bagRect.classList.add("art-bag");
  bagRect.style.fill = "";   // 色は css（テーマで変わる）にまかせる
  m.appendChild(L["ギザギザの口"]);
  g.mouth = L["ギザギザの口"];
  g.band = el("g", { transform: T }, g);
  g.band.appendChild(L["口の帯_動く"]);
  // 窓の地（枠の線は、中身の上にあとで描く）
  const win = el("g", { transform: T }, g);
  win.appendChild(L["窓"]);
  const winRect = L["窓"].querySelector("rect");
  winRect.classList.add("art-bag-window");
  const frame = winRect.cloneNode();
  winRect.style.stroke = "none";
  winRect.style.fill = "";   // 色は css（テーマで変わる）にまかせる
  frame.classList.remove("art-bag-window");
  frame.style.fill = "none";
  // 中身：窓の中、文字より上だけに見える（文字にかからない）
  const [wx, wy] = P(W.x, W.y), ww = W.w * sx, wh = W.h * sy;
  const text = L["文字"].querySelector("text");
  const labelTop = label ? P(0, +text.getAttribute("transform").match(/[\d.]+\)$/)[0].slice(0, -1))[1] - 30 * sy : wy + wh;
  const clipId = "clip-bag-" + (++bagCount);
  el("rect", { x: wx, y: wy, width: ww, height: labelTop - wy }, el("clipPath", { id: clipId }, g));
  g.inside = el("g", { "clip-path": `url(#${clipId})` }, g);
  el("rect", { x: wx, y: wy, width: ww, height: wh, fill: COLORS.bagWindow, opacity: .22 }, g);   // フィルムの膜：中身を少しだけくもらせる
  el("g", { transform: T }, g).appendChild(frame);
  g.win = { x: wx, y: wy, w: ww, h: wh, labelTop };   // 中身を置ける範囲（文字より上）
  if (label) {
    // 文字：位置と大きさはファイルのまま。書体だけページの本文フォントにそろえる
    text.style.fontFamily = "";
    text.style.letterSpacing = "";
    text.classList.add("svg-small");
    el("g", { transform: T }, g).appendChild(L["文字"]);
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
  // 絵は design/illust/04_kezuriki.svg をそのまま使う（880×300）。ファイルの (440, y) がページの (C, y+340)
  const L = illustLayers(ILLUST.kezuriki);
  const T = `translate(${C - 440},340)`;
  const kz = el("g", { "data-part": "plane" }, parent);
  groundShadow(kz, C, 622, 450, 12);
  // 台・箱・木目（ざらつきをかける）
  const m = el("g", { filter: "url(#f-matte)", transform: T }, kz);
  ["台", "箱", "木目"].forEach(n => m.appendChild(L[n]));
  // 刃の口
  el("g", { transform: T }, kz).appendChild(L["刃の口"]);
  // 引き出しの中（前の板を引き出すと見える）：暗い箱の中に、たまった削り節
  const R = rectOf(L["引き出しの中"]), rx = C - 440 + R.x, ry = 340 + R.y;
  const clipId = "clip-drawer-" + C;
  el("rect", { x: rx, y: ry, width: R.w, height: R.h }, el("clipPath", { id: clipId }, kz));
  const inside = el("g", { "clip-path": `url(#${clipId})` }, kz);
  el("g", { transform: T }, inside).appendChild(L["引き出しの中"]);
  el("rect", { x: rx, y: ry, width: R.w, height: 10, fill: "#000", opacity: .35 }, inside);   // 奥の影
  const r = makeRandom(5);
  for (let i = 0; i < 30; i++) makeFlake(inside, rx + 42 + r() * (R.w - 84), ry + 18 + r() * 22, r() * 360, .55 + r() * .25, i);
  // 引き出しの前の板とつまみ（GSAP で手前に引き出す）
  const drawer = el("g", { "data-part": "drawer" }, kz);
  el("g", { filter: "url(#f-matte)", transform: T }, drawer).appendChild(L["引き出し_動く"]);
  kz.drawer = drawer;
  return kz;
}
