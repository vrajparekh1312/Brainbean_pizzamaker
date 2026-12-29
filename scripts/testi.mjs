import { chromium } from 'playwright';
const b = await chromium.launch();
const url = process.argv[2] || 'http://localhost:5173/';
const ua = url.includes('pizzamaker') ? 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' : undefined;
for (const w of [390, 768]) {
  const p = await b.newPage({ viewport:{width:w,height:900}, userAgent:ua });
  await p.goto(url, {waitUntil:'networkidle', timeout:90000});
  await p.waitForTimeout(1200);
  const r = await p.evaluate(()=>{
    const root = document.querySelector('[class*=testi]')?.closest('section') || document.querySelector('section');
    const anchor = document.querySelector('[class*=track],[class*=marquee],[class*=testimonial]');
    const sec = anchor ? anchor.closest('section') : null;
    if(!sec) return 'no section: '+[...document.querySelectorAll('section')].map(s=>s.className.toString().slice(0,30)).join('|');
    const cs=getComputedStyle(sec);
    const pick=(sel)=>{const e=sec.querySelector(sel); if(!e) return null; const b=e.getBoundingClientRect(); const c=getComputedStyle(e);
      return {sel, h:Math.round(b.height), w:Math.round(b.width), top:Math.round(b.top), pad:c.padding, mb:c.marginBottom, fs:c.fontSize, lh:c.lineHeight, ff:c.fontFamily.split(',')[0]};};
    const h2=sec.querySelector('h2');
    return {
      secH: Math.round(sec.getBoundingClientRect().height), pad: cs.padding, top:Math.round(sec.getBoundingClientRect().top),
      h2: h2 && {h:Math.round(h2.getBoundingClientRect().height), fs:getComputedStyle(h2).fontSize, lh:getComputedStyle(h2).lineHeight, mb:getComputedStyle(h2).marginBottom, lines: Math.round(h2.getBoundingClientRect().height/parseFloat(getComputedStyle(h2).lineHeight))},
      head: pick('[class*=head]'),
      script: pick('[class*=script]'),
      divider: pick('[class*=divider]'),
      marquee: pick('[class*=marquee]'),
      card: pick('[class*=card]'),
    };
  });
  console.log(w, JSON.stringify(r));
  await p.close();
}
await b.close();
