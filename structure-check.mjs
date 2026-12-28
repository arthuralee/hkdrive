// Run each independent audit even if an earlier check reported a defect.
// Keep the previous report intact if a command failed to finish.
import {spawnSync} from 'node:child_process'
import {existsSync,statSync} from 'node:fs'
const checks=[
 ['rail-check','rails'],['slab-check','slab'],['deck-terrain-check','terrain'],
 ['tunnel-enclosure-check','tubes'],['building-clearance-check','buildings'],
 ['cheung-tsing-check','cheung'],['barrier-check','barrier'],['flyover-support-check','support']
]
let complete=true
for(const [test,output] of checks){
 const file='../'+output+'24.json'
 const start=Date.now()
 console.log('Checking',test)
 const result=spawnSync(process.execPath,[test+'.mjs'],{stdio:'inherit'})
 if(result.status!==0)process.exitCode=1
 if(!existsSync(file)||statSync(file).mtimeMs<start-2)complete=false
}
if(complete)await import('./structure-report.mjs')
else throw Error('At least one audit did not produce its measurement file')
