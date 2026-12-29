import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport:{width:1536,height:1200} });
await p.goto('http://localhost:5173/', {waitUntil:'networkidle'});
await p.locator('header li', {hasText:'Locations'}).first().hover(); await p.waitForTimeout(900);
const r = await p.evaluate(()=>{
  const m=document.querySelector('header [class*=megaPanel], header [class*=mega]');
  const R=m.getBoundingClientRect(); const cs=getComputedStyle(m);
  const links=[...m.querySelectorAll('a')].map(a=>({t:a.textContent.trim(),h:Math.round(a.getBoundingClientRect().height),top:Math.round(a.getBoundingClientRect().top),fs:getComputedStyle(a).fontSize,lh:getComputedStyle(a).lineHeight,pad:getComputedStyle(a).padding}));
  const cols=[...m.children].map(c=>{const b=c.getBoundingClientRect();return{cls:c.className.toString().slice(0,30),h:Math.round(b.height),n:c.querySelectorAll('a').length};});
  return {cls:m.className.toString(),w:Math.round(R.width),h:Math.round(R.height),top:Math.round(R.top),pad:cs.padding,gap:cs.gap,gt:cs.gridTemplateColumns,links,cols};
});
console.log(JSON.stringify(r,null,1));
await b.close();
