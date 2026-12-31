(() => {
  const s = document.createElement('style'); s.textContent = '.consent{position:fixed;left:12px;right:12px;bottom:12px;z-index:9900;max-width:640px;margin:auto;padding:16px;background:#151c25;color:#eef3f8;border:1px solid #ffffff30;border-radius:14px;font:14px/1.5 system-ui,sans-serif}.consent a{text-decoration:underline}.consent button{margin:10px 8px 0 0;padding:9px 14px;border-radius:9px;border:1px solid #65d7ff;background:none;color:inherit;cursor:pointer}'; document.head.append(s);
  function show() {
    if (document.querySelector('.consent')) return;
    const d = document.createElement('div'); d.className = 'consent'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookie choices');
    d.innerHTML = 'We use essential storage to run this site. With your permission, we also save assistant chats using a cookie. <a href="cookies.html">Cookie Policy</a><br><button data-v="all">Accept all</button><button data-v="essential">Essential only</button>';
    d.onclick = e => { const v = e.target.dataset.v; if (!v) return; localStorage.setItem('mw-consent', v); if (v !== 'all') document.cookie = 'mw_assistant_sid=;max-age=0;path=/'; d.remove(); };
    document.body.append(d);
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-cookie-settings]')) show(); });
  if (!localStorage.getItem('mw-consent')) show();
})();
