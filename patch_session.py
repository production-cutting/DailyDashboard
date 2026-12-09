import sys

def rd(p): return open(p, encoding='utf-8').read()
def wr(p, s): open(p, 'w', encoding='utf-8').write(s)

OLD_GUARD = "location.replace(location.pathname+(location.search?location.search+'&':'?')+'b='+encodeURIComponent(b));return;}"
NEW_GUARD = ("try{var hm=/(?:^|[#&])t=([^&]+)/.exec(location.hash||'');if(hm)localStorage.setItem('dd-token',decodeURIComponent(hm[1]));}catch(e){}"
             "location.replace(location.pathname+(location.search?location.search+'&':'?')+'b='+encodeURIComponent(b)+(location.hash||''));return;}")
SESSION_FLAG = ("<script>/* a stored session: do not paint a sign-in card while we check it */\n"
                "try{if(localStorage.getItem('dd-token'))document.documentElement.setAttribute('data-session','1');}catch(e){}\n"
                "</script>")
BOOTW_CSS = ('html[data-session="1"] #gate{display:none !important}\n'
             '#bootWait{position:fixed;inset:0;z-index:340;display:flex;align-items:center;justify-content:center;'
             'background:var(--bg);padding:24px}\n'
             '#bootWait[hidden]{display:none !important}\n'
             '.bw-card{max-width:340px;text-align:center;font:500 14px/1.65 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}\n'
             '.bw-card p{margin:0 0 12px}\n'
             '.bw-card .bw-spin{width:26px;height:26px;margin:0 auto 14px;border-radius:50%;border:3px solid currentColor;'
             'border-top-color:transparent;opacity:.5;animation:bwspin .9s linear infinite}\n'
             '@keyframes bwspin{to{transform:rotate(360deg)}}\n'
             '@media print{#bootWait{display:none !important}}\n')
BOOTW_HTML = ('<div id="bootWait" hidden><div class="bw-card"><div class="bw-spin" id="bootSpin"></div>'
              '<p id="bootMsg">Opening the report…</p>'
              '<button class="gbtn" id="bootRetry" hidden>Try again</button></div></div>\n'
              '<script>try{if(document.documentElement.getAttribute("data-session")==="1")'
              'document.getElementById("bootWait").hidden=false;}catch(e){}</script>\n')
BOOTW_JS = '''function bootWaitHide() {
  const w = $('bootWait'); if (w) w.hidden = true;
  document.documentElement.removeAttribute('data-session');
}
function bootWaitOffline() {
  const w = $('bootWait'); if (!w) return;
  const sp = $('bootSpin'); if (sp) sp.hidden = true;
  $('bootMsg').textContent = 'Cannot reach the report right now. You are still signed in: this is the connection, not your session.';
  const b = $('bootRetry'); b.hidden = false;
  b.onclick = () => { b.disabled = true; b.textContent = 'Trying…'; location.reload(); };
  w.hidden = false;
}
'''

p = 'report.html'
s = rd(p)
assert OLD_GUARD in s, 'guard already patched?'
assert 'id="bootWait"' not in s, 'already patched'
s = s.replace(OLD_GUARD, NEW_GUARD, 1)
s = s.replace('<title>', SESSION_FLAG + '\n<title>', 1)
g2 = '#gate{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px}'
assert g2 in s
s = s.replace(g2, g2 + '\n' + BOOTW_CSS, 1)
marker = '<div id="app" hidden>'
assert marker in s
s = s.replace(marker, BOOTW_HTML + marker, 1)
s = s.replace("function showApp(user) {\n  $('gate').hidden = true;",
              "function showApp(user) {\n  bootWaitHide();\n  $('gate').hidden = true;", 1)
s = s.replace("function showGate(msg) {\n  $('app').hidden = true;",
              "function showGate(msg) {\n  bootWaitHide();\n  $('app').hidden = true;", 1)
i = s.index("/* the session is the same one the dashboard keeps")
s = s[:i] + BOOTW_JS + s[i:]
wr(p, s)
print('report patched')
for f in ('index.html', 'report.html'):
    t = rd(f)
    print(f, 'bootWait', t.count('id="bootWait"'), 'session', t.count('data-session'),
          'guardhash', t.count("location.hash||''"), 'retry', t.count('meWithRetry') + t.count('bootRetry'))
