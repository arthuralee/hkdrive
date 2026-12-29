// Combine a full run and subsequent targeted reruns. Retain the exact
// per-route results. No failure disappears unless that route was retested.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const routes=new Map(),observations=new Map()
let scope
for(const file of process.argv.slice(2)){
 const run=JSON.parse(fs.readFileSync(file))
 if(scope)assert.deepEqual(run.scope,scope)
 scope=run.scope
 for(const r of run.report){
  routes.set(r.number,r)
  observations.set(r.number,run.observations.filter(o=>o.number===r.number))
 }
}
assert.equal(routes.size,37)
const report=[...routes.values()]
const totals={routes:report.length,metres:0,poses:0,failures:0}
for(const r of report)for(const k of ['metres','poses','failures'])totals[k]+=r[k]
fs.writeFileSync('lane-routes.json',JSON.stringify({scope,totals,report,observations:[...observations.values()].flat()}))
console.log(totals)
assert.equal(totals.failures,0)
