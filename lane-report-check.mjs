import fs from 'node:fs'
import assert from 'node:assert/strict'
// Exercise the static report's data, filters and game links without a GPU.
class Element{
 children=[]
 value=''
 append(...items){this.children.push(...items)}
 get lastChild(){return this.children.at(-1)}
 set innerHTML(value){this.children=[new Element()]}
 replaceChildren(){this.children=[]}
 insertCell(){const c=new Element();this.append(c);return c}
 insertRow(){return this.insertCell()}
}
const elements={},$=k=>elements[k]??=new Element()
const doc={getElementById:$,createElement:()=>new Element()}
const js=fs.readFileSync('dist/lane-audit.html','utf8').split('<script type="module">')[1].split('</script>')[0]
const report=JSON.parse(fs.readFileSync('dist/lane-results.json'))
const run=Object.getPrototypeOf(async()=>{}).constructor
await new run('document','fetch',js)(doc,async()=>({json:async()=>report}))
assert.equal($('results').children.length,25)
assert.equal($('views').children.length,report.views.length)
assert($('results').children[0].children[0].children[0].href.startsWith('./?underpass='))
for(const id of report.views){
 const p='dist/lane-views/'+id+'.webp'
 assert.equal(fs.readFileSync(p).toString('ascii',8,12),'WEBP')
 assert(report.rows.some(r=>r.id===id))
}
$('kind').value='fork'
$('kind').oninput()
assert($('range').textContent.endsWith('of '+report.counts.open))
$('type').value='street'
$('type').oninput()
assert.equal($('results').children.length,0)
$('kind').value=''
$('query').value='Hennessy'
$('query').oninput()
assert($('results').children.length>0)
console.log('Gallery, drive links and filters OK',report.views.length,'photos',report.rows.length,'joins')
