const fs=require('fs'),p=require('path'),cp=require('child_process'),{once}=require('events')
const job=p.resolve(process.argv[2]||'.')
const {chrome,ffmpeg,ffprobe}=require('./setup.cjs')
const file=name=>p.join(job,name)
const probe=f=>JSON.parse(cp.execFileSync(ffprobe,['-v','error','-show_streams','-show_format','-of','json',f]))
const stamp=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23).replace('.',',')
async function main(){
 const {voice,cues,shots}=JSON.parse(fs.readFileSync(file('edit.json')))
 const audio=file(voice),info=probe(audio),duration=+info.format.duration
 if(!info.streams.some(s=>s.codec_type==='audio')||!(duration>0))throw Error('Invalid narration')
 if(shots[0]?.at!==0||shots.some((s,i)=>!Number.isFinite(s.at)||s.at>=duration||i&&s.at<=shots[i-1].at))throw Error('Shot timing')
 if(!cues.length||cues.some(([a,b,t],i)=>!Number.isFinite(a+b)||a<0||b<=a||b>duration+.04||!t.trim()||i&&a<cues[i-1][1]))throw Error('Caption timing')
 const out=fs.mkdtempSync(file('render-')),dest=out+'/short.mp4'
 fs.writeFileSync(out+'/short.srt',cues.map(([a,b,t],i)=>[i+1,stamp(a)+' --> '+stamp(b),t,''].join('\n')).join('\n'))
 const dir=process.env.KOSA_FONTS||([__dirname,p.join(require('os').homedir(),'.cache/kosa-sin-shorts/fonts')].find(d=>['samantha.ttf','sl-madhura.ttf'].every(f=>fs.existsSync(p.join(d,f))))||__dirname)
 const font=f=>fs.readFileSync(f,'base64')
 const fonts=['samantha.ttf','sl-madhura.ttf'].every(f=>fs.existsSync(p.join(dir,f)))?{SamanthaLocal:font(p.join(dir,'samantha.ttf')),MadhuraLocal:font(p.join(dir,'sl-madhura.ttf'))}:{NotoLocal:font('node_modules/@fontsource/noto-sans-sinhala/files/noto-sans-sinhala-sinhala-800-normal.woff2')}
 console.log(out,Object.keys(fonts))
 const browser=await require('playwright').chromium.launch({executablePath:chrome,args:['--enable-unsafe-swiftshader']})
 let enc
 try{
 const page=await browser.newPage({viewport:{width:1080,height:1920}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e))
 await page.route('**/*',r=>{
 const url=r.request().url()
 if(url==='https://kosa.invalid/')return r.fulfill({contentType:'text/html',body:'<canvas width="1080" height="1920"></canvas>'})
 if(/^https:\/\/kosa\.invalid\/three\.(module|core)\.js$/.test(url))return r.fulfill({path:'node_modules/three/build/'+p.basename(url),contentType:'text/javascript'})
 return r.abort()
 })
 await page.goto('https://kosa.invalid/')
 await page.addScriptTag({path:'lettering.js'})
 await page.addScriptTag({path:file('scene.js')})
 await page.evaluate(async ({shots,fonts,cues})=>{
 await setupLetters(fonts)
 const canvas=document.querySelector('canvas'),g=canvas.getContext('2d')
 const draw=await window.build(await import('/three.module.js'),g,shots)
 window.frame=t=>{
 const i=shots.findLastIndex(s=>s.at<=t)
 g.save();draw(t,i,t-shots[i].at);g.restore()
 const cue=cues.find(([a,b])=>a<=t&&t<b)
 if(cue){
 g.textAlign='center'
 let n=94
 while(n>=64&&drawLabel(g,cue[2],0,0,n,'white',Infinity,false,true)>850)n-=2
 if(n<64)throw Error('Split caption: '+cue[2])
 drawLabel(g,cue[2],520,1370,n,cue[3]?'#ffdb45':'#fffdf4',Infinity)
 }
 return canvas.toDataURL('image/jpeg',.965).split(',')[1]
 }
 },{shots,fonts,cues})
 enc=cp.spawn(ffmpeg,['-v','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','pipe:0','-i',audio,'-map','0:v','-map','1:a:0','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',dest],{stdio:['pipe','ignore','inherit']})
 const done=once(enc,'close')
 for(let n=0;n<Math.ceil(duration*30);n++){
 const data=Buffer.from(await page.evaluate(t=>window.frame(t),n/30),'base64')
 if(errors.length)throw errors[0]
 if(!enc.stdin.write(data))await once(enc.stdin,'drain')
 }
 enc.stdin.end()
 if((await done)[0])throw Error('Encoding failed')
 const result=probe(dest),v=result.streams.find(s=>s.codec_type==='video'),a=result.streams.find(s=>s.codec_type==='audio')
 if(v.width!==1080||v.height!==1920||!a||![a,v].every(s=>Math.abs(+s.duration-duration)<.1))throw Error('Stream check failed')
 for(const [i,s] of shots.entries()){
 const end=shots[i+1]?.at??duration
 for(const [k,t] of [s.at,(s.at+end)/2,Math.max(s.at,end-.067)].entries())
 cp.execFileSync(ffmpeg,['-v','error','-ss',String(Math.floor(t*30)/30),'-i',dest,'-frames:v','1','-vf','scale=360:640',out+'/'+i+'-'+k+'.jpg'])
 }
 console.log(dest)
 }finally{if(enc&&enc.exitCode===null)enc.kill();await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
