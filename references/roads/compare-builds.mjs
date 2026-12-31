// Combine two exports from ?review=roads, retaining each original image.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const catalog=JSON.parse(readFileSync(new URL('previews/index.json',import.meta.url)))
const [before,after,target]=process.argv.slice(2)
assert(target,'Usage: node references/roads/compare-builds.mjs before.html after.html comparison.html')
const articles=path=>readFileSync(path,'utf8').split('<article id="road-')
const [header,...rows]=articles(after)
const [, ...old]=articles(before)
assert.equal(rows.length,old.length)
assert(rows.length)
const controls=`
<div class="modes" role="group" aria-label="Compare game versions">
 <input type="radio" id="now" name="version" checked><label for="now">Updated</label>
 <input type="radio" id="previous" name="version"><label for="previous">Previous</label>
 <input type="radio" id="both" name="version"><label for="both">Both</label>
 <a href="#top">Index ↑</a>
</div>`
const css=`
.modes{position:sticky;top:0;background:#101821f5;z-index:2;display:flex;gap:4px;padding:8px 0;align-items:center;font-weight:600;border-block:1px solid #36414b}
.modes a{margin-left:auto;padding:6px}.modes input{position:absolute;opacity:0;width:1px}
.modes label{padding:.5em .86em;border-radius:6px;cursor:pointer;color:#cbd6df}
.modes input:checked+label{color:#111820;background:#ffcd38}
.modes input:focus-visible+label{outline:2px solid white}
article{scroll-margin-top:60px}.old{display:none}
.modes:has(#previous:checked)~article .new{display:none}
.modes:has(:is(#previous,#both):checked)~article .old{display:block}
@media(min-width:850px){
 .modes:has(#both:checked)~article section{grid-template-columns:repeat(3,1fr);max-width:calc(215vh * var(--ratio))}
}
@media(max-width:849px){.modes:has(#both:checked)~article section{grid-template-columns:1fr;max-width:calc(82vh * var(--ratio))}}
@media print{.modes{display:none}}`
const result=[header.replace('</style>',css+'</style>').replace('<details open>',`<p>Choose <b>Both</b> for the photo and two game versions. Reframed views also change camera position.</p><details>`),controls]
const image=(s,type)=>{
 const tag=s.match(new RegExp('<img [^>]*src="data:image/'+type+';base64,[A-Za-z0-9+/=]+"[^>]*>','g'))
 assert.equal(tag?.length,1,'Expected one '+type+' in road '+parseInt(s))
 return tag[0]
}
for(const [i,r] of rows.entries()){
 const prev=old[i]
 assert.equal(r.split('<section')[0],prev.split('<section')[0])
 const id=parseInt(r)
 const record=catalog.find(p=>p.id===id)
 assert(record,'Unknown reference '+id)
 if(record.hasPhoto)assert.equal(image(r,'webp'),image(prev,'webp'))
 else assert(![r,prev].some(s=>s.includes('data:image/webp;base64,')),'Legacy export contains withheld reference '+id)
 const shot=image(prev,'jpeg').replace('alt="In-game rendering"','alt="Previous game view"')
 assert(r.includes('<figure>In game<img'))
 // Keep the current capture second in the document for verification.
 result.push('<article id="road-'+r.replace('<figure>In game<img','<figure class="new">Updated game<img')
  .replace('</section>',()=>'<figure class="old">Previous game'+shot+'</figure></section>'))
}
writeFileSync(target,result.join(''),{flag:'wx'})
console.log(rows.length,'reference photos paired with both game versions')
