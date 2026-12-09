/* =========================================================
   かつお節のWebページ：アニメーション（GSAP + ScrollTrigger）
   場面ごとに関数を分けている。形は js/parts.js
   ========================================================= */

gsap.registerPlugin(ScrollTrigger);

/* 場面を画面に固定し、スクロール量と連動させるタイムライン（GSAP ①） */
function pinTimeline(selector, length) {
  return gsap.timeline({
    defaults: { ease: "none", duration: 1 },
    scrollTrigger: { trigger: selector, pin: true, start: "top top", end: "+=" + length, scrub: 0.6, anticipatePin: 1 },
  });
}
const cap = (sec, name) => document.querySelector(`${sec} [data-cap="${name}"]`);

/* =========================================================
   A ファーストビュー：ふわふわの削り節が集まって、塊になる
   ========================================================= */
function initFv() {
  const svg = document.querySelector("#fv .art");
  // タイトルは右に縦書き。絵は左側（中心 x=520）を使う
  const CX = 520, CY = 470;
  // スマホ：左側の絵の部分を画面いっぱいに映す
  const narrow = window.innerWidth < 700;
  // 削り節を置く範囲（右のタイトルにかからないように）
  const X0 = narrow ? 340 : 30, X1 = narrow ? 545 : 860;
  if (narrow) {
    svg.setAttribute("viewBox", "170 0 700 800");
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  }
  // 奥行きは5段階（2026/12/9 決定）：奥行きは「大きさ」で見せる。
  // 奥ほど小さく・薄く・少しぼけて・ゆっくり。手前ほど大きく・くっきり・よく揺れる（手前はぼかさない）
  // （奥 → 手前の順に描くので、重なりも奥行きどおりになる）
  const DEPTH = [
    { n: .22, size: [.28, .4],   blur: 1.2, op: .5,  sway: .5 },   // いちばん奥
    { n: .24, size: [.45, .62],  blur: .5,  op: .78, sway: .75 },
    { n: .32, size: [.7, 1],     blur: 0,   op: 1,   sway: 1 },
    { n: .08, size: [1.3, 1.65], blur: 0,   op: 1,   sway: 1.4 },
    { n: .05, size: [2, 2.6],    blur: 0,   op: 1,   sway: 1.8 },  // いちばん手前（数を絞って、重ならないように）
  ];
  const defs = el("defs", {}, svg);
  DEPTH.forEach((d, k) => {
    if (!d.blur) return;
    const f = el("filter", { id: `fv-blur${k}`, x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
    el("feGaussianBlur", { stdDeviation: d.blur }, f);
  });

  const block = makeBlock(svg, CX, CY, narrow ? .56 : 1, 2);
  gsap.set(block.outer, { opacity: 0, scale: .6, svgOrigin: `${CX} ${CY}` });

  const flakes = [], total = narrow ? 44 : 80;
  const bigPlaced = [];   // 手前の大きい削り節（重ならないよう、たがいに離して置く）
  let idx = 0;
  DEPTH.forEach((d, k) => {
    const count = Math.round(total * d.n);
    for (let c = 0; c < count; c++, idx++) {
      const attrs = {};
      if (d.blur) attrs.filter = `url(#fv-blur${k})`;
      if (d.op < 1) attrs.opacity = d.op;
      const move = el("g", attrs, svg);        // スクロールで動かす
      const float = el("g", {}, move);         // ふわふわ漂う
      const big = d.size[0] >= 1.3;
      // スマホは置ける幅がせまいので、手前の大きい削り節だけ少し小さくする
      const size = (d.size[0] + rand() * (d.size[1] - d.size[0])) * (narrow && big ? .6 : 1);
      makeFlake(float, 0, 0, rand() * 360, size, idx);
      let x = X0 + rand() * (X1 - X0), y = 80 + rand() * 690;
      if (big) {
        // 大きい削り節どうしは、大きさに合わせた距離だけ離す（入らなければ、いちばん離れた候補）
        let best = [x, y], bestGap = -1;
        for (let tries = 0; tries < 300; tries++) {
          const gap = Math.min(Infinity, ...bigPlaced.map(([px, py, ps]) => Math.hypot(px - x, py - y) - 48 * (ps + size)));
          if (gap > bestGap) { bestGap = gap; best = [x, y]; }
          if (gap >= 0) break;
          x = X0 + rand() * (X1 - X0); y = 80 + rand() * 690;
        }
        [x, y] = best;
        bigPlaced.push([x, y, size]);
      }
      gsap.set(move, { x, y });
      gsap.to(float, { y: "+=" + (8 + rand() * 14) * d.sway, rotation: (rand() - .5) * 30, duration: (2 + rand() * 2) / Math.sqrt(d.sway), repeat: -1, yoyo: true, ease: "sine.inOut", delay: rand() * 2 });
      flakes.push(move);
    }
  });

  const tl = pinTimeline("#fv", 1800);
  flakes.forEach((f, i) => {
    tl.to(f, { x: CX - (narrow ? 160 : 270) + rand() * (narrow ? 320 : 540), y: CY - 30 + rand() * 60, scale: .4, duration: 1.4, ease: "power2.in" }, i * .01)
      .to(f, { opacity: 0, duration: .3 }, 1.2 + i * .01);
  });
  tl.to(block.outer, { opacity: 1, scale: 1, duration: .6 }, 1.25)
    .to(".fv__cap", { opacity: 1, duration: .4 }, 1.9)
    .to({}, { duration: .6 });
}

/* =========================================================
   B 問い：塊が2本ぶつかって「カンッ」→ 問い
   ========================================================= */
function initQuestion() {
  const svg = document.querySelector("#question .art");
  const Y = 400;
  // 大きさ .7。最初のプロトタイプと同じく、斜めに傾いた2本が回りこんで、とがった先どうしで当たる
  const QS = .7, D = 300 * QS, QL = 640 - D, QR = 640 + D;
  const HIT = 12;                                   // 当たる瞬間の傾き（度）。先が少し上がった「∧」の形で当たる
  const rad = HIT * Math.PI / 180;
  const hitX = D * (1 - Math.cos(rad));             // 傾いた分だけ寄せて、先どうしを中央で合わせる
  const hitY = Y - D * Math.sin(rad);               // 先が当たる高さ
  const L = makeBlock(svg, QL, Y, QS, 2);
  const R = makeBlock(svg, QR, Y, QS, 2);
  gsap.set(R.outer.firstChild, { attr: { transform: `translate(${QR},${Y}) scale(${-QS},${QS}) translate(-310,-100)` } }); // 右は左右反転
  gsap.set(L.outer, { svgOrigin: `${QL} ${Y}` });  // それぞれ自分の真ん中を軸に回る
  gsap.set(R.outer, { svgOrigin: `${QR} ${Y}` });
  // 火花の線（Illustrator 用の書き出し：design/illust/07_hibana.svg）
  const burst = el("g", { class: "art-gold", stroke: "#D0703C", "stroke-width": 3, "stroke-linecap": "round", opacity: 0 }, svg);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    el("line", { x1: 640 + Math.cos(a) * 60, y1: hitY + Math.sin(a) * 60, x2: 640 + Math.cos(a) * 120, y2: hitY + Math.sin(a) * 120 }, burst);
  }

  const tl = pinTimeline("#question", 1800);
  // 大きく傾いた状態で外から入り、回りながら起き上がって、先どうしがぶつかる
  tl.fromTo(L.outer, { x: -900, rotation: -35 }, { x: hitX, rotation: -HIT, duration: 1, ease: "power2.in" }, 0)
    .fromTo(R.outer, { x: 900, rotation: 35 }, { x: -hitX, rotation: HIT, duration: 1, ease: "power2.in" }, 0)
    // ぶつかる：火花・「カンッ」・画面が小さく揺れる
    .fromTo(burst, { opacity: 0, scale: .5, svgOrigin: `640 ${hitY}` }, { opacity: 1, scale: 1.2, duration: .25, ease: "power2.out" }, 1)
    .fromTo(".q__kan", { opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: .25, ease: "back.out(3)" }, 1)
    .to(svg, { keyframes: { x: [10, -8, 6, -4, 2, 0] }, duration: .3 }, 1)
    // 当たった勢いで、さらに傾きながら、ゆっくり跳ね返る
    .to(L.outer, { x: -40, rotation: -20, duration: .75, ease: "power2.out" }, 1)
    .to(R.outer, { x: 40, rotation: 20, duration: .75, ease: "power2.out" }, 1)
    .to(burst, { opacity: 0, duration: .3 }, 1.35)
    // 問い
    .to("#question .q__text > span", { opacity: 1, duration: .4, stagger: .4 }, 1.6)
    .to({}, { duration: .8 });
}

/* =========================================================
   C 解説①：作るまでの手間（左右で比べる）
   燻すまでは同じ → 左はパックへ、右はカビ付けを重ねる
   ========================================================= */
function initExplain1() {
  const S = "#explain-1";
  const svg = document.querySelector(`${S} .art`);
  // 絵は画面の上下まん中寄りに置く（上に寄ると下半分が空くため）
  const LX = 360, RX = 920, Y = 370, SC = .82;
  // スマホ：左右の絵の部分だけを大きく映す
  if (window.innerWidth < 700) svg.setAttribute("viewBox", "90 140 1100 540");

  // 左だけ・右だけの字幕を、上の工程名（LX / RX）の真下にそろえる。
  // 絵は画面の縦横比で左右の位置が変わるので、css の % ではなく、絵の座標から計算する（スマホは css のまま中央）
  function alignSideCaps() {
    const sideCaps = [[cap(S, "shave"), LX], [cap(S, "mold"), RX]];
    if (window.innerWidth < 700) { sideCaps.forEach(([c]) => c.style.left = ""); return; }
    const m = svg.getScreenCTM(), left = svg.closest("section").getBoundingClientRect().left;
    sideCaps.forEach(([c, x]) => c.style.left = (m.a * x + m.e - left) + "px");
  }
  alignSideCaps();
  ScrollTrigger.addEventListener("refresh", alignSideCaps);

  const nameL = svgText(svg, LX, 190, "生", "svg-name"), nameR = svgText(svg, RX, 190, "生", "svg-name");
  const subL = svgText(svg, LX, 225, "", "svg-sub"), subR = svgText(svg, RX, 225, "", "svg-sub");
  const L = makeBlock(svg, LX, Y, SC, 0, false);
  const R = makeBlock(svg, RX, Y, SC, 0, true);

  // パックの袋（塊と同じ高さ）
  // 袋・ギザギザの口・口の帯は design/illust/03_fukuro.svg のまま。帯（seal）は最後に閉じるときに出す
  const bag = makeBag(svg, LX, Y, 260, 176);
  const seal = bag.band;
  gsap.set([bag, seal], { opacity: 0 });
  // 削り節（塊がほどけて、袋の口へ飛んでいく）
  const flakeLayer = el("g", {}, svg), flakes = [];
  for (let i = 0; i < 16; i++) {
    const f = makeFlake(flakeLayer, 0, 0, rand() * 360, .5 + rand() * .22, i);
    gsap.set(f, { x: LX - 200 + i * 26, y: Y - 10 + (i % 3) * 10, opacity: 0 });
    flakes.push(f);
  }
  // 袋の中の削り節（窓の形で切り抜いてあるので、袋の中に収まって見える。文字にはかからない）
  const fill = packFlakes(bag, 7, 5, .48);
  fill.forEach(f => gsap.set(f, { y: "-=" + bag.win.h }));   // はじめは窓の上（見えない）にいて、落ちてくる
  // 水のしずく
  const dropLayer = el("g", {}, svg);

  const tl = pinTimeline(S, 5600);
  const marks = [];
  const mark = label => marks.push([tl.duration(), label]);
  function drops(cx, n, at) {
    for (let k = 0; k < n; k++) {
      const d = el("g", { opacity: 0 }, dropLayer);
      el("path", { d: SHAPE.drop, class: "art-drop", fill: COLORS.drop, filter: "url(#f-matte)" }, d);
      el("path", { d: SHAPE.dropHl, fill: "#F4F1EA", opacity: .9 }, d);
      const x = cx + (rand() - .5) * 420, y0 = Y - 20 + (rand() - .5) * 20;
      gsap.set(d, { x, y: y0, scale: (.8 + rand() * .6) * .7, rotation: (rand() - .5) * 24 });   // 形が大きくなった分 .7 倍
      tl.to(d, { opacity: .85, duration: .15 }, `${at}+=${k * .06}`)
        .to(d, { y: y0 - 90 - rand() * 60, x: `+=${(rand() - .5) * 40}`, duration: .9, ease: "power1.out" }, `${at}+=${k * .06}`)
        .to(d, { opacity: 0, duration: .35 }, `${at}+=${k * .06 + .6}`);
    }
  }

  // 生 → 煮る → 燻す：左右いっしょに変わり、縮む
  mark({ l: 0, r: 0 });
  tl.to({}, { duration: .5 });
  for (let i = 1; i <= 2; i++) {
    mark({ l: i, r: i });
    const sc = [1, .95, .9][i];   // 水分が抜けて少し縮む（縮みすぎないように）
    tl.addLabel("s" + i)
      .to([L.body, R.body], { attr: { fill: STAGES[i].body } })
      .to([L.hl, R.hl], { attr: { fill: STAGES[i].hl } }, "<")
      .to([L.mottle, R.mottle], { attr: { opacity: STAGES[i].mottle } }, "<")   // 燻すと色むらが出る
      .to(L.outer, { scale: sc, svgOrigin: `${LX} ${Y}` }, "<")
      .to(R.outer, { scale: sc, svgOrigin: `${RX} ${Y}` }, "<");
    if (i === 2) { drops(LX, 9, "s2"); drops(RX, 9, "s2"); }
  }
  tl.to(cap(S, "same"), { opacity: 1, duration: .4 }).to({}, { duration: .5 }).to(cap(S, "same"), { opacity: 0, duration: .3 })
    .to(cap(S, "ara"), { opacity: 1, duration: .4 }).to({}, { duration: .8 }).to(cap(S, "ara"), { opacity: 0, duration: .3 });

  // 分かれる：左は削られてパックへ、右はカビ付け一番
  mark({ l: "shave", r: 3 });
  tl.addLabel("split")
    .to(cap(S, "shave"), { opacity: 1, duration: .3 }, "split")
    .to(R.body, { attr: { fill: STAGES[3].body }, duration: 2.4 }, "split")
    .to(R.hl, { attr: { fill: STAGES[3].hl }, duration: 2.4 }, "split")
    .to(R.molds[0], { opacity: 1, duration: 2.4 }, "split")
    .to(R.outer, { scale: .88, svgOrigin: `${RX} ${Y}`, duration: 2.4 }, "split");
  flakes.forEach((f, i) => {
    tl.to(f, { opacity: 1, duration: .25 }, `split+=${.1 + i * .03}`)
      .to(f, { x: `+=${(rand() - .5) * 120}`, y: `-=${40 + rand() * 70}`, rotation: "+=90", duration: .6, ease: "power1.out" }, `split+=${.35 + i * .02}`)
      // 袋の口へ飛びこんで、見えなくなる
      .to(f, { x: LX - 90 + (i % 8) * 26, y: Y - 92, rotation: "+=60", duration: .5, ease: "power2.in" }, `split+=${1.1 + i * .015}`)
      .to(f, { opacity: 0, duration: .1 }, `split+=${1.5 + i * .015}`);
  });
  // 袋の中：口から入った削り節が、窓の中に落ちてたまる
  fill.forEach((f, i) => tl.to(f, { y: "+=" + bag.win.h, duration: .5, ease: "power2.in" }, `split+=${1.45 + (i % 12) * .03}`));
  tl.to(L.outer, { opacity: 0, duration: .5 }, "split+=.2")
    .to(bag, { opacity: 1, duration: .4 }, "split+=.9")
    .to(seal, { opacity: 1, duration: .3 }, "split+=2.0")
    .to(cap(S, "shave"), { opacity: 0, duration: .3 }, "split+=2.1")
    .to(cap(S, "mold"), { opacity: 1, duration: .3 }, "split+=2.4");
  drops(RX, 6, "split");
  mark({ l: "pack", r: 3 });

  // 右だけ、カビ付けを続ける（左はパックのまま待っている）
  for (let i = 4; i <= 6; i++) {
    mark({ l: "pack", r: i });
    tl.addLabel("k" + i);
    drops(RX, [0, 0, 0, 0, 5, 4, 2][i], "k" + i);
    tl.to(R.body, { attr: { fill: STAGES[i].body }, duration: 1.2 })
      .to(R.hl, { attr: { fill: STAGES[i].hl }, duration: 1.2 }, "<")
      .to(R.molds[i - 3], { opacity: 1, duration: 1.2 }, "<")
      .to(R.outer, { scale: [0, 0, 0, 0, .86, .84, .82][i], svgOrigin: `${RX} ${Y}`, duration: 1.2 }, "<");
  }
  mark({ l: "pack", r: "done" });
  const end = cap(S, "end");
  tl.to(cap(S, "mold"), { opacity: 0, duration: .3 })
    .set(end, { opacity: 1 })
    .from(end.querySelectorAll("p"), { opacity: 0, duration: .5, stagger: .8 })
    .to({}, { duration: 1.2 });

  // 上の工程名：スクロール位置から決める（戻しても合う）
  const LNAME = { shave: ["削る", "機械で削って、袋へ"], pack: ["パック", ""] };
  const RNAME = { done: ["本枯節", ""] };
  tl.eventCallback("onUpdate", () => {
    const t = tl.time();
    let m = marks[0][1];
    for (const [mt, lab] of marks) if (t >= mt - .001) m = lab;
    if (typeof m.l === "number") { nameL.textContent = STAGES[m.l].name; subL.textContent = ""; }
    else { nameL.textContent = LNAME[m.l][0]; subL.textContent = LNAME[m.l][1]; }
    if (typeof m.r === "number") { nameR.textContent = STAGES[m.r].name; subR.textContent = ""; }
    else { nameR.textContent = RNAME[m.r][0]; subR.textContent = RNAME[m.r][1]; }
  });
}

/* =========================================================
   C 解説②：食べる前のひと手間（1つずつ大きく）
   パック → 丸ごとに切り替え（GSAP ② レイヤー切替）→ 削ると香りが立つ
   ========================================================= */
function initExplain2() {
  const S = "#explain-2";
  const svg = document.querySelector(`${S} .art`);
  const C = 640;

  // パック（大きく）
  const P = el("g", {}, svg);
  const pack = makeBag(P, C, 305, 460, 330);   // 口の帯まで design/illust/03_fukuro.svg のまま
  packFlakes(pack, 10, 7, .78);   // 袋の窓いっぱいに詰める（文字にはかからない）
  // 開けると、口から削り節が出てくる（少しのスクロールで、すぐ使える）
  const BAG_TOP = 305 - 330 / 2, packOut = [];
  for (let i = 0; i < 16; i++) {
    const f = makeFlake(P, 0, 0, rand() * 360, .55 + rand() * .2, i);
    gsap.set(f, { x: C + (rand() - .5) * 300, y: BAG_TOP + 14, opacity: 0 });
    packOut.push(f);
  }

  // 丸ごと（大きく）：本枯節 ＋ 削り器
  const W = el("g", {}, svg);
  const plane = makePlane(W, C);
  const B = makeBlock(W, C, 286, 1.35, 6, true);   // 塊の下の縁が、台の上（y=372）にちょうど乗る高さ
  B.molds.forEach(m => m.setAttribute("opacity", 1));
  W.appendChild(plane.blade);   // 刃は台の上にはみ出しているので、塊より手前に描く

  // 手間：パックは少しのスクロールで開くが、丸ごとは動きにくい（たくさんスクロールしても少ししか進まない）
  // 削るのは4回。1回の押し出しに PUSH（約1300px）かかり、はじめほど重い
  const STROKES = 4, PUSH = 3.2, BACK = .9;
  const flakeLayer = el("g", {}, svg), flakes = [];
  for (let i = 0; i < STROKES * 5; i++) {
    const f = makeFlake(flakeLayer, 0, 0, rand() * 360, .75 + rand() * .25, i);
    gsap.set(f, { x: C + 40, y: 378, opacity: 0 });
    flakes.push(f);
  }
  // 香り：1回削るごとに、3つ（同じ向き・真ん中が大きい）が塊から立ちのぼる
  // 根元は塊の上面のカーブに合わせる。字幕にかからない大きさ
  const AROMA_AT = [[-90, 216, .21], [0, 210, .28], [90, 216, .19]];
  const aromaLayer = el("g", {}, svg), aromas = [];
  for (let s = 0; s < STROKES; s++) {
    AROMA_AT.forEach(([dx, y, sc]) => {
      const x = C + dx + (rand() - .5) * 24;
      aromas.push({ g: makeAroma(aromaLayer, x, y, sc), x, y });
    });
  }
  gsap.set([P, W], { opacity: 0 });

  // スクロール量：1 の長さ ≒ 400px。パックを開くのは約1（400px）、丸ごとを削るのは約17（7000px）
  const tl = pinTimeline(S, 10000);
  const pk = cap(S, "pack");
  // パック：出てきて、すぐ開く。帯がはがれて、口から削り節が出てくる
  tl.fromTo(P, { opacity: 0, y: 40 }, { opacity: 1, y: 0 })
    .set(pk, { opacity: 1 })
    .from(pk.querySelectorAll("p"), { opacity: 0, y: 10, duration: .5 })
    .addLabel("open", "+=.1")
    .to(pack.band, { y: -70, x: 90, rotation: 14, svgOrigin: `${C + 230} ${BAG_TOP}`, opacity: 0, duration: .4, ease: "power2.in" }, "open");
  packOut.forEach((f, j) => {
    const a = (j / (packOut.length - 1) - .5) * 1.9;   // 口から扇のように広がる
    tl.to(f, { opacity: 1, duration: .08 }, `open+=${.25 + j * .02}`)
      .to(f, { x: C + Math.sin(a) * (170 + rand() * 90), y: BAG_TOP - 18 - Math.cos(a) * (18 + rand() * 32), rotation: "+=" + (120 + rand() * 120), duration: .55, ease: "power2.out" }, `open+=${.25 + j * .02}`);
  });
  tl.to({}, { duration: .8 })
    // 切り替え：パックが左へはけて、丸ごとが右から入る
    // 切り替えはゆっくり（スクロールを多めに使う）。パックが出きる前から丸ごとが入りはじめる
    .to([P, pk], { opacity: 0, x: -260, duration: 1.6, ease: "power1.inOut" })
    .fromTo(W, { opacity: 0, x: 260 }, { opacity: 1, x: 0, duration: 1.6, ease: "power1.inOut" }, "-=.7")
    .to(cap(S, "whole"), { opacity: 1, duration: .5 })
    .to({}, { duration: .8 })
    .to(cap(S, "whole"), { opacity: 0, duration: .4 });

  // 削る：塊がじわじわ押し出される（動きにくい）。押すあいだに削り節がこぼれ、香りが立つ。戻すのは軽い
  for (let s = 0; s < STROKES; s++) {
    const t = `k${s}`;
    tl.addLabel(t, "+=.2");
    tl.to(B.outer, { x: -160, duration: PUSH, ease: "power2.in" }, t)   // はじめは重く、ほとんど動かない
      .to(B.outer, { x: 0, duration: BACK, ease: "power1.inOut" }, `${t}+=${PUSH + .05}`);
    // 削り節：刃の口から丸まって立ち上がり、刃のすき間から下の引き出しへ落ちていく（押しの後半に出る）
    flakes.slice(s * 5, s * 5 + 5).forEach((f, j) => {
      const at = PUSH * .45 + j * PUSH * .1;
      tl.to(f, { opacity: 1, duration: .1 }, `${t}+=${at}`)
        .to(f, { x: C + 40 + (j - 2) * 34, y: 300 - rand() * 60, rotation: "+=160", duration: .6, ease: "power1.out" }, `${t}+=${at + .05}`)
        .to(f, { x: C + 20 + rand() * 70, y: 384, rotation: "+=120", scale: .5, duration: .5, ease: "power1.in" }, `${t}+=${at + .65}`)
        .to(f, { opacity: 0, duration: .1 }, `${t}+=${at + 1.1}`);
    });
    // 香り：根元から伸びるように少しだけ立ち、すぐ薄く消える（字幕にかからないよう、上まで漂わせない）
    aromas.slice(s * 3, s * 3 + 3).forEach(({ g, x, y }, j) => {
      const at = `${t}+=${PUSH * .5 + j * .2}`;
      tl.fromTo(g, { opacity: 0, y: 0, scale: .5, svgOrigin: `${x} ${y}` },
                   { opacity: .75, scale: 1, duration: .5, ease: "power2.out", immediateRender: false }, at)
        .to(g, { y: -8, duration: 1.3, ease: "power1.out" }, at)
        .to(g, { opacity: 0, duration: .5, ease: "power1.in" }, `${t}+=${PUSH * .5 + 1 + j * .2}`);
    });
  }
  // 削り終わり：引き出しが手前に開いて、たまった削り節が見える
  tl.to(plane.drawer, { y: 40, scale: 1.04, svgOrigin: `${C} 598`, duration: .9, ease: "power2.out" }, "+=.2");
  // 香りの字幕：1回目に削ったところで出す
  tl.to(cap(S, "aroma"), { opacity: 1, duration: .5 }, "k0+=.5").to({}, { duration: 1.4 });
}

/* =========================================================
   C 締め：答え → もう一歩だけ
   ========================================================= */
function initEnding() {
  const tl = pinTimeline("#ending", 1600);
  tl.to(".ending__line", { opacity: 1, duration: .5, stagger: .7 })
    .to({}, { duration: .8 });
}

/* ---------- 明朝の句読点を詰める ----------
   Zen Old Mincho は palt が効かず、「、」「。」が全角の箱のまま空いて大きく見える。
   見出し・字幕の句読点を <span class="punc"> で包み、CSS で少し小さくして右の空きを詰める */
function tightenPunct() {
  document.querySelectorAll(".chapter__title, .caption, .q__text, .ending__line, .fv__cap").forEach(root => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    // 明朝の文字だけ（Noto Sans JP の小さい字幕は、もともと詰まっているので触らない）
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (/[、。]/.test(n.nodeValue) && /Mincho/.test(getComputedStyle(n.parentElement).fontFamily)) nodes.push(n);
    }
    nodes.forEach(n => {
      const frag = document.createDocumentFragment();
      n.nodeValue.split(/([、。])/).forEach(s => {
        if (!s) return;
        if (s === "、" || s === "。") { const p = document.createElement("span"); p.className = "punc"; p.textContent = s; frag.appendChild(p); }
        else frag.appendChild(document.createTextNode(s));
      });
      n.replaceWith(frag);
    });
  });
  // 大きい明朝の一言は、行の終わりの「。」を外す（余韻を残す。2026/12/6 決定）。文の途中の「。」は残す
  document.querySelectorAll(".punc").forEach(p => {
    if (p.textContent !== "。") return;
    const block = p.closest("p, h2 > span, h2");
    const r = document.createRange();
    r.setStartAfter(p); r.setEnd(block, block.childNodes.length);
    if (!r.toString().trim()) p.remove();
  });
}

