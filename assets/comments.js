/* =========================================================
   討論區（Giscus：留言存在 GitHub Discussions）
   到 https://giscus.app 設定好後，把產生的四個值填進下面
   ========================================================= */
var GISCUS = {
  repo: '',        // 例如 'mm05111126/cpu-tier'
  repoId: '',      // data-repo-id
  category: '',    // data-category，例如 'Announcements'
  categoryId: ''   // data-category-id
};

(function () {
  'use strict';
  var box = document.getElementById('giscusBox');
  if (!box) return;
  // 還沒填好設定：討論區維持隱藏（HTML 預設 hidden）
  if (!GISCUS.repo || !GISCUS.repoId || !GISCUS.categoryId) return;
  var sec = document.getElementById('discuss');
  if (sec) sec.hidden = false;

  function theme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (!t) t = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    return t === 'dark' ? 'dark' : 'light';
  }

  var s = document.createElement('script');
  s.src = 'https://giscus.app/client.js';
  s.async = true;
  s.crossOrigin = 'anonymous';
  var attrs = {
    'data-repo': GISCUS.repo,
    'data-repo-id': GISCUS.repoId,
    'data-category': GISCUS.category,
    'data-category-id': GISCUS.categoryId,
    'data-mapping': 'pathname',
    'data-strict': '0',
    'data-reactions-enabled': '1',
    'data-emit-metadata': '0',
    'data-input-position': 'top',
    'data-theme': theme(),
    'data-lang': 'zh-TW',
    'data-loading': 'lazy'
  };
  Object.keys(attrs).forEach(function (k) { s.setAttribute(k, attrs[k]); });
  box.appendChild(s);

  // 切換深淺色時，留言區跟著換
  function sync() {
    var f = document.querySelector('iframe.giscus-frame');
    if (f && f.contentWindow) f.contentWindow.postMessage({ giscus: { setConfig: { theme: theme() } } }, 'https://giscus.app');
  }
  new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
