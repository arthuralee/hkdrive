// A lower total must never mask a new obstacle at another location.
import {readFileSync} from 'node:fs'
const read=path=>JSON.parse(readFileSync(path))
const expected=read('flyover-baseline.json')
const current=read(process.argv[2])
const problems=[]
const key=h=>[h.way,h.rail,h.lane,h.side].join('/')
const prior=new Map(expected.hits.map(h=>[key(h),h]))
for(const h of current.hits){
 const old=prior.get(key(h))
 if(!old||h.n>old.n||h.dist<old.dist-.05||Math.hypot(h.at[0]-old.at[0],h.at[1]-old.at[1])>2)
  problems.push({issue:'rail near lane',...h})
}
for(const h of current.spikes){
 if(!expected.spikes.some(s=>s.at.join()===h.at.join()&&s.jump+.01>=h.jump))
  problems.push({issue:'grade break',...h})
}
for(const h of current.pinches)problems.push({issue:'lane pinch',...h})
if(current.counts.decks<expected.counts.decks||current.counts.metres<expected.counts.metres*.999)
 problems.push({issue:'reduced coverage',...current.counts})
if(problems.length){
 console.error(problems.length,'flyover regressions',problems.slice(0,10))
 process.exitCode=1
}else console.log('No new rail, grade, lane or coverage flags.')
