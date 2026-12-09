#!/usr/bin/env python3
"""Stamp a build id into the pages.

Run before every push:  python3 stamp.py [BUILD]
With no argument the id is the current UTC time (yyyyMMddHHMM).

It does three things:
  * every local script / worker reference carries ?v=<build>, so a new page can
    never pair with an old cached script;
  * the pages ask browsers not to reuse the HTML, and carry <meta name="build">;
  * a tiny guard reloads a tab once if it is holding an older build.
"""
import datetime, re, sys, pathlib

BUILD = sys.argv[1] if len(sys.argv) > 1 else datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d%H%M')

META = ('<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">\n'
        '<meta http-equiv="Pragma" content="no-cache">\n'
        '<meta http-equiv="Expires" content="0">\n'
        '<meta name="build" content="%s">' % BUILD)

GUARD = """<!--buildguard-->
<script>/* never run an old build: reload once if this tab holds a different one */
(function(){try{var m=document.querySelector('meta[name="build"]');if(!m)return;var b=m.content,k='dd-build',seen=localStorage.getItem(k);
if(seen&&seen!==b&&!sessionStorage.getItem('dd-bounced')){localStorage.setItem(k,b);sessionStorage.setItem('dd-bounced','1');
location.replace(location.pathname+(location.search?location.search+'&':'?')+'b='+encodeURIComponent(b));return;}
localStorage.setItem(k,b);}catch(e){}})();
</script>
<!--/buildguard-->"""

STAMP = ('<div id="buildstamp" data-i18n-skip style="font:500 10px/1.7 ui-monospace,SFMono-Regular,Menlo,monospace;'
         'letter-spacing:.05em;opacity:.45;padding:6px 2px">build %s</div>' % BUILD)

def strip_old(s):
    s = re.sub(r'<meta http-equiv="Cache-Control" content="no-cache[^"]*">\n?', '', s)
    s = re.sub(r'<meta http-equiv="Pragma" content="no-cache">\n?', '', s)
    s = re.sub(r'<meta http-equiv="Expires" content="0">\n?', '', s)
    s = re.sub(r'<meta name="build" content="[^"]*">\n?', '', s)
    s = re.sub(r'<!--buildguard-->.*?<!--/buildguard-->', '', s, flags=re.S)
    s = re.sub(r'<div id="buildstamp".*?</div>', '', s, flags=re.S)
    return s

def version_refs(s):
    s = re.sub(r'(src|href)="(i18n|sheet-core)\.js(\?v=[^"]*)?"',
               lambda m: '%s="%s.js?v=%s"' % (m.group(1), m.group(2), BUILD), s)
    s = re.sub(r"new Worker\('sheet-worker\.js(\?v=[^']*)?'\)", "new Worker('sheet-worker.js?v=%s')" % BUILD, s)
    s = re.sub(r"importScripts\('sheet-core\.js(\?v=[^']*)?'\)", "importScripts('sheet-core.js?v=%s')" % BUILD, s)
    return s

def add_print_hide(s):
    if '#buildstamp{display:none' in s:
        return s
    return s.replace('@media print{\n', '@media print{\n  #buildstamp{display:none !important}\n', 1)

def stamp_page(path, anchor):
    p = pathlib.Path(path)
    s = strip_old(p.read_text(encoding='utf-8'))
    s = version_refs(s)
    s = add_print_hide(s)
    s = re.sub(r'(<meta name="viewport"[^>]*>)', lambda m: m.group(1) + '\n' + META + '\n' + GUARD, s, count=1)
    if anchor in s:
        s = s.replace(anchor, anchor + '\n' + STAMP, 1)
    else:
        s = s.replace('</body>', STAMP + '\n</body>', 1)
    p.write_text(s, encoding='utf-8')
    print('stamped', path)

stamp_page('index.html', '<div class="foot">')
stamp_page('report.html', '</body>')
stamp_page('sheet-worker.js' if False else 'report.html', '</body>') if False else None
# the worker imports sheet-core too
w = pathlib.Path('sheet-worker.js')
ws = re.sub(r"importScripts\('sheet-core\.js(\?v=[^']*)?'\)", "importScripts('sheet-core.js?v=%s')" % BUILD, w.read_text(encoding='utf-8'))
w.write_text(ws, encoding='utf-8')
print('stamped sheet-worker.js ->', BUILD)
