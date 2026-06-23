/* =========================================================
   総務のコンビ・ニ 共通スクリプト
   - ハンバーガーメニューの開閉
   - ヘッダーのスクロール影
   - スクロールフェードイン（IntersectionObserver）
   ========================================================= */

(function () {
  'use strict';

  /* ---------- ハンバーガーメニュー ---------- */
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  // アイコンを menu / x で描画し直す
  // （feather.replace() 実行後は <i> が <svg> に変換されるため、
  //   毎回 <i data-feather> を再挿入してから replace する）
  var setToggleIcon = function (name) {
    navToggle.innerHTML = '<i data-feather="' + name + '"></i>';
    if (window.feather) {
      window.feather.replace();
    }
  };

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      setToggleIcon(isOpen ? 'x' : 'menu');
    });

    // ナビ内リンクをタップしたらメニューを閉じる（スマホ用）
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (nav.classList.contains('is-open')) {
          nav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
          setToggleIcon('menu');
        }
      });
    });
  }

  /* ---------- ヘッダーのスクロール影 ---------- */
  var header = document.getElementById('header');

  if (header) {
    var updateHeaderShadow = function () {
      if (window.scrollY > 10) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    updateHeaderShadow();
    window.addEventListener('scroll', updateHeaderShadow, { passive: true });
  }

  /* ---------- 追従CTA（全ページ自動挿入） ---------- */
  (function injectFloatingCta() {
    if (document.querySelector('.floating-cta')) {
      return;
    }
    var inColumn = location.pathname.indexOf('/column/') !== -1;
    var contactPath = inColumn ? '../contact.html' : 'contact.html';
    var bar = document.createElement('div');
    bar.className = 'floating-cta';
    bar.innerHTML =
      '<a href="tel:0742-71-5191" class="floating-cta__btn floating-cta__btn--tel" aria-label="電話で相談">' +
        '<i data-feather="phone"></i><span>電話で相談</span></a>' +
      '<a href="https://line.me/R/ti/p/%40698wswxd" class="floating-cta__btn floating-cta__btn--line" target="_blank" rel="noopener" aria-label="LINEで相談">' +
        '<i data-feather="message-circle"></i><span>LINEで相談</span></a>' +
      '<a href="' + contactPath + '" class="floating-cta__btn floating-cta__btn--form" aria-label="無料相談フォーム">' +
        '<i data-feather="edit-3"></i><span>無料相談</span></a>';
    document.body.appendChild(bar);
    if (window.feather) {
      window.feather.replace();
    }
  })();

  /* ---------- スクロールフェードイン ---------- */
  var fadeEls = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window && fadeEls.length > 0) {
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // IntersectionObserver 非対応環境ではそのまま表示
    fadeEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
