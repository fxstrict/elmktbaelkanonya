#!/usr/bin/env python3
"""q1 (1.31.6): إلغاء بطاقتي «كل الفروع» + شريحة «الأكواد والتشريعات» في الرئيسية + بطاقة «ماسح QR» المباشرة.
الاستعمال: python3 tools/q1-e2e.py <مجلد-الملفات-التجريبية-فيه-qr.png>   (run-all يمرّر FX5)"""
import sys, os, subprocess, time
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); QR = os.path.join(sys.argv[1] if len(sys.argv) > 1 else '/tmp/n5fx', 'qr.png'); PORT = 28391
srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT), '-d', ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
ok = bad = 0
def chk(n, c):
    global ok, bad
    print(('✓ ' if c else '✗ ') + n); ok += c; bad += (not c)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'])
        pg = b.new_context(viewport={'width': 360, 'height': 780}, service_workers='block').new_page(); pg.goto(f'http://127.0.0.1:{PORT}/'); pg.wait_for_timeout(1500); pg.evaluate('closeSheet()'); pg.wait_for_timeout(400)
        ch = pg.eval_on_selector_all('.scope .sc', 'e=>e.map(x=>x.textContent.trim())')
        chk('شريحة الأكواد بعد الكتب مباشرة', ch.index('الأكواد والتشريعات') == ch.index('الكتب والموسوعات') + 1)
        chk('بطاقة ماسح QR في الأدوات السريعة', pg.locator('.qt2.qtw').count() == 1)
        chk('لا بطاقة كل الفروع في LIB', not any('كل الفروع' in i[1] for g in pg.evaluate('LIB') for i in g[1]))
        pg.click('.sc[data-v=codes]'); pg.wait_for_timeout(500); chk('الشريحة تفتح تبويب الأكواد', pg.evaluate('S.tab') == 'codes')
        pg.evaluate("go('home')"); pg.wait_for_timeout(300); pg.click('.qt2.qtw'); pg.wait_for_timeout(2000)
        chk('الكاميرا تفتح مباشرة', pg.evaluate("!!document.querySelector('#qqv')"))
        pg.set_input_files('#qqf', QR); pg.wait_for_timeout(1500); chk('قراءة QR من صورة', 'example.com' in pg.inner_text('#sh'))
        pg.click('[data-act=close]'); pg.wait_for_timeout(400); chk('الكاميرا مغلقة', pg.evaluate('QQ.st===null'))
        b.close()
finally: srv.kill()
print(f'\n{ok} ✓ / {bad} ✗'); sys.exit(1 if bad else 0)
