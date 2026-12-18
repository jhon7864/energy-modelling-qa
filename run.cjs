const pw=require('playwright'), fs=require('node:fs'), assert=require('node:assert/strict');
const server=require('../server.cjs');
const cases=[];
const test=(name,expected,run)=>cases.push({name,expected,run});
const note='[data-note="0"]';
test('Skip link preserves notes','My notes',async({p,go})=>{
 await go('notes');await p.locator('.skip').focus();await p.keyboard.press('Enter');
 await p.waitForFunction(()=>location.hash==='#study'||document.activeElement.id==='study');
 return p.innerText('#panel h2');
});
test('Search by displayed label',true,async({p,search})=>{
 await search('Session 01');return p.isVisible('#results a[href="#session-1"]');
});
test('Keep first blank line','\nGrid',async({p,go})=>{
 await go('notes');await p.fill(note,'\nGrid');await p.reload();return p.inputValue(note);
});
test('Independent tabs retain edits','Alpha / Beta',async({p,go,url})=>{
 await go('notes');const b=await p.context().newPage();await b.goto(url+'#notes');
 await p.fill(note,'Alpha');await b.fill('[data-note="1"]','Beta');await b.close();await p.reload();
 return await p.inputValue(note)+' / '+await p.inputValue('[data-note="1"]');
});
test('Failed storage stays visible beside note','Storage unavailable',async({p,go})=>{
 await p.addInitScript(()=>{Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')}});
 await go('notes');await p.fill(note,'Draft');await p.click('#tabs a[href="#sessions"]');
 await p.waitForSelector('#expand');await p.click('#tabs a[href="#notes"]');await p.waitForSelector('#export');
 assert.equal(await p.inputValue(note),'Draft');assert(await p.isVisible('#warning'));
 return p.locator('.status').first().innerText();
});
test('Keyboard focus follows Next session',true,async({p,go})=>{
 await go('session-1');await p.press('#session-1 a[href="#session-2"]','Enter');
 await p.waitForSelector('#session-2[open]');return p.evaluate(()=>!!document.activeElement.closest('#session-2'));
});
test('Print long unbroken note',0,async({p,go})=>{
 await go('notes');await p.fill(note,'W'.repeat(300));await p.emulateMedia({media:'print'});
 await p.waitForSelector('.printNote');return p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
});
test('Search excludes internal fragments',0,async({p,search})=>{
 await search('#resource-');return p.locator('#results a').count();
});
test('Search opens the selected overview topic',true,async({p,search})=>{
 await p.setViewportSize({width:375,height:600});await search('Future electricity markets');
 await p.locator('#results a').filter({hasText:'Future electricity markets'}).click();
 await p.waitForSelector('.topic');await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 const b=await p.locator('.topic h3').filter({hasText:'Future electricity markets'}).boundingBox();
 return b.y>=0&&b.y+b.height<=600;
});
test('Modified slash does not launch search',false,async({p,go})=>{
 await go();await p.keyboard.press('Control+/');return p.isVisible('#find');
});
test('Initial session count',7,async({p,go})=>{await go();return p.locator('details').count()});
test('Initial percentage','0%',async({p,go})=>{await go();return p.innerText('#percent')});
test('Expand all',7,async({p,go})=>{await go();await p.click('#expand');return p.locator('details[open]').count()});
test('Collapse all',0,async({p,go})=>{await go();await p.click('#expand');await p.click('#expand');return p.locator('details[open]').count()});
test('First completion','14%',async({p,go})=>{await go('session-1');await p.click('[data-finish="0"]');return p.innerText('#percent')});
test('Undo completion','0%',async({p,go})=>{await go('session-1');for(let i=0;i<2;i++)await p.click('[data-finish="0"]');return p.innerText('#percent')});
test('Finish all seven','100% #notes',async({p,go})=>{
 await go();await p.click('#expand');for(let i=0;i<7;i++)await p.click('[data-finish="'+i+'"]');
 return await p.innerText('#percent')+' '+await p.getAttribute('#resume','href');
});
test('Resume after reload','#session-2',async({p,go})=>{await go('session-1');await p.click('[data-finish="0"]');await p.reload();return p.getAttribute('#resume','href')});
test('Checklist persists',true,async({p,go})=>{await go();await p.check('[data-task="0"]');await p.reload();return p.isChecked('[data-task="0"]')});
test('All resources',8,async({p,go})=>{await go('resources');return p.locator('.resource').count()});
test('All overview topics',3,async({p,go})=>{await go('overview');return p.locator('.topic').count()});
test('Case-insensitive topic search',true,async({p,search})=>{await search('eTaP');return p.isVisible('#results a[href="#session-4"]')});
test('Unmatched query',true,async({p,search})=>{await search('QZ99ZQ99');return (await p.innerText('#results')).includes('No matches')});
test('Escape closes search',false,async({p,go})=>{await go();await p.click('#search');await p.keyboard.press('Escape');await p.waitForSelector('#find',{state:'hidden'});return p.isVisible('#find')});
for(const n of [0,19999,20000,20001])test('Note length '+n,Math.min(n,20000),async({p,go})=>{
 await go('notes');await p.fill(note,'a');await p.fill(note,'x'.repeat(n));await p.reload();return (await p.inputValue(note)).length;
});
for(const n of [0,1,7,8])test('Session link '+n,n===1||n===7?[n]:[],async({p,go})=>{
 await go('session-'+n);return p.locator('details[open]').evaluateAll(ds=>ds.map(d=>+d.id.split('-')[1]));
});
test('Unicode and literal symbols','Δ & <grid> ☀',async({p,go})=>{await go('notes');await p.fill(note,'Δ & <grid> ☀');await p.reload();return p.inputValue(note)});
test('Note download',true,async({p,go})=>{
 await go('notes');await p.fill(note,'Solar 47');const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#export')]);
 return dl.suggestedFilename()==='Module-2-notes.txt'&&fs.readFileSync(await dl.path(),'utf8').includes('Solar 47');
});
test('Mobile menu',true,async({p,go})=>{await p.setViewportSize({width:375,height:760});await go();await p.click('#menu');return p.isVisible('#navigation')});
test('Narrow screen overflow',0,async({p,go})=>{await p.setViewportSize({width:320,height:700});await go();return p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)});
async function run(engine,build){
 const url='http://127.0.0.1:'+server.address().port+'/'+build;
 const browser=await pw[engine].launch({timeout:25000,...(engine==='chromium'&&process.env.CHROME?{channel:'chrome',args:['--disable-gpu']}: {})});
 const results=[],version=browser.version();
 try{
 for(const [i,t] of cases.entries()){
  const id='TC-'+String(i+1).padStart(2,'0'),p=await (await browser.newContext({viewport:{width:1280,height:800}})).newPage();
  p.setDefaultTimeout(6500);
  const go=(hash='')=>p.goto(url+(hash?'#'+hash:''));
  const search=async s=>{await go();await p.click('#search');await p.fill('#query',s)};
  let actual,status='PASS';
  try{actual=await t.run({p,url,go,search});assert.deepEqual(actual,t.expected)}
  catch(e){status=actual===undefined?'ERROR':'FAIL';if(status==='ERROR')actual=e.message.slice(0,220);console.log(engine,build,id,status,actual)}
  const row={id,name:t.name,expected:t.expected,actual,status};
  if((status!=='PASS'||i<10)&&engine==='chromium'){
    row.image='evidence/'+build+'-'+id+'.png';await p.screenshot({path:row.image});
  }
  results.push(row);await p.context().close();
 }
 }finally{await browser.close()}
 fs.writeFileSync('reports/'+engine+'-'+build+'.json',JSON.stringify({engine,version,build,date:new Date(),results},null,2));
 console.log(engine,version,build,results.filter(x=>x.status==='PASS').length+'/'+results.length);
 if(results.some(x=>x.status==='ERROR'||(build==='candidate'&&x.status!=='PASS')))process.exitCode=1;
}
server.listen(0,'127.0.0.1',async()=>{
 try{for(const build of (process.argv[2]?[process.argv[2]]:['original','candidate']))
 await Promise.all((process.env.ENGINES||'chromium,firefox').split(',').map(e=>run(e,build)))}
 catch(e){console.error(e);process.exitCode=1}finally{server.close()}
});


