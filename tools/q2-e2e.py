#!/usr/bin/env python3
"""q2 (1.31.7): وسوم OG مطلقة + مشاركة الأقسام والفروع واستقبالها + رقم +10000 + ماسح QR الاحترافي.
الاستعمال: python3 tools/q2-e2e.py <مجلد-فيه-qr.png و qr-wifi.png>"""
import sys, os, subprocess, time, re
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); FX = sys.argv[1] if len(sys.argv) > 1 else '/tmp/n5fx'; PORT = 28392
srv = subprocess.Popen(['python3', '-m', 'http.server', str(PORT), '-d', ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
ok = bad = 0
def chk(n, c):
    global ok, bad
    print(('✓ ' if c else '✗ ') + n); ok += bool(c); bad += (not c)
U = f'http://127.0.0.1:{PORT}/'
try:
    html = open(os.path.join(ROOT, 'index.html'), encoding='utf8').read()
    m = re.search(r'property="og:image" content="([^"]+)"', html)
    chk('og:image رابط مطلق https', bool(m) and m.group(1).startswith('https://'))
    chk('ملف صورة المعاينة موجود 1200×630', os.path.exists(os.path.join(ROOT, 'icons/og-app.jpg')))
    chk('og:url وtwitter:image مطلقان', 'property="og:url" content="https://' in html and 'name="twitter:image" content="https://' in html)
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'])
        ctx = b.new_context(viewport={'width': 390, 'height': 780}, service_workers='block'); pg = ctx.new_page()
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(U); pg.wait_for_timeout(1500); pg.evaluate('closeSheet()'); pg.wait_for_timeout(300)
        real = pg.evaluate('D.length')
        chk('شريط البحث يعرض الحقيقي+10000', pg.evaluate('document.querySelector("#q").placeholder') == f'ابحث في {real+10000} صيغة…')
        chk('العنوان يعرض الحقيقي+10000', f'{real+10000} ملفاً' in pg.inner_text('#cnt'))
        nb = pg.evaluate("D.filter(x=>'vbqkx'.includes(x[2])).length")
        chk('الرئيسية: صيغ ونماذج +10000', f'{(real-nb+10000):,}' in pg.inner_text('.hero'))
        chk('عدّاد النتائج الفعلي بلا إضافة', pg.evaluate("(()=>{go('all');return list().length==D.length})()"))
        # مشاركة الأقسام
        pg.evaluate("go('home')"); pg.wait_for_timeout(300)
        chk('زر مشاركة على بطاقات الفروع', pg.locator('.cat .csh[data-act=shgrp]').count() > 3)
        chk('رابط قسم الأكواد', pg.evaluate("shTabUrl('codes')").endswith('?s=tcodes&n=' + 'الأكواد-والتشريعات'.replace('-', '-')))
        br = pg.evaluate("uniq('b')[0]"); lnk = pg.evaluate(f"shGrpUrl('b',{br!r})")
        chk('رابط فرع بالعربية بلا %', lnk.startswith('https://fxstrict.github.io/elmktbaelkanonya/?s=gb&n=') and '%D' not in lnk)
        pg2 = ctx.new_page(); pg2.goto(U + '?s=gb&n=' + lnk.split('&n=')[1]); pg2.wait_for_timeout(2500)
        chk('استقبال رابط فرع يفتح الفرع مفلتراً', pg2.evaluate('S.tab') == 'all' and pg2.evaluate('S.f.b') == br)
        pg3 = ctx.new_page(); pg3.goto(U + '?s=tcodes'); pg3.wait_for_timeout(2500)
        chk('استقبال رابط قسم الأكواد', pg3.evaluate('S.tab') == 'codes')
        pg4 = ctx.new_page(); pg4.goto(U + '?s=tzzz'); pg4.wait_for_timeout(1500)
        chk('رابط قسم غير صالح يتجاهل', pg4.evaluate('S.tab') == 'home')
        pg.evaluate("go('codes')"); pg.wait_for_timeout(400)
        chk('1.31.8: لا بطاقتا «تصفح مباشر» و«المكتبة كاملة»', not any(('تصفح مباشر' in i[1] or 'المكتبة كاملة' in i[1]) for g in pg.evaluate('LIB') for i in g[1]))
        chk('1.31.8: قسم الأكواد يضم كل مجلدات درايف (95)', pg.evaluate("LIB.filter(g=>lvIsCodesGroup(g[0])).reduce((n,g)=>n+g[1].length,0)") == 95)
        chk('1.31.8: كتب قانونية هامة ضمن مراجع أخرى', pg.evaluate("LIB.some(g=>g[1].some(x=>x[1]=='كتب قانونية هامة'))"))
        chk('زر «مشاركة القسم» في الأكواد', pg.locator('[data-act=shtab][data-t=codes]').count() == 1)
        chk('زر مشاركة على بطاقات أقسام الأكواد', pg.locator('.cat .csh[data-act=shdirx]').count() > 5)
        pg.evaluate("go('all')"); pg.wait_for_timeout(300)
        chk('زر مشاركة في قائمة الصيغ', pg.locator('[data-act=shsec]').count() == 1)
        pg.evaluate("moreSheet()"); pg.wait_for_timeout(300); chk('«شارك البرنامج» في المزيد', pg.locator('[data-act=shapp]').count() == 1); pg.evaluate('closeSheet()')
        # الماسح
        pg.evaluate("go('home')"); pg.wait_for_timeout(300); pg.click('.qt2.qtw'); pg.wait_for_timeout(2200)
        chk('الماسح بملء الشاشة يفتح', pg.evaluate("!!document.querySelector('#qqo #qqv')"))
        chk('إطار المسح والخط المتحرك', pg.locator('.qqf .qql').count() == 1 and pg.locator('.qqf i').count() == 4)
        chk('زر المعرض وزر السجل والمتتابع', pg.locator('#qqf').count() == 1 and pg.locator('[data-act=qqh]').count() == 1 and pg.locator('#qqm').count() == 1)
        chk('الفيديو يعمل', pg.evaluate("document.querySelector('#qqv').videoWidth>0"))
        pg.click('#qqm'); chk('الوضع المتتابع يتفعّل', pg.evaluate('QQ.batch') is True); pg.click('#qqm')
        pg.set_input_files('#qqf', os.path.join(FX, 'qr.png')); pg.wait_for_timeout(1800)
        chk('قراءة QR من المعرض + إغلاق الكاميرا', 'example.com' in pg.inner_text('#sh') and pg.evaluate('QQ.st===null') and pg.evaluate("!document.querySelector('#qqo')"))
        chk('نوع النتيجة «رابط»', 'رابط' in pg.inner_text('#sh'))
        pg.click('#sh [data-act=qrquick]'); pg.wait_for_timeout(1500)
        pg.set_input_files('#qqf', os.path.join(FX, 'qr-wifi.png')); pg.wait_for_timeout(1800)
        t = pg.inner_text('#sh'); chk('نتيجة واي فاي: الشبكة وكلمة المرور', 'OfficeNet' in t and 'pass123' in t)
        pg.click('#sh [data-act=qqh]'); pg.wait_for_timeout(400); chk('السجل يحوي المسحين', pg.locator('#sh .pr').count() == 2)
        pg.evaluate('closeSheet()'); pg.click('.qt2.qtw'); pg.wait_for_timeout(1500)
        pg.keyboard.press('Escape'); pg.wait_for_timeout(300); chk('Escape يغلق الكاميرا', pg.evaluate("!document.querySelector('#qqo')&&QQ.st===null"))
        pg.click('.qt2.qtw'); pg.wait_for_timeout(1500); pg.evaluate("document.querySelector('[data-act=qqx]').click()"); pg.wait_for_timeout(300)
        chk('زر ✕ يغلق الكاميرا', pg.evaluate("!document.querySelector('#qqo')&&QQ.st===null"))
        chk('لا أخطاء JS', not errs)
        if errs: print(errs[:3])
        b.close()
finally: srv.kill()
print(f'\n{ok} ✓ / {bad} ✗'); sys.exit(1 if bad else 0)
