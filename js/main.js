/* =========================================================
   かつお節のWebページ：アニメーション
   セクションごとに関数を分ける
   ========================================================= */

gsap.registerPlugin(ScrollTrigger);

/* ---------- 共通：見出しをふわっと出す（動作確認用） ---------- */
function fadeInTitle(sectionId) {
  const title = document.querySelector(`#${sectionId} .section__title`);
  if (!title) return;

  gsap.from(title, {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: title,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });
}

/* ---------- A ファーストビュー ---------- */
function initFv() {
  fadeInTitle("fv");
}

/* ---------- B 問い ---------- */
function initQuestion() {
  fadeInTitle("question");
}

/* ---------- C 解説① ---------- */
function initExplain1() {
  fadeInTitle("explain-1");
}

/* ---------- C 解説② ---------- */
function initExplain2() {
  fadeInTitle("explain-2");
}

/* ---------- C 締め ---------- */
function initEnding() {
  fadeInTitle("ending");
}

/* ---------- 出典 ---------- */
function initSources() {
  fadeInTitle("sources");
}

/* ---------- 実行 ---------- */
initFv();
initQuestion();
initExplain1();
initExplain2();
initEnding();
initSources();
