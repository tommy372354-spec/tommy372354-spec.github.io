// 워크플로우 노트 — 최소 자바스크립트
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // 목차 링크를 부드럽게 이동 (헤더 높이 보정은 CSS scroll-margin으로 처리)
  document.querySelectorAll('.toc a').forEach(function (a) {
    a.addEventListener('click', function () {
      if (nav) { nav.classList.remove('open'); }
    });
  });
})();
