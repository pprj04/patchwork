const {chromium}=require('playwright');
const path = require('node:path');
const fs=require('fs');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const dir=path.join(__dirname, 'patchwork-prototype-checks');fs.mkdirSync(dir,{recursive:true});
 await page.goto('http://127.0.0.1:4317/#/pages');
 const routes=[...new Set(await page.locator('.catalog-group a').evaluateAll(a=>a.map(x=>x.hash)))];
 for(const route of routes){await page.goto('http://127.0.0.1:4317/'+route);await page.locator('main h1').first().waitFor();const title=await page.locator('main h1').first().innerText();if(title.includes('isn’t here'))throw Error('Missing route '+route);if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error('Desktop overflow '+route)}
 console.log('Desktop routes checked:',routes.length);
 await page.goto('http://127.0.0.1:4317/#/projects/new');
 await page.locator('[name="name"]').fill('Prototype QA');await page.getByRole('button',{name:'Create demo project'}).click();await page.waitForURL('**/#/settings/environments');
 await page.goto('http://127.0.0.1:4317/#/missions/new');await page.locator('[name="title"]').fill('QA checkout mission');await page.getByRole('button',{name:'Start demo mission'}).click();await page.waitForURL('**/#/office');
 await page.frameLocator('#office-frame').locator('.pw-agent').first().waitFor();
 if(await page.frameLocator('#office-frame').locator('.pw-agent').count()!==5)throw Error('Wrong agent count');
 await page.getByRole('button',{name:'Simulate a bug'}).click();
 await page.waitForFunction(()=>window.Patchwork.getState().phase===1);
 await page.screenshot({path:dir+'/office-desktop.png',fullPage:true});
 await page.goto('http://127.0.0.1:4317/#/tests');await page.getByRole('searchbox').fill('negative');if(await page.locator('tbody tr:visible').count()!==1)throw Error('Search broken');
 await page.goto('http://127.0.0.1:4317/#/requirements');await page.getByRole('button',{name:'Add requirement'}).click();await page.locator('[name="rule"]').fill('A discount must not exceed the subtotal.');await page.getByRole('button',{name:'Save requirement draft'}).click();if(!(await page.locator('tbody').innerText()).includes('A discount must not exceed'))throw Error('Requirement not saved');
 await page.goto('http://127.0.0.1:4317/#/fixes/FIX-008');await page.getByRole('button',{name:'Approve demo candidate'}).click();
 if(!(await page.locator('main').innerText()).includes('Approved in demo'))throw Error('Approval state missing');
 await page.screenshot({path:dir+'/fix-desktop.png',fullPage:true});
 await page.goto('http://127.0.0.1:4317/#/pages');await page.screenshot({path:dir+'/directory-desktop.png',fullPage:true});
 await page.setViewportSize({width:390,height:844});
 for(const route of routes){await page.goto('http://127.0.0.1:4317/'+route);await page.locator('main h1').first().waitFor();if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error('Mobile overflow '+route)}
 await page.goto('http://127.0.0.1:4317/#/office');await page.frameLocator('#office-frame').locator('.pw-agent').first().waitFor();await page.screenshot({path:dir+'/office-mobile.png',fullPage:true});
 await page.getByRole('button',{name:'Toggle navigation'}).click();await page.locator('.sidebar .nav a[href="#/missions"]').click();await page.waitForURL('**/#/missions');
 console.log('Mobile routes checked:',routes.length);
 console.log('WebMCP native support:',await page.evaluate(()=>!!document.modelContext?.registerTool));
 if(errors.length)throw Error(errors.join('\n'));
 console.log('PASS: all routes, project creation, mission assignment, five agents, task status events, search, requirement draft, candidate review, mobile navigation, no runtime errors.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
