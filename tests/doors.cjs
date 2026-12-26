const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { pathToFileURL } = require('node:url');
const { join } = require('node:path');

test('all traffic splits show the actual buyer count and can be reversed offline', async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({offline:true,locale:'ja',viewport:{width:320,height:700}});
  await page.goto(pathToFileURL(join(__dirname,'../doors.html')).href);
  const count = () => page.innerText('#sum');
  assert.equal(await count(),'13 / 100');
  const groups = page.locator('#groups button');
  assert.match(await groups.nth(2).getAttribute('aria-label'),/裏口で2人購入。次は表口へ/);
  await groups.nth(2).press('Space');
  assert.equal(await count(),'16 / 100');
  await page.click('#lang');
  assert.match(await page.innerText('#outcome'),/1 fewer/);
  assert.match(await groups.nth(2).getAttribute('aria-label'),/Front, 5 buyers. Switch to back/);
  await groups.nth(3).press('Enter');
  assert.equal(await count(),'19 / 100');
  await page.click('#same');
  assert.equal(await count(),'22 / 100');
  for(let mask=0;mask<32;mask++){
    const buyers=await page.evaluate(mask=>{
      document.querySelectorAll('#groups button').forEach((b,i)=>{
        if((b.dataset.front==='true')!==!!(mask & (1<<i)))b.click();
      });
      return document.querySelectorAll('.buy').length;
    },mask);
    assert.equal(buyers,10+3*mask.toString(2).replaceAll('0','').length);
    assert.equal(await count(),buyers+' / 100');
  }
  await page.click('#reset');
  assert.equal(await count(),'13 / 100');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
});
