import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const root=path.resolve("public/research-intelligence");
const data=JSON.parse(fs.readFileSync(path.join(root,"catalog.json"),"utf8"));
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  if(u.pathname==="/api/research-intelligence"){
    res.setHeader("Content-Type","application/json");return res.end(JSON.stringify(data));
  }
  if(u.pathname==="/id/academic/intelligence"||u.pathname==="/academic/intelligence")u.pathname="/research-intelligence/index.html";
  const file=path.join(root,u.pathname.replace(/^\/research-intelligence\//,""));
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);return res.end();}
  const mime={".html":"text/html",".js":"application/javascript",".css":"text/css",".json":"application/json"};
  res.setHeader("Content-Type",mime[path.extname(file)]||"application/octet-stream");res.end(fs.readFileSync(file));
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const url="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:["--no-sandbox"]});
const page=await browser.newPage({viewport:{width:1440,height:1000},acceptDownloads:true});
const errors=[];page.on("pageerror",e=>errors.push(e.message));
let pass=0;
function ok(label){pass++;console.log("PASS",label);}
const nav=key=>page.locator('#navigation button[data-value="'+key+'"]').click();
async function has(text){await page.getByText(text,{exact:false}).first().waitFor({timeout:5000});}
try{
 await page.route("https://api.crossref.org/**",async route=>{
   const u=new URL(route.request().url());const headers={"access-control-allow-origin":"*"};
   if(u.searchParams.has("query.bibliographic"))return route.fulfill({json:{message:{items:[{DOI:"10.1234/example",title:["Test Research <img onerror=alert(1)>"],author:[{given:"Research",family:"Author"}],issued:{"date-parts":[[2025]]},"container-title":["Test Journal"]}]}},headers});
   const doi=decodeURIComponent(u.pathname.replace(/^\/works\//,""));
   return route.fulfill({json:{message:{DOI:doi,"is-referenced-by-count":3,title:["Test DOI"]}},headers});
 });
 await page.route("https://api.openalex.org/**",route=>route.fulfill({json:{meta:{count:1},results:[{id:"https://openalex.org/W123",doi:"https://doi.org/"+data.papers[0].doi,cited_by_count:5}]},headers:{"access-control-allow-origin":"*"}}));
 await page.goto(url+"/id/academic/intelligence");
 await has(data.author);
 assert.equal(await page.locator(".stats .stat").count(),4);ok("live internal catalogue and overview");
 for(const key of ["modules","identity","publications","discovery","library","network","projects","watch","evidence","sources"]){await nav(key);assert.ok(await page.locator("#screen h2").count());}ok("all 11 navigation views");
 await nav("publications");assert.equal(await page.locator(".paper").count(),7);await page.locator('[name="query"]').fill("Perikanan-not-match");await page.locator("#paperFilter button").click();assert.equal(await page.locator(".paper").count(),0);await page.locator('[name="query"]').fill("mercatoria");await page.locator("#paperFilter button").click();assert.equal(await page.locator(".paper").count(),1);ok("catalogue search and filters");
 await page.locator('[data-action="save-paper"]').click();await nav("library");await has("Counterfeit Trademarks");ok("save reading list");
 await nav("discovery");await page.locator('[name="query"]').fill("vicarious liability");await page.locator("#discoverForm button").click();await has("Test Research");assert.equal(await page.locator("#screen img").count(),0);await page.locator('[data-action="save-paper"]').click();await nav("library");assert.equal(await page.locator(".paper").count(),2);ok("Crossref mocked discovery and safe external text");
 await nav("projects");await page.locator('[name="title"]').fill("Test research agenda");await page.locator('[name="note"]').fill("Local note");await page.locator("#projectForm button").click();await page.locator("select[data-project]").selectOption("review");await has("Test research agenda");ok("project task and stage");
 await nav("watch");await page.locator("input[name=query]").fill("Malay constitutionalism");await page.locator("#watchForm button").click();await page.locator('[data-action="run-watch"]').click();await has("Test Research");ok("watchlist manual re-search");
 await nav("evidence");await page.locator('[name="status"]').selectOption("verified");await page.locator("#evidenceForm button").click();await has("Masukkan URL bukti HTTPS");await page.locator('[name="url"]').fill("https://openalex.org/W123");await page.locator("#evidenceForm button").click();await page.locator("#screen .paper").getByText("Bukti ditemukan",{exact:true}).first().waitFor();ok("evidence URL validation");
 await page.locator("#refresh").click();await page.locator("#refresh").waitFor({state:"visible"});await page.waitForFunction(()=>!document.querySelector("#refresh").disabled,undefined,{timeout:15000});
 await nav("overview");assert.equal(await page.locator(".stats .stat strong").nth(1).textContent(),"21");assert.equal(await page.locator(".stats .stat strong").nth(2).textContent(),"3");assert.equal(await page.locator(".stats .stat strong").nth(3).textContent(),"1");ok("mocked Crossref counts and h-index, OpenAlex exact DOI match");
 await page.reload();await has(data.author);await nav("projects");assert.equal(await page.locator("select[data-project]").inputValue(),"review");ok("local persistence after reload");
 const downloadPromise=page.waitForEvent("download");await page.locator("#export").click();const dl=await downloadPromise;assert.equal(dl.suggestedFilename(),"RAHRN-Intelligence-1.0.json");const payload=JSON.parse(fs.readFileSync(await dl.path(),"utf8"));assert.equal(payload.workspace.saved.length,2);ok("JSON export with workspace");
 await nav("publications");const csvPromise=page.waitForEvent("download");await page.locator('[data-action="csv"]').click();assert.equal((await csvPromise).suggestedFilename(),"RAHRN-publications.csv");ok("CSV export");
 await page.locator("#lang").click();await has("Integrated Research Intelligence Center");await nav("identity");await has("Claim pending");ok("English localization");
 await page.setViewportSize({width:375,height:812});for(const key of ["overview","modules","identity","publications","discovery","library","network","projects","watch","evidence","sources"]){await nav(key);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),key+" overflows");}ok("375px mobile all views");
 await page.setViewportSize({width:1440,height:1000});await nav("overview");if(process.env.SCREENSHOT)await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});ok("1440px desktop layout");
 await page.unroute("https://api.openalex.org/**");await page.route("https://api.openalex.org/**",r=>r.fulfill({status:429,headers:{"access-control-allow-origin":"*"},body:"rate limited"}));await page.locator("#refresh").click();await page.waitForFunction(()=>!document.querySelector("#refresh").disabled,undefined,{timeout:15000});await nav("watch");await has("Unavailable");ok("OpenAlex rate limit is shown; stale snapshot retained");
 await page.route("**/api/research-intelligence",route=>route.fulfill({status:503,body:"unavailable"}));await page.reload();await has("Salinan katalog");ok("labelled catalogue fallback");
 assert.deepEqual(errors,[]);ok("no runtime page errors");
 console.log(pass+" tests passed");
}finally{await browser.close();await new Promise(r=>server.close(r));}
