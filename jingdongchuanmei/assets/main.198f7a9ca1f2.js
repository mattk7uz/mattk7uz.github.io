
(function () {
  "use strict";

  // 移动端导航折叠
  var navToggle = document.getElementById("navToggle");
  var primaryNav = document.getElementById("primaryNav");

  function closeNav() {
    if (!primaryNav || !navToggle) return;
    primaryNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var open = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    primaryNav.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a") : null;
      if (a && window.innerWidth < 900) {
        closeNav();
      }
    });
  }

  // Toast 提示
  var toast = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  // 搜索与标签筛选
  var searchInput = document.getElementById("siteSearch");
  var chipsWrap = document.getElementById("chips");
  var resultNote = document.getElementById("resultNote");
  var resetBtn = document.getElementById("resetFilter");
  var cardsWrap = document.getElementById("cards");
  var cards = cardsWrap ? Array.prototype.slice.call(cardsWrap.querySelectorAll(".card")) : [];
  var activeTag = "all";

  function applyFilter() {
    var kw = (searchInput ? searchInput.value : "").trim().toLowerCase();
    var shown = 0;

    cards.forEach(function (card) {
      var tag = (card.getAttribute("data-tag") || "").toLowerCase();
      var key = (card.getAttribute("data-key") || "").toLowerCase();
      var title = (card.querySelector("h3") ? card.querySelector("h3").textContent : "").toLowerCase();
      var tagMatch = (activeTag === "all") || (tag === activeTag);
      var kwMatch = (!kw) || key.indexOf(kw) !== -1 || title.indexOf(kw) !== -1;
      var ok = tagMatch && kwMatch;
      card.classList.toggle("is-hidden", !ok);
      if (ok) shown++;
    });

    if (resultNote) {
      var label = activeTag === "all" ? "全部" : activeTag;
      if (shown === 0) {
        resultNote.innerHTML = "没有符合条件的条目，试试更短的关键词或点击“清空筛选”。";
      } else {
        resultNote.innerHTML = "当前筛选（" + label + "）显示 <strong>" + shown + "</strong> 个专区条目。";
      }
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
  }

  if (chipsWrap) {
    chipsWrap.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".chip") : null;
      if (!btn) return;
      activeTag = btn.getAttribute("data-tag") || "all";
      Array.prototype.slice.call(chipsWrap.querySelectorAll(".chip")).forEach(function (c) {
        c.setAttribute("aria-pressed", c === btn ? "true" : "false");
      });
      applyFilter();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (searchInput) searchInput.value = "";
      activeTag = "all";
      if (chipsWrap) {
        Array.prototype.slice.call(chipsWrap.querySelectorAll(".chip")).forEach(function (c) {
          c.setAttribute("aria-pressed", c.getAttribute("data-tag") === "all" ? "true" : "false");
        });
      }
      applyFilter();
      showToast("已清空筛选条件");
    });
  }

  // 点赞
  if (cardsWrap) {
    cardsWrap.addEventListener("click", function (e) {
      var likeBtn = e.target.closest ? e.target.closest(".like") : null;
      if (likeBtn) {
        var countEl = likeBtn.querySelector(".like-count");
        if (!countEl) return;
        var liked = likeBtn.classList.toggle("active");
        var base = parseInt(likeBtn.getAttribute("data-like"), 10) || 0;
        countEl.textContent = liked ? base + 1 : base;
        likeBtn.setAttribute("aria-pressed", liked ? "true" : "false");
        showToast(liked ? "已点赞，感谢反馈" : "已取消点赞");
        return;
      }
      var favBtn = e.target.closest ? e.target.closest(".fav") : null;
      if (favBtn) {
        var on = favBtn.classList.toggle("active");
        favBtn.setAttribute("aria-pressed", on ? "true" : "false");
        favBtn.textContent = on ? "已收藏" : "收藏";
        showToast(on ? "已加入收藏" : "已取消收藏");
      }
    });
  }

  // 回到顶部
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      if (window.pageYOffset > 400) {
        toTop.classList.add("show");
      } else {
        toTop.classList.remove("show");
      }
    }, { passive: true });

    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  applyFilter();
})();
