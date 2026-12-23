// Run locally. Generate a portable shot plan, captions, voice analysis and optional movie.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),{pathToFileURL}=require('node:url')
async function render(){
 const [input,audio,folder]=process.argv.slice(2,5).map(f=>path.resolve(f))
 if(!folder)throw Error('node chat.cjs PLAN_OR_SCRIPT VOICE NEW_OUTPUT_FOLDER [--plan-only]')
 let text=fs.readFileSync(input,'utf8').trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim()
 if(!text||!fs.statSync(audio).isFile())throw Error('Missing input')
 const {chrome}=require('./setup.cjs')
 const browser=await require('playwright').chromium.launch({executablePath:chrome})
 try{
 fs.mkdirSync(folder)
 const page=await browser.newPage({acceptDownloads:true})
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href)
 await page.waitForFunction(()=>ready)
 const obj=/^[{[]/.test(text)?JSON.parse(text):null
 const shots=Array.isArray(obj)?obj:obj?.shots
 const srt=path.join(path.dirname(audio),path.parse(audio).name+'.srt')
 const timed=obj?.cues||obj?.anchors||shots?.some(s=>s.at!=null)
 const useSrt=!timed&&fs.existsSync(srt)
 if(!timed&&!useSrt&&process.env.KOSA_ASR!=='off'){
 const dest=path.join(folder,'alignment.json')
 const spoken=obj?text:text.replace(/^[\s\S]{0,350}?voice[\s-]*over\s+script\s*[:–—-]?\s*/i,'').replace(/[\p{Extended_Pictographic}\ufe0f]+/gu,' ').replace(/[“”]/g,'').trim()
 const sourceFile=path.join(folder,'source.txt')
 fs.writeFileSync(sourceFile,spoken)
 const lang=process.env.KOSA_LANGUAGE||(/[\u0D80-\u0DFF]/.test(spoken)?'si':'en')
 const result=cp.spawnSync(process.env.KOSA_PYTHON||'python3',[path.join(__dirname,'align.py'),sourceFile,audio,dest,'--language',lang],{encoding:'utf8',timeout:300000})
 if(result.status===0){text=fs.readFileSync(dest,'utf8');console.log(result.stdout.trim())}
 else console.warn('Local transcription unavailable. Using speech activity and script estimates.',result.error?.message||result.stderr?.trim().split('\n').at(-1))
 }
 await page.fill('#story',text)
 await page.setInputFiles('#voice',audio)
 await page.waitForFunction(()=>buffer&&!busy,null,{timeout:45000})
 if(useSrt){await page.setInputFiles('#subFile',srt);await page.waitForFunction(()=>imported!==null,null,{timeout:5000})}
 const job=await page.evaluate(()=>{
 plan()
 for(const s of scenes)for(const t of [s.at,s.impact,s.end-.01])frame(Math.max(s.at,t))
 seek.value=0
 return {plan:savePlan(),srt:subs()}
 })
 fs.writeFileSync(path.join(folder,'plan.json'),JSON.stringify(job.plan,null,2))
 fs.writeFileSync(path.join(folder,'voice-map.json'),JSON.stringify(job.plan.analysis,null,2))
 fs.writeFileSync(path.join(folder,'KOSA.si.srt'),job.srt)
 console.log(job.plan.shots.length,'shots',job.plan.analysis.mode,job.plan.analysis.wordMatches,'word matches')
 if(errors.length)throw Error(errors.join('\n'))
 if(process.argv.includes('--plan-only'))return
 await page.click('#save')
 await page.waitForFunction(()=>document.querySelector('#links a')||!busy,null,{timeout:job.plan.duration*1500+30000})
 await page.waitForSelector('#links a',{timeout:5000}).catch(async()=>{throw Error(await page.innerText('#status'))})
 if(errors.length)throw Error(errors.join('\n'))
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#links a').first().click()])
 const file=path.join(folder,path.basename(download.suggestedFilename()))
 await download.saveAs(file)
 console.log(file)
 }finally{await browser.close()}
}
render().catch(e=>{console.error(e.message);process.exitCode=1})
