import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport:{width:1536,height:1200},
  userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
await p.goto('https://thepizzamaker.com.au/', {waitUntil:'domcontentloaded', timeout:90000});
await p.waitForTimeout(3500);
await p.locator('header li', {hasText:'Locations'}).first().hover(); await p.waitForTimeout(1200);
const r = await p.evaluate(()=>{
  const m=document.querySelector('.piz-locations-mega-dropdown');
  const R=m.getBoundingClientRect(); const cs=getComputedStyle(m);
  const items=[...m.querySelectorAll('a')].map(a=>({t:a.textContent.trim(), h:Math.round(a.getBoundingClientRect().height), top:Math.round(a.getBoundingClientRect().top)}));
  const cols=[...m.children].map(c=>{const b=c.getBoundingClientRect();return {cls:c.className.toString().slice(0,40), h:Math.round(b.height), top:Math.round(b.top), n:c.querySelectorAll('a').length};});
  return {w:Math.round(R.width),h:Math.round(R.height),top:Math.round(R.top),pad:cs.padding,gap:cs.gap,items,cols};
});
console.log(JSON.stringify(r,null,1));
await b.close();
