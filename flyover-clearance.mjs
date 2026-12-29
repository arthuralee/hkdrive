// Keep separate counts for real centreline crossings and overlapping ribbons.
// The latter need inspection at merges, where sharing a surface can be valid.
import {readFileSync,writeFileSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const read=path=>JSON.parse(readFileSync(path))
const baseline=read('flyover-clearance.json')
const file='../clearance-rows.json',report='../clearance-summary.json'
if(!process.argv[2]){
 rmSync(report,{force:true});rmSync(file,{force:true})
 try{
  execFileSync(process.execPath,['flyover-headroom-check.mjs','--ways='+baseline.ways.join(','),'--sweep='+file,'--output='+report],{stdio:['ignore','ignore','inherit']})
 }catch(e){
  if(e.status!==1||!read(report).failures.length||read(report).uncheckedSpans.length)throw e
 }
}
const sites=new Map()
for(const r of read(process.argv[2]||file)){
 const key=r.lower+'/'+r.upper
 if(!sites.has(key))sites.set(key,{way:r.lower,other:r.upper,kind:r.relation,at:[r.x,r.z],n:0})
 sites.get(key).n++
}
const rows=[...sites.values()].sort((a,b)=>b.n-a.n)
writeFileSync('../clearance-current.json',JSON.stringify({ways:baseline.ways,rows}))
const changes=rows.filter(r=>!baseline.rows.some(s=>s.way===r.way&&s.other===r.other))
console.log(rows.length,'clearance pairs,',changes.length,'new')
if(changes.length){console.log(changes.slice(0,8));process.exitCode=1}
