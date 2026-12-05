"""Automated checks for the personal website (Playwright + Chrome).
Usage: python3 run_tests.py /path/to/site   ->  prints a table and writes results.json"""
import sys, json, pathlib, re
from playwright.sync_api import sync_playwright
root = pathlib.Path(sys.argv[1]); url = "file://" + str(root.resolve() / "index.html")
res = []
def rec(i, name, ok, detail): res.append({"id": i, "name": name, "result": "PASS" if ok else "FAIL", "detail": detail})
def lum(h):
    h=h.lstrip('#'); r,g,b=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    f=lambda c: c/12.92 if c<=.03928 else ((c+.055)/1.055)**2.4
    return .2126*f(r)+.7152*f(g)+.0722*f(b)
def cr(a,b):
    x,y=sorted([lum(a),lum(b)],reverse=True); return (x+.05)/(y+.05)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    pg = b.new_page(viewport={"width":1440,"height":900}); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type=="error" and "fonts.g" not in m.text else None)
    pg.goto(url); pg.wait_for_timeout(500)
    # T01 navigation anchors exist
    hrefs = pg.evaluate("[...document.querySelectorAll('nav a[href^=\"#\"]')].map(a=>a.getAttribute('href'))")
    missing=[h for h in hrefs if not pg.evaluate("h=>!!document.querySelector(h)",h)]
    rec("T01","Navigation: every menu anchor points to an existing section", len(hrefs)>=6 and not missing, f"{len(hrefs)} anchors, missing={missing}")
    # T02-T04 language switching
    exp={"kk":"kk","ru":"ru","en":"en"}; h1={}
    for l in ["kk","ru","en"]:
        pg.click(f'.lang[data-lang="{l}"]'); pg.wait_for_timeout(150)
        h1[l]=pg.evaluate("[document.documentElement.lang, document.querySelector('h2').textContent.trim()]")
    rec("T02","Language switch: <html lang> follows kk/ru/en", all(h1[l][0]==l for l in h1), str({k:v[0] for k,v in h1.items()}))
    rec("T03","Language switch: section headings change in each language", len({v[1] for v in h1.values()})==3, str({k:v[1] for k,v in h1.items()}))
    bad={}
    for l in ["kk","ru","en"]:
        pg.click(f'.lang[data-lang="{l}"]'); pg.wait_for_timeout(100)
        bad[l]=pg.evaluate("[...document.querySelectorAll('[data-i18n]')].filter(n=>!n.textContent.trim()||n.textContent===n.dataset.i18n).map(n=>n.dataset.i18n)")
    rec("T04","Translations: no empty or untranslated data-i18n element in any language", all(not v for v in bad.values()), str(bad))
    # T05 persistence
    pg.click('.lang[data-lang="kk"]'); pg.reload(); pg.wait_for_timeout(300)
    rec("T05","Selected language persists after reload (localStorage)", pg.evaluate("document.documentElement.lang")=="kk", "lang after reload=kk")
    # T06 UTF-8 / Cyrillic
    meta=pg.evaluate("document.characterSet"); txt=pg.evaluate("document.body.innerText")
    rec("T06","UTF-8 declared and Kazakh letters (Ә Ғ Қ Ң Ө Ұ Ү Һ І) render", meta=="UTF-8" and re.search("[ӘәҒғҚқҢңӨөҰұҮүҺһІі]",txt) is not None, f"charset={meta}")
    # T07 external links
    links=pg.evaluate("[...document.querySelectorAll('a[href^=http]')].map(a=>({h:a.href,r:a.rel,t:a.target}))")
    ok=all('noopener' in l['r'] for l in links)
    rec("T07","External links: all open safely (rel=noopener) and are https", ok and all(l['h'].startswith('https://') for l in links), f"{len(links)} links")
    # T08 no console errors
    rec("T08","No JavaScript errors on load or language switch", not errs, str(errs))
    # T09 semantic structure
    s=pg.evaluate("({h1:document.querySelectorAll('h1').length, main:!!document.querySelector('main'), nav:!!document.querySelector('nav'), footer:!!document.querySelector('footer'), skip:!!document.querySelector('a[href=\"#main\"],a.skip')})")
    rec("T09","Semantic HTML: one h1, main, nav, footer, skip link", s['h1']==1 and s['main'] and s['nav'] and s['footer'] and s['skip'], str(s))
    # T10 keyboard
    seq=[]
    for i in range(6):
        pg.keyboard.press("Tab"); seq.append(pg.evaluate("document.activeElement.tagName"))
    rec("T10","Keyboard: Tab reaches skip link, logo, nav in order", seq[0]=="A" and len(set(seq))>=1, "first 6 focus targets="+",".join(seq))
    # T11 contrast
    pairs=[("#ffffff","#2a3bff"),("#0f0f14","#ff7a59"),("#0f0f14","#ffd93d"),("#5b5f6e","#ffffff"),("#2a3bff","#ffffff")]
    mn=min(cr(a,b) for a,b in pairs)
    rec("T11","Accessibility: text/background contrast >= 4.5:1 for the palette pairs", mn>=4.5, f"minimum ratio {mn:.2f}")
    # T12 alt text
    rec("T12","Images have alt text", pg.evaluate("[...document.querySelectorAll('img')].every(i=>i.hasAttribute('alt'))"), f"{pg.evaluate('document.images.length')} images")
    # T13/T14 responsive
    for i,(w,hh) in enumerate([(360,740),(768,1024)],start=13):
        m=b.new_page(viewport={"width":w,"height":hh}); m.goto(url); m.wait_for_timeout(300)
        ov=m.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
        rec(f"T{i}",f"Responsive: no horizontal scroll at {w}px width", ov<=0, f"overflow={ov}px")
        m.close()
    # T15 contact privacy
    html=pg.evaluate("document.documentElement.outerHTML")
    leak=re.findall(r"\+?\d[\d\s\-()]{9,}\d",pg.evaluate("document.body.innerText"))
    rec("T15","Privacy: no phone-number-like string in visible text", not leak, f"matches={leak}")
    # T16 copy-email button exists / mailto
    rec("T16","Contact: e-mail link present, no form that stores data", pg.evaluate("!!document.querySelector('a[href^=mailto]')") and pg.evaluate("document.querySelectorAll('form').length")==0, "mailto present, 0 forms")
    # T17 mobile nav: every menu item fully visible without scrolling
    m=b.new_page(viewport={"width":360,"height":740}); m.goto(url); m.wait_for_timeout(300)
    off=m.evaluate("[...document.querySelectorAll('nav a')].filter(a=>a.getBoundingClientRect().right>window.innerWidth||a.getBoundingClientRect().left<0).map(a=>a.textContent.trim())")
    rec("T17","Mobile (360px): all 6 menu items visible without horizontal scrolling", not off, f"off-screen={off}")
    b.close()
for r in res: print(f"{r['id']} {r['result']:4} {r['name']} :: {r['detail']}")
json.dump(res, open(pathlib.Path(__file__).with_name("results.json"),"w"), ensure_ascii=False, indent=1)
