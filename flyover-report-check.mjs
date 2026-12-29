import {readFileSync,statSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {auditNetwork} from './audit-network.mjs'
import {approach} from './regional-cameras.js'
const page=readFileSync('dist/flyover-audit.html','utf8')
const elements={}
const querySelector=s=>elements[s]??={value:''}
const window={},location={hash:''}
runInNewContext(page.split('<script>')[1].split('</script>')[0],{
 document:{querySelector,querySelectorAll:()=>[]},window,location
},{timeout:3000})
const select=(hash,kind='contacts')=>{
 location.hash=hash
 querySelector('#kind').value=kind
 window.onhashchange()
}
const links=new Set()
assert.equal(querySelector('main').innerHTML.match(/<section>/g).length,5)
select('#all')
const all=querySelector('main').innerHTML
assert.equal(all.match(/<section>/g).length,15)
for(const [,file] of all.matchAll(/src="([^"]+)"/g))assert(statSync('dist/'+file).size>2500)
function checkLinks(html,count){
 const refs=[...html.matchAll(/underpass=([^"]+)"/g)]
 assert.equal(refs.length,count)
 for(const [,key] of refs)links.add(key)
}
checkLinks(all,15)
const read=name=>JSON.parse(readFileSync('flyover-'+name+'.json'))
const {ways,spikes}=read('baseline').counts
for(const [kind,count] of [['clearance',read('clearance').rows.length],['contacts',read('contacts').rows.length],['rail',ways],['grade',spikes]]){
 select('#queue',kind)
 checkLinks(querySelector('tbody').innerHTML,count)
}
const {net}=auditNetwork()
for(const key of links)assert(approach(net,key),'invalid approach '+key)
console.log('Verified',links.size,'distinct game links and 15 pairs')
