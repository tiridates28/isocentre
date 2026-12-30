// Isocentre contact form: sends email / subject / message to /api/contact (a Cloudflare Worker).
// TURNSTILE_SITEKEY: paste the Turnstile site key here to turn on the spam check (leave '' to skip it).
(() => {
  const TURNSTILE_SITEKEY = '0x4AAAAAAHKB39TNhZ7oZRn_';
  const form = document.getElementById('contact-form');
  if (!form) return;
  const TR = (document.documentElement.lang || '').startsWith('tr');
  const L = (en, tr) => TR ? tr : en;
  const out = form.querySelector('.cf-status'), btn = form.querySelector('button[type=submit]');
  const msg = form.elements.message, count = form.querySelector('.cf-count');
  const ERR = {
    email: L('Please enter a valid email address so we can reply.', 'Size yanıt verebilmemiz için lütfen geçerli bir e-posta adresi girin.'),
    subject: L('Please add a short subject (2 to 150 characters).', 'Lütfen kısa bir konu yazın (2 ile 150 karakter arası).'),
    message: L('Please write a message of 10 to 5000 characters.', 'Lütfen 10 ile 5000 karakter arasında bir mesaj yazın.'),
    captcha: L('Please complete the spam check and try again.', 'Lütfen güvenlik doğrulamasını tamamlayıp yeniden deneyin.'),
    offline: L('You seem to be offline. Your message is still here; send it when you are back online.', 'Çevrimdışı görünüyorsunuz. Mesajınız silinmedi; bağlantınız geri geldiğinde gönderebilirsiniz.'),
    other: L('Sorry, the message could not be sent. Please try again later.', 'Üzgünüz, mesaj gönderilemedi. Lütfen daha sonra yeniden deneyin.')
  };
  const say = (text, kind) => { out.textContent = text; out.dataset.kind = kind || ''; };

  // Character counter.
  const upd = () => { count.textContent = `${msg.value.length} / 5000`; };
  msg.addEventListener('input', upd); upd();

  // Optional Turnstile spam check (privacy-friendly, by Cloudflare).
  let widget = null;
  if (TURNSTILE_SITEKEY) {
    const box = form.querySelector('.cf-turnstile');
    box.hidden = false;
    window.isoTurnstile = () => {
      widget = window.turnstile.render(box, { sitekey: TURNSTILE_SITEKEY, language: TR ? 'tr' : 'en', theme: 'auto', size: 'flexible' });
    };
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=isoTurnstile';
    s.async = true; s.defer = true;
    document.head.appendChild(s);
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = form.elements;
    const data = {
      email: f.email.value.trim(), subject: f.subject.value.trim(), message: f.message.value.trim(),
      website: f.website.value, lang: TR ? 'tr' : 'en'
    };
    if (!f.email.checkValidity() || !data.email) { say(ERR.email, 'err'); f.email.focus(); return; }
    if (data.subject.length < 2) { say(ERR.subject, 'err'); f.subject.focus(); return; }
    if (data.message.length < 10) { say(ERR.message, 'err'); f.message.focus(); return; }
    if (TURNSTILE_SITEKEY) {
      data.token = window.turnstile && widget !== null ? window.turnstile.getResponse(widget) : '';
      if (!data.token) { say(ERR.captcha, 'err'); return; }
    }
    if (!navigator.onLine) { say(ERR.offline, 'err'); return; }
    btn.disabled = true; say(L('Sending…', 'Gönderiliyor…'), 'busy');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
      const res = await r.json().catch(() => ({}));
      if (r.ok && res.ok) {
        form.reset(); upd();
        say(L('Thank you. Your message has been sent and we will reply to your email.', 'Teşekkür ederiz. Mesajınız gönderildi; e-posta adresinize yanıt vereceğiz.'), 'ok');
      } else {
        say(ERR[res.error] || ERR.other, 'err');
      }
    } catch {
      say(navigator.onLine ? ERR.other : ERR.offline, 'err');
    } finally {
      btn.disabled = false;
      if (TURNSTILE_SITEKEY && window.turnstile && widget !== null) window.turnstile.reset(widget);
    }
  });
})();
