// Merge exported road batches. Later files can replace individual updated views.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
const [target,...parts]=process.argv.slice(2)
const catalog=JSON.parse(readFileSync(new URL('previews/index.json',import.meta.url)))
assert(target&&parts.length,'Usage: node references/roads/merge-reports.mjs combined.html part1.html part2.html ...')
let header,tail
const cards=new Map(),links=new Map()
for(const path of parts){
 const source=readFileSync(path,'utf8')
 header??=source.slice(0,source.indexOf('<nav>')+5)
 tail??=source.slice(source.lastIndexOf('</article>')+10)
 for(const m of source.matchAll(/<a href="#road-(\d+)">\d+ · [^<]*<\/a>/g))links.set(+m[1],m[0])
 for(const m of source.matchAll(/<article id="road-(\d+)">[\s\S]*?<footer>/g))cards.set(+m[1],m[0])
}
const ids=catalog.map(r=>r.id)
assert(ids.every(id=>links.has(id)&&cards.has(id)),'One or more views missing')
const lines=[header.replace(/\d+ roads<\/h1>/,ids.length+' roads</h1>'),...ids.map(id=>links.get(id)),'</nav></details></header>']
for(const id of ids){
 const ref=catalog.find(p=>p.id===id)
 if(!ref.hasPhoto)assert(!cards.get(id).includes('data:image/webp;base64,'),'Legacy export contains withheld reference '+id)
}
for(const id of ids)lines.push(cards.get(id),'<a href="#top">Road index ↑</a>',id<ids.length?'<a href="#road-'+(id+1)+'">Next road →</a>':'','</footer></article>')
writeFileSync(target,lines.join('')+tail,{flag:'wx'})
console.log('Merged',cards.size,'road comparisons')
