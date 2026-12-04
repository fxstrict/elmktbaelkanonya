#!/usr/bin/env python3
"""q3 (1.31.9): «ماذا أفعل؟» قاموس شامل: تصنيفات، بحث، أوراق وجهة، نطاق أتعاب، خطوات، حفظ."""
import sys, os, subprocess, time
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); PORT = 28393
srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT), '-d', ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
ok = bad = 0
def chk(n, c):
    global ok, bad
    print(('✓ ' if c else '✗ ') + n); ok += bool(c); bad += (not c)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 390, 'height': 780}, service_workers='block'); pg = ctx.new_page()
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(f'http://127.0.0.1:{PORT}/'); pg.wait_for_timeout(1500); pg.evaluate('closeSheet()')
        pg.evaluate('guideSheet()'); pg.wait_for_timeout(300)
        n = pg.evaluate('document.querySelectorAll("#gl .mrow").length')
        chk(f'قائمة الدعاوى {n} ≥ 70', n >= 70)
        chk('خمسة تصنيفات', pg.evaluate('document.querySelectorAll("#gl .gh").length') == 5)
        pg.fill('#gq', 'قتل عمد'); pg.wait_for_timeout(200)
        vis = pg.evaluate('[...document.querySelectorAll("#gl .mrow")].filter(e=>e.style.display!="none").length')
        chk('البحث يصفّي القائمة', 0 < vis < 6)
        pg.fill('#gq', ''); pg.wait_for_timeout(200)
        chk('مسح البحث يعيد الكل', pg.evaluate('[...document.querySelectorAll("#gl .mrow")].filter(e=>e.style.display=="none").length') == 0)
        def flow(i):
            pg.evaluate(f'flowSheet("{i}")'); pg.wait_for_timeout(250); return pg.inner_text('#sheet') if pg.query_selector('#sheet') else pg.evaluate('document.body.innerText')
        t = flow('nafaqa')
        chk('نفقة: أوراق + جهة + أتعاب 3,500–7,000', all(x in t for x in ['الأوراق المطلوبة', 'الجهة', '3,500', '7,000', 'بخلاف المصاريف']))
        t = flow('qatl_amd')
        chk('قتل عمد: 125,000–250,000 + نقض', '125,000' in t and '250,000' in t and 'النقض' in t)
        t = flow('kafala')
        chk('كفالة: نسبة 15% إلى 30%', '15%' in t and '30%' in t)
        t = flow('sheek')
        chk('شيك (موجود): أتعاب 7,500–15,000', '7,500' in t and '15,000' in t)
        t = flow('ikhlaa')
        chk('إخلاء (بلا صف أتعاب): أوراق وجهة بلا أتعاب', 'الأوراق المطلوبة' in t and 'نطاق الأتعاب' not in t)
        ids = pg.evaluate('FLOWS.map(f=>f.id)')
        chk('كل المعرفات فريدة', len(ids) == len(set(ids)))
        rows = pg.evaluate('FLOWS.reduce((a,f)=>a+(f.fees||[]).length,0)')
        chk(f'صفوف الأتعاب {rows} تغطي الجداول الأربعة (80 + مكرر الوصاية)', rows == 81)
        chk('لا أخطاء JS', not errs)
        b.close()
finally:
    srv.terminate()
print(f'q3: {ok} نجح، {bad} فشل'); sys.exit(1 if bad else 0)
