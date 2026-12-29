import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport:{width:1536,height:1200},
  userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
await p.goto('https://thepizzamaker.com.au/', {waitUntil:'domcontentloaded', timeout:90000});
await p.waitForTimeout(3500);
const nav = p.locator('header li', {hasText:'Locations'}).first();
await nav.hover(); await p.waitForTimeout(1500);
const r = await p.evaluate(()=>{
  const out=[];
  document.querySelectorAll('header *').forEach(el=>{
    const cs=getComputedStyle(el); const R=el.getBoundingClientRect();
    if(R.height>200 && R.width>300 && cs.position==='absolute'){
      out.push({cls:el.className.toString().slice(0,60), h:Math.round(R.height), top:Math.round(R.top),
        ch:el.clientHeight, sh:el.scrollHeight, ov:cs.overflowY, mh:cs.maxHeight,
        cols:getComputedStyle(el).columnCount, disp:cs.display, gt:cs.gridTemplateColumns?.slice(0,50)});
    }
  });
  return out;
});
console.log(JSON.stringify(r,null,1));
await b.close();
