
(function(){
  "use strict";

  /* 移动端导航折叠 */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  navToggle.addEventListener('click', function(){
    var open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  siteNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 840){
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    }
  });

  /* Toast */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
  }

  /* 搜索 + 标签筛选 */
  var searchInput = document.getElementById('searchInput');
  var searchClear = document.getElementById('searchClear');
  var tagButtons = Array.prototype.slice.call(document.querySelectorAll('.tag-btn'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#cardGrid .card'));
  var emptyTip = document.getElementById('emptyTip');
  var currentTag = '全部';

  function applyFilter(){
    var kw = searchInput.value.trim().toLowerCase();
    var visible = 0;
    cards.forEach(function(card){
      var title = (card.getAttribute('data-title') || '').toLowerCase();
      var text = (card.textContent || '').toLowerCase();
      var tags = (card.getAttribute('data-tags') || '');
      var matchKeyword = kw === '' || title.indexOf(kw) > -1 || text.indexOf(kw) > -1;
      var matchTag = currentTag === '全部' || tags.indexOf(currentTag) > -1;
      var show = matchKeyword && matchTag;
      card.style.display = show ? '' : 'none';
      if(show) visible++;
    });
    emptyTip.classList.toggle('show', visible === 0);
  }

  searchInput.addEventListener('input', applyFilter);
  searchClear.addEventListener('click', function(){
    searchInput.value = '';
    applyFilter();
    searchInput.focus();
  });

  tagButtons.forEach(function(btn){
    btn.addEventListener('click', function(){
      tagButtons.forEach(function(b){ b.setAttribute('aria-pressed','false'); });
      btn.setAttribute('aria-pressed','true');
      currentTag = btn.getAttribute('data-tag');
      applyFilter();
    });
  });

  /* 点赞 */
  var likeBtn = document.getElementById('likeBtn');
  var likeCount = document.getElementById('likeCount');
  var liked = false;
  likeBtn.addEventListener('click', function(){
    liked = !liked;
    var base = 128;
    likeCount.textContent = liked ? base + 1 : base;
    likeBtn.classList.toggle('active', liked);
    likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
    showToast(liked ? '已点赞，感谢你的支持' : '已取消点赞');
  });

  /* 收藏 */
  var favBtn = document.getElementById('favBtn');
  var faved = false;
  favBtn.addEventListener('click', function(){
    faved = !faved;
    favBtn.classList.toggle('active', faved);
    favBtn.setAttribute('aria-pressed', faved ? 'true' : 'false');
    favBtn.textContent = faved ? '已收藏' : '收藏';
    showToast(faved ? '已加入收藏' : '已取消收藏');
  });

  /* 复制链接 */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function(){
    var url = window.location.href;
    function done(ok){
      showToast(ok ? '链接已复制到剪贴板' : '复制失败，请手动复制地址栏链接');
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(function(){ done(true); }, function(){ done(false); });
    } else {
      try{
        var ta = document.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly','');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        done(ok);
      } catch(err){
        done(false);
      }
    }
  });

  /* 分享 */
  var shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', function(){
    if(navigator.share){
      navigator.share({
        title: document.title,
        text: '砂狼白子体操服造型观察',
        url: window.location.href
      }).then(function(){ showToast('已打开分享面板'); }, function(){ showToast('已取消分享'); });
    } else {
      showToast('当前浏览器不支持系统分享，可复制链接发送给朋友');
    }
  });

  /* 反馈弹窗 */
  var modal = document.getElementById('modal');
  var reportBtn = document.getElementById('reportBtn');
  var modalClose = document.getElementById('modalClose');
  function openModal(){ modal.classList.add('show'); modalClose.focus(); }
  function closeModal(){ modal.classList.remove('show'); reportBtn.focus(); }
  reportBtn.addEventListener('click', openModal);
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e){
    if(e.target === modal) closeModal();
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modal.classList.contains('show')) closeModal();
  });

  /* FAQ 折叠 */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function(item){
    var q = item.querySelector('.faq-q');
    q.addEventListener('click', function(){
      var open = item.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* 回到顶部 */
  var toTop = document.getElementById('toTop');
  function onScroll(){
    if(window.scrollY > 420){ toTop.classList.add('show'); }
    else { toTop.classList.remove('show'); }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });
})();
