"""Add the 'Install the app' section to the English and Turkish home pages (run from C:\\ISOCENTRE\\site)."""
import io, re

CSS = """/* install the app */
.icards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:22px}
.icard{display:flex;flex-direction:column;gap:14px;padding:20px;border:1px solid var(--line);border-radius:16px;background:color-mix(in srgb,var(--soft) 88%,transparent);backdrop-filter:blur(6px)}
.icard.me{border-color:rgba(var(--glow),.6);box-shadow:0 0 0 1px rgba(var(--glow),.25),0 0 24px rgba(var(--glow),.12)}
.icard .hd{display:flex;align-items:center;gap:12px}
.icard .hd .ic{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:rgba(var(--glow),.12);color:var(--mag);flex:none}
.icard h3{font-size:20px;font-weight:700;letter-spacing:.02em;margin:0}
.icard .sub{display:block;font:500 12px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--mut);margin-top:2px}
.icard .yours{display:none;margin-left:auto;align-self:flex-start;font:600 11px var(--mono);letter-spacing:.12em;text-transform:uppercase;padding:4px 9px;border-radius:999px;color:var(--mag);border:1px solid rgba(var(--glow),.5);background:rgba(var(--glow),.08);white-space:nowrap}
.icard.me .yours{display:inline-block}
.icard ol{margin:0;padding:0;list-style:none;counter-reset:s;display:grid;gap:12px}
.icard li{counter-increment:s;display:grid;grid-template-columns:28px 1fr;gap:10px;align-items:start;color:var(--mut);font-size:15px;line-height:1.45}
.icard li::before{content:counter(s);display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:rgba(var(--glow),.12);color:var(--mag);font:600 13px var(--mono)}
.icard li b{color:var(--ink);font-weight:600;white-space:nowrap}
.icard li svg{vertical-align:-3px;color:var(--mag)}
.icard .tipn{margin:auto 0 0;padding-top:10px;border-top:1px solid var(--line);font-size:13px;color:var(--mut)}
.perks{display:flex;flex-wrap:wrap;gap:8px 18px;margin:16px 0 0;padding:0;list-style:none}
.perks li{display:flex;align-items:center;gap:8px;font:500 13px var(--mono);letter-spacing:.06em;color:var(--ink)}
.perks li::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--mag);box-shadow:0 0 8px rgba(var(--glow),.8)}
#inst-now{display:inline-flex;align-items:center;gap:8px;margin-top:18px;height:44px;padding:0 18px;border:0;border-radius:10px;background:var(--mag);color:var(--mag-ink);font:600 15px var(--head);letter-spacing:.05em;text-transform:uppercase;cursor:pointer}
#inst-now[hidden],#install-app[hidden]{display:none!important}
@media(max-width:960px){.icards{grid-template-columns:1fr}.icard.me{order:-1}}
"""

I_SHARE = '<svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M8 1v11M4 5l4-4 4 4M2 9v8h12V9" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
I_ADD = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect x="2" y="2" width="14" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9 5.5v7M5.5 9h7" stroke="currentColor" stroke-width="1.7"/></svg>'
I_DOTS = '<svg width="6" height="18" viewBox="0 0 6 18" aria-hidden="true"><circle cx="3" cy="3" r="1.8" fill="currentColor"/><circle cx="3" cy="9" r="1.8" fill="currentColor"/><circle cx="3" cy="15" r="1.8" fill="currentColor"/></svg>'
I_DESK = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect x="1.5" y="2.5" width="15" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 16h6M9 12.5V16M9 5v4.5M7 7.5l2 2 2-2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
PHONE = '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10.5 18.5h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
ANDROID = '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 11a7 7 0 0 1 14 0v7H5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 4.5 9.5 7M16 4.5 14.5 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="9.5" cy="10.5" r="1" fill="currentColor"/><circle cx="14.5" cy="10.5" r="1" fill="currentColor"/></svg>'
DESK = '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 21h8M12 17v4" stroke="currentColor" stroke-width="1.8"/></svg>'
DL = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1v9M4 6l4 4 4-4M2 14h12" fill="none" stroke="currentColor" stroke-width="2"/></svg>'

