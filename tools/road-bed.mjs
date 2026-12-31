// From the game root, after packing the original regional survey:
// node tools/road-bed.mjs survey.json
// python -P tools/road-bed.py survey.json original-regional-terrain.bin regional/regional-terrain.bin
// Then rebuild and run node road-bed-check.mjs. Always use the unfitted input.
import {auditNetwork} from '../audit-network.mjs'
import {writeFileSync} from 'node:fs'
const {net}=auditNetwork(),streets=[],decks=[],tubes=[]
for(let e of net.links){
 if(e.rev&&e.id>e.rev.id)continue
 let {a,b,r,len,dx,dz}=e
 if(r.tunnel){tubes.push([a.x,a.z,b.x,b.z]);continue}
 if(r.deck){decks.push([a.x,a.z,b.x,b.z,a.fitted,b.fitted,r.id,r.w,a.atGrade,b.atGrade,!!r.tunnelApproach]);continue}
 if(Math.abs(a.x-1800)>7550||Math.abs(a.z-4000)>6950)continue
 streets.push([a.x,a.z,b.x,b.z,r.w,r.id])
}
writeFileSync(process.argv[2],JSON.stringify({streets,decks,tubes}))
