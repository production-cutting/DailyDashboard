import re, sys
p = '/tmp/dd/index.html'
s = open(p, encoding='utf-8').read()
orig = s

def sub1(old, new, label):
    global s
    n = s.count(old)
    if n != 1:
        print('ANCHOR FAIL', label, n); sys.exit(1)
    s = s.replace(old, new)

CSS = '''
/* ===== sign-in gate ===== */
#gate{position:fixed;inset:0;z-index:300;display:flex;align-items:center;justify-content:center;padding:24px;background:var(--bg);overflow:auto}
body.authed #gate{display:none}
.gate-card{width:min(396px,100%);background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:26px 26px 20px;box-shadow:0 24px 70px var(--sh-strong)}
.gate-brand{display:flex;align-items:center;gap:10px;margin-bottom:18px}
.gate-brand .logo{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,var(--ac),var(--ac2));color:#1a0d05;display:grid;place-items:center;font-weight:700;font-size:13px}
.gate-brand b{display:block;font-size:13.5px;color:var(--tx)}
.gate-brand span{display:block;font-size:11px;color:var(--mut)}
.gate-card h1{font-size:19px;margin:0 0 5px;color:var(--tx);font-weight:600;letter-spacing:-.2px}
.gate-sub{margin:0 0 16px;font-size:12.5px;line-height:1.55;color:var(--mut)}
.gate-field{display:block;margin-bottom:12px}
.gate-field span{display:block;font-size:10.5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--dim);margin-bottom:6px}
.gate-field input,.gate-field select{width:100%;box-sizing:border-box;background:var(--soft);border:1px solid var(--line2);border-radius:10px;padding:10px 12px;color:var(--tx);font:14px Inter,system-ui,sans-serif}
.gate-field input:focus,.gate-field select:focus{outline:none;border-color:var(--ac);box-shadow:0 0 0 3px var(--acsoft)}
.gate-err{margin:0 0 12px;padding:9px 11px;border-radius:9px;background:var(--err-bg);border:1px solid var(--err-bd);color:var(--err-tx);font-size:12.5px;line-height:1.45}
.gate-btn{width:100%;padding:11px;border-radius:10px;border:0;background:var(--ac);color:#1a0d05;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}
.gate-btn:disabled{opacity:.6;cursor:default}
.gate-foot{margin:14px 0 0;text-align:center;font-size:11px;color:var(--dim2)}
/* ===== account menu ===== */
.who{position:relative;cursor:pointer}
.umenu{position:absolute;right:0;top:calc(100% + 8px);min-width:216px;background:var(--menu);border:1px solid var(--line2);border-radius:12px;padding:6px;box-shadow:0 18px 48px var(--sh-strong);display:none;z-index:60}
.umenu.on{display:block}
.umenu .hd{padding:8px 10px 9px;border-bottom:1px solid var(--line);margin-bottom:5px}
.umenu .hd b{display:block;font-size:12.5px;color:var(--tx)}
.umenu .hd span{display:block;font-size:11px;color:var(--mut);margin-top:2px}
.umenu button{display:block;width:100%;text-align:left;background:none;border:0;padding:8px 10px;border-radius:8px;color:var(--tx2);font:500 12.5px Inter,system-ui,sans-serif;cursor:pointer}
.umenu button:hover{background:var(--menuhover);color:var(--tx)}
/* ===== users view ===== */
#viewUsers{display:none}
body.view-users #viewDash{display:none}
body.view-users #viewAnalytics{display:none}
body.view-users #viewUsers{display:block}
.us-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:12px;background:var(--panel)}
table.us{width:100%;border-collapse:collapse;font-size:12.5px}
table.us th{text-align:left;padding:10px 12px;font-size:10.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--dim);border-bottom:1px solid var(--line);white-space:nowrap;background:var(--panel2)}
table.us td{padding:11px 12px;border-bottom:1px solid var(--rowline);color:var(--tx2);vertical-align:middle}
table.us tr:last-child td{border-bottom:0}
table.us .un{color:var(--tx);font-weight:600}
table.us .uu{color:var(--mut);font-size:11.5px}
.us-pill{display:inline-block;padding:2px 8px;border-radius:99px;font-size:10.5px;font-weight:600;border:1px solid var(--line2);background:var(--chipbg);color:var(--tx3)}
.us-pill.admin{background:var(--acsoft);border-color:rgba(255,90,30,.35);color:var(--ac-text)}
.us-pill.off{background:var(--none-bg);border-color:var(--none-bd);color:var(--none-tx)}
.us-perms{display:flex;gap:4px;flex-wrap:wrap}
.us-perms i{font-style:normal;font-size:10.5px;padding:1px 6px;border-radius:6px;background:var(--tagbg);color:var(--tx3);border:1px solid var(--line)}
.us-act{display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap}
.us-act button{background:var(--soft);border:1px solid var(--line2);color:var(--tx3);border-radius:8px;padding:5px 9px;font:500 11.5px Inter,system-ui,sans-serif;cursor:pointer}
.us-act button:hover{background:var(--btnhover);color:var(--tx)}
.us-act button.danger:hover{border-color:var(--err-bd);color:var(--err-tx);background:var(--err-bg)}
.us-note{margin:0 0 14px;font-size:12px;color:var(--mut);line-height:1.6}
/* dialog */
#dlg{position:fixed;inset:0;z-index:320;display:none;align-items:center;justify-content:center;padding:22px;background:var(--scrim)}
#dlg.on{display:flex}
#dlg .gate-card{max-height:calc(100vh - 44px);overflow:auto}
.dlg-perms{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:2px 0 4px}
.dlg-perms label{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--tx2);background:var(--soft);border:1px solid var(--line);border-radius:9px;padding:7px 9px;cursor:pointer}
.dlg-perms input{accent-color:var(--ac);margin:0}
.dlg-row{display:flex;gap:8px;margin-top:14px}
.dlg-row button{flex:1;padding:10px;border-radius:10px;border:1px solid var(--line2);background:var(--soft);color:var(--tx2);font:600 13px Inter,system-ui,sans-serif;cursor:pointer}
.dlg-row button.pri{background:var(--ac);border-color:var(--ac);color:#1a0d05}
.dlg-row button:disabled{opacity:.6;cursor:default}
@media print{#gate,#dlg,.umenu{display:none !important}}
'''
sub1('</style>\n</head>\n<body>', CSS + '</style>\n</head>\n<body>', 'css')

