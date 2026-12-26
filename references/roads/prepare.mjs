// Only needed when the archived photos change. Ordinary builds copy these
// small WebPs and never ingest the high-resolution archive.
import './check.mjs'
import {execFileSync} from 'node:child_process'
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const here=fileURLToPath(new URL('.',import.meta.url))
const catalog=JSON.parse(readFileSync(here+'manifest.json','utf8'))
mkdirSync(here+'previews',{recursive:true})
const rows=catalog.map(({id,file,road,credit,licenses,source,spot,note})=>{
 const dest=here+'previews/'+id+'.webp'
 const lens=Number(execFileSync('magick',['identify','-quiet','-ping','-format','%[EXIF:FocalLengthIn35mmFilm]',here+file+'[0]'],{encoding:'utf8'}))||null
 const size=execFileSync('magick',[here+file+'[0]','-auto-orient','-resize','1400x1280>','-strip','-quality','82','-write',dest,'-format','%w %h','info:'],{encoding:'utf8'})
 const [width,height]=size.trim().split(' ').map(Number)
 return {id,road,spot,source,credit,licenses,note,width,height,lens}
})
writeFileSync(here+'previews/index.json',JSON.stringify(rows))
