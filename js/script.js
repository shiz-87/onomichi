// ==========================================
// ドロワーメニューの開閉操作
// ==========================================

// 1. アイコンクリックでの開閉
jQuery("#js-drawer-icon").on("click", function () {
  jQuery(this).toggleClass("is-checked");
  jQuery("#js-drawer").slideToggle();
  jQuery("body").toggleClass("is-fixed");
});

// 2. ドロワー内のリンクをクリックしたら閉じる
jQuery('#js-drawer a[href^="#"]').on("click", function (e) {
  jQuery("#js-drawer-icon").removeClass("is-checked");
  jQuery("#js-drawer").slideUp();
  jQuery("body").removeClass("is-fixed");
});

// 3. リサイズ時の処理（900px以上になったら状態をリセット）
jQuery(window).on("resize", function () {
  if (window.innerWidth >= 900) {
    jQuery("#js-drawer-icon").removeClass("is-checked");
    jQuery("#js-drawer").slideUp();
    jQuery("body").removeClass("is-fixed");
  }
});

// ==========================================
// AboutセクションのSwiper
// ==========================================

const aboutSwiper = new Swiper(".about-swiper", {
  loop: true,
  width: 100,
  spaceBetween: 10,
  speed: 3000, // スライド切り替えスピード

  // 自動再生
  autoplay: {
    delay: 0, // 自動再生までの待機時間
  },

  breakpoints: {
    // 900px以上の場合
    900: {
      width: 200,
      spaceBetween: 20,
    },
  },

  // 仮想スライド
  virtual: {
    enabled: true, // 仮想スライドを有効にする
    addSlidesAfter: 10, // 追加するスライド数
  },
});

// ==========================================
// Prizesセクションのモーダル制御
// ==========================================

// モーダルを開く処理
jQuery(".js-modal-open").on("click", function (e) {
  e.preventDefault();

  const $dlg = jQuery(jQuery(this).data("dialog")); // $("#prize-modal-1")
  if (!$dlg.length) return; // 対象のモーダルが存在しない場合は処理を中断
  $dlg[0].showModal(); // ← jQueryオブジェクトではなく“生DOM”に対して呼ぶ
});

// モーダルを閉じる処理（「閉じる」ボタン）
jQuery(".js-modal-close").on("click", function (e) {
  e.preventDefault();

  const $dlg = jQuery(jQuery(this).data("dialog")); // $("#prize-modal-1")
  if (!$dlg.length) return;
  $dlg[0].close(); // ← jQueryオブジェクトではなく“生DOM”に対して呼ぶ
});

// モーダルを閉じる処理（モーダルの背景（backdrop）をクリックした時）
jQuery(".prizes-modal").on("click", function (e) {
  // クリックされた要素がダイアログ自身（＝背景部分）であるか判定
  if (e.target === this) {
    this.close();
  }
});

// ==========================================
// SpotsセクションのSwiper
// ==========================================

const spotsSwiper = new Swiper(".spots__swiper", {
  loop: true,
  spaceBetween: 16,
  slidesPerView: 1.52,
  centeredSlides: true,

  navigation: {
    nextEl: ".spots__next",
    prevEl: ".spots__prev",
  },

  breakpoints: {
    600: {
      slidesPerView: 2.3,
    },

    900: {
      spaceBetween: 32,
      slidesPerView: 2.5,
      centeredSlides: false,
    },

    1200: {
      spaceBetween: 32,
      slidesPerView: 3.22,
      centeredSlides: false,
    },
  },
});

// ==========================================
// Q&Aセクションのアコーディオン
// ==========================================

jQuery(".js-accordion").on("click", function (e) {
  e.preventDefault();

  jQuery(this).parent().toggleClass("is-open");
  jQuery(this).next().slideToggle();
});

// ==========================================
// トップへ戻るボタンの表示・非表示・動作
// ==========================================

jQuery(window).on("scroll", function () {
  if (jQuery(this).scrollTop() > 300) {
    jQuery("#js-pagetop-btn").fadeIn(300);
  } else {
    jQuery("#js-pagetop-btn").fadeOut(300);
  }
});

// トップへ戻るボタンをクリックしたときの挙動
jQuery("#js-pagetop-btn").on("click", function () {
  $("html, body").animate({ scrollTop: 0 }, 500);
});

// ==========================================
// 送信完了アラート
// ==========================================

const form = document.querySelector(".contact__form");
form.addEventListener("submit", (e) => {
  if (form.checkValidity()) alert("送信完了");
});