T = {
 'en': dict(k='Use it as an app', h='Install Isocentre', lead='Add Isocentre to your home screen. It is free, there is no app store and no account, and it takes about ten seconds.',
   perks=['Opens full screen', 'Works offline', 'Updates itself', 'No account'], now='Install now', yours='Your device',
   ios=('iPhone and iPad', 'Safari', [f'Open isocentre.org in Safari and tap <b>Share</b> {I_SHARE}.', f'Scroll down and tap <b>Add to Home Screen</b> {I_ADD}.', 'Tap <b>Add</b>. Isocentre now opens from its own icon.'],
        'In Chrome on iPhone, the Share button is in the address bar. If you don\u2019t see Add to Home Screen, tap Edit Actions at the bottom of the list.'),
   android=('Android', 'Chrome', [f'Open isocentre.org in Chrome and tap the <b>menu</b> {I_DOTS}.', 'Tap <b>Install app</b> (or Add to home screen).', 'Tap <b>Install</b>. The icon appears with your other apps.'],
        'Samsung Internet and Edge work the same way, from their own menu.'),
   desk=('Computer', 'Chrome or Edge', [f'Click the <b>install icon</b> {I_DESK} at the right of the address bar, or the Install button at the top of this page.', 'Click <b>Install</b>.', 'Isocentre opens in its own window and appears with your apps.'],
        'On a Mac with Safari: File \u2192 Add to Dock.'),
   tipmore='Step by step'),
 'tr': dict(k='Uygulama olarak kullanın', h='Isocentre\u2019ı yükleyin', lead='Isocentre\u2019ı ana ekranınıza ekleyin. Ücretsizdir; uygulama mağazası ve hesap gerekmez, yaklaşık on saniye sürer.',
   perks=['Tam ekran açılır', 'Çevrimdışı çalışır', 'Kendini günceller', 'Hesap gerekmez'], now='Şimdi yükleyin', yours='Cihazınız',
   ios=('iPhone ve iPad', 'Safari', [f'isocentre.org\u2019u Safari\u2019de açın ve <b>Paylaş</b> {I_SHARE} düğmesine dokunun.', f'Aşağı kaydırın ve <b>Ana Ekrana Ekle</b> {I_ADD} seçeneğine dokunun.', '<b>Ekle</b>\u2019ye dokunun. Isocentre artık kendi simgesinden açılır.'],
        'iPhone\u2019da Chrome kullanıyorsanız Paylaş düğmesi adres çubuğundadır. Ana Ekrana Ekle görünmüyorsa listenin altındaki Eylemleri Düzenle\u2019ye dokunun.'),
   android=('Android', 'Chrome', [f'isocentre.org\u2019u Chrome\u2019da açın ve <b>menüye</b> {I_DOTS} dokunun.', '<b>Uygulamayı yükle</b> (veya Ana ekrana ekle) seçeneğine dokunun.', '<b>Yükle</b>\u2019ye dokunun. Simge diğer uygulamalarınızın yanında görünür.'],
        'Samsung Internet ve Edge de kendi menülerinden aynı şekilde çalışır.'),
   desk=('Bilgisayar', 'Chrome veya Edge', [f'Adres çubuğunun sağındaki <b>yükleme simgesine</b> {I_DESK} ya da bu sayfanın üstündeki Yükle düğmesine tıklayın.', '<b>Yükle</b>\u2019ye tıklayın.', 'Isocentre kendi penceresinde açılır ve uygulamalarınızın arasında görünür.'],
        'Mac\u2019te Safari ile: Dosya \u2192 Dock\u2019a Ekle.'),
   tipmore='Adım adım'),
}