/* ---------- 実行 ---------- */
tightenPunct();
initFv();
initQuestion();
initExplain1();
initExplain2();
initEnding();

/* ---------- ロゴの柱：いま読んでいる章名に切り替える ---------- */
function initLogoLabel() {
  const label = document.querySelector(".logo__label");
  let current = label.textContent;
  const box = label.parentElement;
  const change = (text) => {
    if (text === current) return;
    current = text;
    // 出典は文字が下を流れてロゴと重なるので、ロゴの後ろを背景色でふさぐ
    document.querySelector(".logo").classList.toggle("logo--solid", text === "出典");
    gsap.killTweensOf(label);
    gsap.timeline()
      .to(label, { y: "-100%", opacity: 0, duration: .25, ease: "power2.in" })
      .add(() => { label.textContent = text; box.classList.toggle("is-empty", !text); })
      .fromTo(label, { y: "100%", opacity: 0 }, { y: "0%", opacity: text ? 1 : 0, duration: .35, ease: "power2.out" });
  };
  const secs = [...document.querySelectorAll("main section[data-label]")];
  secs.forEach((sec, i) => {
    ScrollTrigger.create({
      trigger: sec, start: "top 50%", end: "bottom 50%",
      onEnter: () => change(sec.dataset.label),
      onEnterBack: () => change(sec.dataset.label),
    });
  });
}
initLogoLabel();

// フォントが読み込まれたら位置を計算し直す
if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