GATE = '''<body>
<div id="gate">
  <form class="gate-card" id="gateForm" novalidate>
    <div class="gate-brand"><div class="logo">DC</div><div><b>Daily Cutting</b><span>Production</span></div></div>
    <h1 id="gateTitle">Sign in</h1>
    <p class="gate-sub" id="gateSub">Use the account your administrator gave you.</p>
    <label class="gate-field"><span>Username</span><input id="gateUser" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>
    <label class="gate-field"><span>Password</span><input id="gatePass" name="password" type="password" autocomplete="current-password" required></label>
    <label class="gate-field" id="gateNameWrap" hidden><span>Display name</span><input id="gateName" autocomplete="name" placeholder="Optional"></label>
    <label class="gate-field" id="gatePass2Wrap" hidden><span>Repeat password</span><input id="gatePass2" type="password" autocomplete="new-password"></label>
    <div class="gate-err" id="gateErr" hidden></div>
    <button class="gate-btn" id="gateBtn" type="submit">Sign in</button>
    <p class="gate-foot">Daily Cutting production dashboard</p>
  </form>
</div>'''
sub1('<body>', GATE, 'gate')

WHO_OLD = '''      <div class="who">
        <div class="av">M</div>
        <div class="txt">
          <div class="n">Mahmoud</div>
          <div class="r" id="whoRole">S.V \u00b7 shift 1</div>
        </div>
      </div>'''
WHO_NEW = '''      <div class="who" id="who" tabindex="0" role="button" aria-haspopup="menu" aria-label="Account menu">
        <div class="av" id="whoAv">M</div>
        <div class="txt">
          <div class="n" id="whoName">Mahmoud</div>
          <div class="r" id="whoRole">S.V \u00b7 shift 1</div>
        </div>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:12px;height:12px;opacity:.65;flex:0 0 auto"><path d="m6 9 6 6 6-6"/></svg>
        <div class="umenu" id="uMenu" role="menu">
          <div class="hd"><b id="uMenuName">Mahmoud</b><span id="uMenuSub">\u2014</span></div>
          <button type="button" data-a="pass">Change my password</button>
          <button type="button" data-a="users" id="uMenuUsers" style="display:none">Users &amp; roles</button>
          <button type="button" data-a="out">Sign out</button>
        </div>
      </div>'''
sub1(WHO_OLD, WHO_NEW, 'who')

NAV_OLD = '''        Insights
      </a>
    </nav>'''
NAV_NEW = '''        Insights
      </a>
      <div class="gl" id="navUsersGl" style="display:none">Admin</div>
      <a href="#users" data-view="users" id="navUsers" style="display:none">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3 2.5-5.2 5.5-5.2s5.5 2.2 5.5 5.2"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6M17.5 14.6c2 .7 3.2 2.5 3.2 4.9"/></svg>
        Users &amp; roles
      </a>
    </nav>'''