def card(key, icon, data, yours):
    name, sub, steps, note = data
    lis = ''.join(f'<li><span>{s}</span></li>' for s in steps)
    return (f'      <article class="icard" data-dev="{key}">\n'
            f'        <div class="hd"><div class="ic" aria-hidden="true">{icon}</div><div><h3>{name}</h3><span class="sub">{sub}</span></div><span class="yours">{yours}</span></div>\n'
            f'        <ol>{lis}</ol>\n'
            f'        <p class="tipn">{note}</p>\n'
            f'      </article>\n')


def section(t):
    perks = ''.join(f'<li>{p}</li>' for p in t['perks'])
    return (f'  <section class="next" id="install-app" aria-labelledby="inst-h">\n'
            f'    <p class="k">{t["k"]}</p>\n'
            f'    <h2 id="inst-h">{t["h"]}</h2>\n'
            f'    <p class="lead">{t["lead"]}</p>\n'
            f'    <ul class="perks">{perks}</ul>\n'
            f'    <button id="inst-now" type="button" hidden>{DL}{t["now"]}</button>\n'
            f'    <div class="icards">\n'
            + card('ios', PHONE, t['ios'], t['yours']) + card('android', ANDROID, t['android'], t['yours']) + card('desk', DESK, t['desk'], t['yours'])
            + '    </div>\n  </section>\n\n')


OLD_JS_HEAD = "  const btn = document.getElementById('install'), tip = document.getElementById('ios-tip');\n  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;\n"
NEW_JS_HEAD = ("  const btn = document.getElementById('install'), tip = document.getElementById('ios-tip'), now = document.getElementById('inst-now'), sec = document.getElementById('install-app');\n"
               "  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) { sec.hidden = true; return; }\n"
               "  const ua = navigator.userAgent, dev = (/iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) ? 'ios' : /android/i.test(ua) ? 'android' : 'desk';\n"
               "  sec.querySelector(`[data-dev=${dev}]`).classList.add('me');\n")
OLD_BIP = "addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; btn.hidden = false; });"
NEW_BIP = "addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; btn.hidden = false; now.hidden = false; });"
OLD_INST = "addEventListener('appinstalled', () => { btn.hidden = true; });"
NEW_INST = "addEventListener('appinstalled', () => { btn.hidden = true; now.hidden = true; });"
OLD_CLICK_RE = re.compile(r"  btn\.addEventListener\('click', (async \(\) => \{.*?\})\);\n", re.S)


def patch(path, lang):
    s = io.open(path, encoding='utf-8').read()
    assert 'id="install-app"' not in s
    t = T[lang]
    # CSS before the closing </style> of the first style block
    i = s.index('</style>')
    s = s[:i] + CSS + s[i:]
    # section before support
    a = '  <section class="support-wrap" id="support"'
    assert s.count(a) == 1
    s = s.replace(a, section(t) + a)
    # iOS tip: add a link to the steps
    m = re.search(r'(<div id="ios-tip"[^>]*><p style="margin:0;flex:1">.*?)(</p>)', s)
    assert m
    s = s[:m.end(1)] + f' <a href="#install-app" style="color:var(--mag);font-weight:600">{t["tipmore"]}</a>' + s[m.end(1):]
    for o, n in ((OLD_JS_HEAD, NEW_JS_HEAD), (OLD_BIP, NEW_BIP), (OLD_INST, NEW_INST)):
        assert s.count(o) == 1, (path, o[:40])
        s = s.replace(o, n)
    m = OLD_CLICK_RE.search(s)
    assert m, path
    fn = m.group(1)
    s = s[:m.start()] + f"  const go = {fn};\n  btn.addEventListener('click', go);\n  now.addEventListener('click', go);\n" + s[m.end():]
    # tip link closes the tip
    s = s.replace("  tip.querySelector('button').addEventListener('click', () => { tip.hidden = true; });",
                  "  tip.querySelector('button').addEventListener('click', () => { tip.hidden = true; });\n  tip.querySelector('a').addEventListener('click', () => { tip.hidden = true; });", 1)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
    print('ok', path)


patch('index.html', 'en')
patch('tr/index.html', 'tr')
