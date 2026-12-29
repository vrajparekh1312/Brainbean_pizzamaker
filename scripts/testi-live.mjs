import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport:{width:390,height:900},
  userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});
await p.goto('https://thepizzamaker.com.au/', {waitUntil:'domcontentloaded', timeout:90000});
await p.waitForTimeout(3500);
const r = await p.evaluate(()=>{
  const out=[];
  document.querySelectorAll('*').forEach(el=>{
    const R=el.getBoundingClientRect();
    if(R.height>0 && /testimonial|review/i.test(el.className.toString()) && R.height<3000){
      const c=getComputedStyle(el);
      out.push({cls:el.className.toString().slice(0,60), tag:el.tagName, h:Math.round(R.height), w:Math.round(R.width),
        top:Math.round(R.top+window.scrollY), pad:c.padding, mb:c.marginBottom, mt:c.marginTop, fs:c.fontSize, lh:c.lineHeight, txt:el.tagName.match(/^(H1|H2|H3|P|SPAN|DIV)$/)?el.textContent.trim().slice(0,30):''});
    }
  });
  return out;
});
r.forEach(x=>console.log(JSON.stringify(x)));
await b.close();
