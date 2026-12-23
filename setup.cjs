const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os')
process.chdir(__dirname)
const run=(c,args)=>cp.execFileSync(c,args,{stdio:'inherit'})
const has=p=>fs.existsSync(p)
if(+process.versions.node.split('.')[0]<20)throw Error('Use Node 20+')
if(Object.entries(require('./package.json').dependencies).some(([name,v])=>{
 try{return require('./node_modules/'+name+'/package.json').version!==v}catch{return true}
}))run(process.platform==='win32'?'npm.cmd':'npm',['install','--ignore-scripts','--no-audit','--no-fund'])
const chrome=process.env.KOSA_BROWSER||['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium',require('playwright').chromium.executablePath()].find(has)
if(!chrome)run(process.execPath,[require.resolve('playwright/cli'),'install','chromium'])
const bin=name=>{
 if(cp.spawnSync(name,['-version']).status===0)return name
 const file=require('@'+name+'-installer/'+name).path
 if(process.platform!=='win32'&&!(fs.statSync(file).mode&64))fs.chmodSync(file,0o755)
 cp.execFileSync(file,['-version'])
 return file
}
const runtime={chrome:chrome||require('playwright').chromium.executablePath(),ffmpeg:bin('ffmpeg'),ffprobe:bin('ffprobe')}
const base=path.join(os.homedir(),'.cache','kosa-sin-shorts')
const roots=['.agents/skills','.codex/skills','.gemini/antigravity/skills'].map(x=>path.join(os.homedir(),x))
async function setup(){
 const refs={}
 await Promise.all(Object.entries(require('./sources.json')).map(async ([name,[url,sha]])=>{
 const file=path.join(base,name,'SKILL.md')
 const existing=roots.map(r=>path.join(r,name,'SKILL.md')).find(has)
 if(existing){refs[name]=existing;return}
 const valid=b=>require('crypto').createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')===sha
 if(!has(file)||!valid(fs.readFileSync(file))){
 const data=await new Promise((res,rej)=>cp.execFile('curl',['-fsSL','--retry','2',url],{encoding:'buffer'},(e,b)=>e?rej(e):res(b)))
 if(!valid(data))throw Error('Source mismatch '+name)
 fs.mkdirSync(path.dirname(file),{recursive:true})
 fs.writeFileSync(file,data)
 console.log('Added',name)
 }
 refs[name]=file
 }))
 console.log(JSON.stringify({runtime,refs},null,2))
}
if(require.main===module)setup().catch(e=>{console.error(e);process.exitCode=1})
module.exports=runtime
