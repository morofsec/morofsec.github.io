/* MorOfSec - cookie consent + Google Analytics (consent mode) */
(function () {
  var GA_ID = 'G-VDLNEBG6YD';
  var KEY = 'morofsec_cookie_consent';

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  // Default: no analytics cookies until the visitor approves.
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  var saved = read();
  if (saved === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' });

  gtag('js', new Date());
  gtag('config', GA_ID, { cookie_flags: 'SameSite=Lax;Secure' });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  function apply(choice) {
    write(choice);
    gtag('consent', 'update', { analytics_storage: choice === 'granted' ? 'granted' : 'denied' });
  }

  function showBanner() {
    if (document.getElementById('ms-cookie-banner')) return;
    var st = document.createElement('style');
    st.textContent =
      '#ms-cookie-banner{position:fixed;right:16px;left:16px;bottom:16px;max-width:620px;margin:0 auto;z-index:1000001;' +
      'background:#fff;color:#1a2b3c;border:2px solid #005f8a;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.2);' +
      'padding:16px 18px;font:15px/1.7 Heebo,Arial,sans-serif;direction:rtl;text-align:right}' +
      '#ms-cookie-banner p{margin:0 0 12px}#ms-cookie-banner a{color:#005f8a;font-weight:700;text-decoration:underline}' +
      '#ms-cookie-banner .ms-btns{display:flex;gap:10px;flex-wrap:wrap}' +
      '#ms-cookie-banner button{cursor:pointer;border-radius:6px;padding:9px 20px;font:inherit;font-weight:700;border:2px solid #005f8a}' +
      '#ms-cookie-banner .ms-ok{background:#005f8a;color:#fff}#ms-cookie-banner .ms-no{background:#fff;color:#005f8a}' +
      '#ms-cookie-banner button:focus-visible{outline:3px solid #ffbd2e;outline-offset:2px}';
    document.head.appendChild(st);
    var b = document.createElement('div');
    b.id = 'ms-cookie-banner';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'הודעת עוגיות');
    b.innerHTML =
      '<p>האתר משתמש בעוגיות לצורכי ניתוח סטטיסטי (Google Analytics) כדי להבין איך משתמשים באתר ולשפר אותו. ' +
      'אפשר לאשר או לדחות. למידע נוסף: <a href="privacy.html">מדיניות הפרטיות</a>.</p>' +
      '<div class="ms-btns"><button type="button" class="ms-ok">אישור</button>' +
      '<button type="button" class="ms-no">דחייה</button></div>';
    document.body.appendChild(b);
    b.querySelector('.ms-ok').onclick = function () { apply('granted'); b.remove(); };
    b.querySelector('.ms-no').onclick = function () { apply('denied'); b.remove(); };
  }

  // Lets the privacy page offer "change cookie settings".
  window.morofsecCookieSettings = function () {
    var old = document.getElementById('ms-cookie-banner');
    if (old) old.remove();
    showBanner();
  };

  function init() { if (!saved) showBanner(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
