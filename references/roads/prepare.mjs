// Only needed when the archived photos change. Ordinary builds copy these
// small WebPs and never ingest the high-resolution archive.
import './check.mjs'
import {publishable} from './public-policy.mjs'
import {execFileSync} from 'node:child_process'
import {mkdirSync,readFileSync,writeFileSync,readdirSync,unlinkSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const here=fileURLToPath(new URL('.',import.meta.url))
const catalog=JSON.parse(readFileSync(here+'manifest.json','utf8'))
mkdirSync(here+'previews',{recursive:true})
const old=existsSync(here+'previews/index.json')?JSON.parse(readFileSync(here+'previews/index.json','utf8')):[]
const allowed=new Set(catalog.filter(publishable).map(r=>r.id+'.webp'))
for(const name of readdirSync(here+'previews'))if(name.endsWith('.webp')&&!allowed.has(name))unlinkSync(here+'previews/'+name)
const rows=catalog.map(row=>{
 const {id,file,road,credit,licenses,source,spot,note}=row
 if(!publishable(row)){
  const prior=old.find(p=>p.id===id)
  return {id,road,spot,source,credit,licenses,note,width:prior?.width??row.width,height:prior?.height??row.height,lens:prior?.lens??null,hasPhoto:false}
 }
 const dest=here+'previews/'+id+'.webp'
 const lens=Number(execFileSync('magick',['identify','-quiet','-ping','-format','%[EXIF:FocalLengthIn35mmFilm]',here+file+'[0]'],{encoding:'utf8'}))||null
 const size=execFileSync('magick',[here+file+'[0]','-auto-orient','-resize','1400x1280>','-strip','-quality','82','-write',dest,'-format','%w %h','info:'],{encoding:'utf8'})
 const [width,height]=size.trim().split(' ').map(Number)
 return {id,road,spot,source,credit,licenses,note,width,height,lens,hasPhoto:true}
})
writeFileSync(here+'previews/index.json',JSON.stringify(rows))
