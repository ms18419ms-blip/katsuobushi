/* =========================================================
   かつお節のWebページ：アニメーション（GSAP + ScrollTrigger）
   場面ごとに関数を分けている。形は js/parts.js
   ========================================================= */

gsap.registerPlugin(ScrollTrigger);

/* ---------- テーマ切り替え ----------
   和紙に決定（2026/12/3）。比べるために、キーボードの D で暗い背景に切り替えられるようにだけ残す */
function initTheme() {
  window.addEventListener("keydown", (e) => {
    if (e.key !== "d" && e.key !== "D") return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target instanceof Element && e.target.closest("input, textarea")) return;
    document.body.dataset.theme = document.body.dataset.theme === "dark" ? "washi" : "dark";
  });
}
initTheme();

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
  // 手前の大きい削り節をぼかす（奥行き）
  const defs = el("defs", {}, svg);
  const blur = el("filter", { id: "fv-blur", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
  el("feGaussianBlur", { stdDeviation: 4 }, blur);

  const block = makeBlock(svg, CX, CY, narrow ? .56 : 1, 2);
  gsap.set(block.outer, { opacity: 0, scale: .6, svgOrigin: `${CX} ${CY}` });

  const flakes = [];
  for (let i = 0; i < (narrow ? 40 : 72); i++) {
    const near = i % 10 === 0;               // 10枚に1枚は手前の大きい削り節
    const move = el("g", near ? { filter: "url(#fv-blur)", opacity: .45, class: "art-near" } : {}, svg);  // スクロールで動かす
    const float = el("g", {}, move);         // ふわふわ漂う
    makeFlake(float, 0, 0, rand() * 360, near ? 1.8 + rand() * .8 : .55 + rand() * .6, i);
    const x = X0 + rand() * (X1 - X0), y = 80 + rand() * 690;
    gsap.set(move, { x, y });
    gsap.to(float, { y: "+=" + (8 + rand() * 14), rotation: (rand() - .5) * 30, duration: 2 + rand() * 2, repeat: -1, yoyo: true, ease: "sine.inOut", delay: rand() * 2 });
    flakes.push(move);
  }

  const tl = pinTimeline("#fv", 1800);
  tl.to("#fv .scroll-hint", { opacity: 0, duration: .2 }, 0);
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
  // 大きさ .7。とがった先どうしが画面の中央（x=640）で当たる位置
  const QS = .7, QL = 640 - 300 * QS, QR = 640 + 300 * QS;
  const L = makeBlock(svg, QL, Y, QS, 2);
  const R = makeBlock(svg, QR, Y, QS, 2);
  gsap.set(R.outer.firstChild, { attr: { transform: `translate(${QR},${Y}) scale(${-QS},${QS}) translate(-310,-100)` } }); // 右は左右反転
  const burst = el("g", { class: "art-gold", stroke: "#D0703C", "stroke-width": 3, "stroke-linecap": "round", opacity: 0 }, svg);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    el("line", { x1: 640 + Math.cos(a) * 60, y1: Y + Math.sin(a) * 60, x2: 640 + Math.cos(a) * 120, y2: Y + Math.sin(a) * 120 }, burst);
  }

  const tl = pinTimeline("#question", 1800);
  tl.fromTo(L.outer, { x: -900 }, { x: 0, duration: 1, ease: "power2.in" }, 0)
    .fromTo(R.outer, { x: 900 }, { x: 0, duration: 1, ease: "power2.in" }, 0)
    // ぶつかる
    .fromTo(burst, { opacity: 0, scale: .5, svgOrigin: `640 ${Y}` }, { opacity: 1, scale: 1.2, duration: .25, ease: "power2.out" }, 1)
    .fromTo(".q__kan", { opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: .25, ease: "back.out(3)" }, 1)
    // ぶつかって、ゆっくり跳ね返る
    .to(L.outer, { x: -40, duration: .75, ease: "power2.out" }, 1)
    .to(R.outer, { x: 40, duration: .75, ease: "power2.out" }, 1)
    .to(burst, { opacity: 0, duration: .3 }, 1.35)
    // 問い
    .to("#question .q__text span", { opacity: 1, duration: .4, stagger: .4 }, 1.6)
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

  const nameL = svgText(svg, LX, 190, "生", "svg-name"), nameR = svgText(svg, RX, 190, "生", "svg-name");
  const subL = svgText(svg, LX, 225, "", "svg-sub"), subR = svgText(svg, RX, 225, "", "svg-sub");
  const L = makeBlock(svg, LX, Y, SC, 0, false);
  const R = makeBlock(svg, RX, Y, SC, 0, true);

  // パックの袋（塊と同じ高さ）
  const bag = makeBag(svg, LX, Y, 260, 176);
  el("path", { d: `M${LX - 130},${Y - 88} ` + "l13,-10 l13,10 ".repeat(10), fill: "none", stroke: COLORS.bagLine, "stroke-width": 1.5 }, bag);
  const seal = el("rect", { x: LX - 130, y: Y - 100, width: 260, height: 14, fill: COLORS.bagTop }, svg);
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
      const d = el("path", { d: SHAPE.drop, class: "art-drop", fill: COLORS.drop, opacity: 0 }, dropLayer);
      const x = cx + (rand() - .5) * 420, y0 = Y - 20 + (rand() - .5) * 20;
      gsap.set(d, { x, y: y0, scale: .8 + rand() * .6 });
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
  const pack = makeBag(P, C, 305, 460, 330);
  el("rect", { x: C - 230, y: 128, width: 460, height: 22, fill: COLORS.bagTop }, P);
  packFlakes(pack, 10, 7, .78);   // 袋の窓いっぱいに詰める（文字にはかからない）

  // 丸ごと（大きく）：本枯節 ＋ 削り器
  const W = el("g", {}, svg);
  const plane = makePlane(W, C);
  const B = makeBlock(W, C, 300, 1.35, 6, true);
  B.molds.forEach(m => m.setAttribute("opacity", 1));

  const flakeLayer = el("g", {}, svg), flakes = [];
  for (let i = 0; i < 20; i++) {
    const f = makeFlake(flakeLayer, 0, 0, rand() * 360, .75 + rand() * .25, i);
    gsap.set(f, { x: C + 40, y: 378, opacity: 0 });
    flakes.push(f);
  }
  const aroma = el("g", {}, svg), puffs = [];
  for (let i = 0; i < 40; i++) puffs.push(el("circle", { r: 14 + rand() * 24, fill: "url(#g-aroma)", opacity: 0 }, aroma));
  gsap.set([P, W], { opacity: 0 });

  const tl = pinTimeline(S, 5600);   // 切り替えをゆっくりにした分、スクロール量を増やす
  const pk = cap(S, "pack");
  // パック
  tl.fromTo(P, { opacity: 0, y: 40 }, { opacity: 1, y: 0 })
    .set(pk, { opacity: 1 })
    .from(pk.querySelectorAll("p"), { opacity: 0, y: 10, duration: .5, stagger: .5 })
    .to({}, { duration: 1 })
    // 切り替え：パックが左へはけて、丸ごとが右から入る
    // 切り替えはゆっくり（スクロールを多めに使う）。パックが出きる前から丸ごとが入りはじめる
    .to([P, pk], { opacity: 0, x: -260, duration: 1.6, ease: "power1.inOut" })
    .fromTo(W, { opacity: 0, x: 260 }, { opacity: 1, x: 0, duration: 1.6, ease: "power1.inOut" }, "-=.7")
    .to(cap(S, "whole"), { opacity: 1, duration: .5 })
    .to({}, { duration: .8 })
    .to(cap(S, "whole"), { opacity: 0, duration: .4 });

  // 4回削る：塊が前後に動くたびに、削り節がこぼれ、香りが立つ
  for (let s = 0; s < 4; s++) {
    const t = `k${s}`;
    tl.addLabel(t, "+=.2");
    tl.to(B.outer, { x: -160, duration: .6, ease: "power1.inOut" }, t)
      .to(B.outer, { x: 0, duration: .6, ease: "power1.inOut" }, `${t}+=.65`);
    // 削り節：刃の口から丸まって立ち上がり、刃のすき間から下の引き出しへ落ちていく
    flakes.slice(s * 5, s * 5 + 5).forEach((f, j) => {
      const at = .15 + j * .08;
      tl.to(f, { opacity: 1, duration: .1 }, `${t}+=${at}`)
        .to(f, { x: C + 40 + (j - 2) * 34, y: 300 - rand() * 60, rotation: "+=160", duration: .4, ease: "power1.out" }, `${t}+=${at + .05}`)
        .to(f, { x: C + 20 + rand() * 70, y: 384, rotation: "+=120", scale: .5, duration: .35, ease: "power1.in" }, `${t}+=${at + .45}`)
        .to(f, { opacity: 0, duration: .08 }, `${t}+=${at + .75}`);
    });
    puffs.slice(s * 10, s * 10 + 10).forEach((c, j) => {
      const at = `${t}+=${.1 + j * .06}`, x0 = C + (rand() - .5) * 700;
      tl.fromTo(c, { x: x0, y: 300 }, { x: x0 + (rand() - .5) * 160, y: 40 + rand() * 120, duration: 2.4, ease: "power1.out", immediateRender: false }, at)
        .to(c, { keyframes: [{ opacity: .5, duration: .4 }, { opacity: .5, duration: 1.2 }, { opacity: 0, duration: .8 }], ease: "none" }, at);
    });
  }
  // 削り終わり：引き出しが手前に開いて、たまった削り節が見える
  tl.to(plane.drawer, { y: 40, scale: 1.04, svgOrigin: `${C} 598`, duration: .9, ease: "power2.out" }, "+=.2");
  // 香りの字幕：1回目に削ったところで出す
  tl.to(cap(S, "aroma"), { opacity: 1, duration: .5 }, "k0+=.5").to({}, { duration: 1.4 });
}

/* =========================================================
   C 締め：答え → 最後のひと手間
   ========================================================= */
function initEnding() {
  const tl = pinTimeline("#ending", 1600);
  tl.to(".ending__line", { opacity: 1, duration: .5, stagger: .7 })
    .to({}, { duration: .8 });
}

/* ---------- 実行 ---------- */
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
