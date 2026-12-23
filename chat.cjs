// Headless export of a local script and voice recording. No uploads.
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
async function render(){
 const [plan,audio,folder]=process.argv.slice(2).map(f=>path.resolve(f))
 if(!folder)throw Error('node chat.cjs PLAN VOICE NEW_OUTPUT_FOLDER')
 const text=fs.readFileSync(plan,'utf8')
 if(!text.trim()||!fs.statSync(audio).isFile())throw Error('Missing input')
 const {chrome}=require('./setup.cjs')
 const browser=await require('playwright').chromium.launch({executablePath:chrome})
 try{
 const page=await browser.newPage({acceptDownloads:true})
 page.on('pageerror',error=>console.error(error.message))
 await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href)
 await page.waitForFunction(()=>ready)
 await page.fill('#story',text)
 await page.setInputFiles('#voice',audio)
 await page.waitForFunction(()=>buffer&& !busy,null,{timeout:45000})
 const seconds=await page.evaluate(()=>{plan();return duration})
 await page.click('#save')
 await page.waitForFunction(()=>document.querySelector('#links a')||!busy,null,{timeout:seconds*1500+30000})
 await page.waitForSelector('#links a',{timeout:5000}).catch(async()=>{throw Error(await page.innerText('#status'))})
 fs.mkdirSync(folder)
 for(const a of await page.locator('#links a').all()){
 const [download]=await Promise.all([page.waitForEvent('download'),a.click()])
 const file=path.join(folder,path.basename(download.suggestedFilename()))
 await download.saveAs(file)
 console.log(file)
 }
 }finally{await browser.close()}
}
render().catch(e=>{console.error(e.message);process.exitCode=1})