sub1(NAV_OLD, NAV_NEW, 'nav')

USERS_VIEW = '''      <div id="viewUsers">
        <div class="phead">
          <div>
            <div class="eyebrow">Access control</div>
            <h1>Users &amp; roles</h1>
            <div class="sub" id="usSub">Who can open this dashboard, and what each of them can do.</div>
          </div>
          <div class="acts">
            <button class="btn pri" id="usAdd">+ Add user</button>
          </div>
        </div>
        <p class="us-note">Everyone signs in with a username and password. The role sets what they can do: <b>Admin</b> manages users and everything else, <b>Manager</b> can see the data, export it and upload sheets, <b>Viewer</b> can only look. You can fine-tune the four permissions per person when you edit them. No data leaves the API without a signed-in session.</p>
        <div class="us-wrap">
          <table class="us">
            <thead><tr><th>User</th><th>Role</th><th>Permissions</th><th>Status</th><th>Last sign-in</th><th></th></tr></thead>
            <tbody id="usRows"></tbody>
          </table>
        </div>
      </div>

    </main>'''
sub1('    </main>', USERS_VIEW, 'usersview')

sub1('<div class="toast" id="toast"></div>', '<div class="dlg" id="dlg"></div>\n<div class="toast" id="toast"></div>', 'dlg')

api_line = "const API = 'https://dailydashboard-api.mahmoudelsayed517.workers.dev';"
mod = open('/tmp/auth_module.js', encoding='utf-8').read()
sub1(api_line, api_line + '\n' + mod, 'authmodule')

sub1("const res = await fetch(API + '/api/day/' + encodeURIComponent(day || 'latest'), { cache: 'no-store' });",
     "const res = await apiFetch('/api/day/' + encodeURIComponent(day || 'latest'));", 'f1')
sub1("const r = await fetch(API + '/api/day/' + encodeURIComponent(date), { cache: 'no-store' });",
     "const r = await apiFetch('/api/day/' + encodeURIComponent(date));", 'f2')
sub1("const r = await fetch(API + '/api/days', { cache: 'no-store' });",
     "const r = await apiFetch('/api/days');", 'f3')

sub1("\n\nboot();\n", "\n\n/* boot() runs once a session exists: see bootAuth() at the end of this script */\n", 'bootcall')

ANSHOW_OLD = '''function anShow(v, target) {
  AN.view = v;
  document.body.classList.toggle('view-analytics', v === 'analytics');
  if (v === 'analytics') {'''
ANSHOW_NEW = '''function anShow(v, target) {
  AN.view = v;
  document.body.classList.toggle('view-analytics', v === 'analytics');
  document.body.classList.toggle('view-users', v === 'users');
  if (v === 'users') {
    document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.view === 'users'));
    document.body.classList.remove('drawer');
    scrollTo({ top: 0, behavior: 'auto' });
    usLoad().catch(err => toast(err && err.message ? err.message : 'Could not load the users', true));
  } else if (v === 'analytics') {'''
sub1(ANSHOW_OLD, ANSHOW_NEW, 'anshow')

SYNC_OLD = "  const h = AN.view === 'analytics' ? '#analytics' : (location.hash && location.hash !== '#analytics' ? location.hash : '');"
SYNC_NEW = "  const h = AN.view === 'analytics' ? '#analytics' : AN.view === 'users' ? '#users' : (location.hash && location.hash !== '#analytics' && location.hash !== '#users' ? location.hash : '');"
sub1(SYNC_OLD, SYNC_NEW, 'sync')

WIRE_OLD = '''  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
    if (a.dataset.view === 'analytics') anShow('analytics');
    else anShow('dash', (a.getAttribute('href') || '').replace('#', ''));
  }));
  addEventListener('hashchange', () => { if (location.hash === '#analytics') anShow('analytics'); });

  anReadUrl();
  if (location.hash === '#analytics') anShow('analytics');'''
WIRE_NEW = '''  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
    if (a.dataset.view === 'analytics') anShow('analytics');
    else if (a.dataset.view === 'users') anShow('users');
    else anShow('dash', (a.getAttribute('href') || '').replace('#', ''));
  }));
  addEventListener('hashchange', () => {
    if (location.hash === '#analytics') anShow('analytics');
    else if (location.hash === '#users' && canDo('users')) anShow('users');
  });

  anReadUrl();
  if (location.hash === '#analytics') anShow('analytics');
  else if (location.hash === '#users' && canDo('users')) anShow('users');'''
sub1(WIRE_OLD, WIRE_NEW, 'wire')

sub1('\nanInit();\n</script>', '\n</script>', 'aninitcall')

open(p, 'w', encoding='utf-8').write(s)
print('patched', len(orig), '->', len(s))
