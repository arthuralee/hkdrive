import {readFileSync} from 'node:fs'
const read=path=>JSON.parse(readFileSync(path))
const expected=read('flyover-contacts.json'),actual=read(process.argv[2])
const key=r=>[r.way,r.other,r.kind,r.vehicle,r.lane].join('/')
const prior=new Map(expected.rows.map(r=>[key(r),r.n]))
const changes=actual.rows.filter(r=>r.n>(prior.get(key(r))||0))
for(const [way,count] of Object.entries(actual.gaps)){
 if(count>(expected.gaps[way]||0))changes.push({way,count,issue:'pavement'})
}
if(actual.ways<expected.ways||actual.poses<expected.poses*.995)
 changes.push({issue:'coverage',ways:actual.ways,poses:actual.poses})
if(changes.length){
 console.error(changes.length,'contact or support regressions',changes.slice(0,10))
 process.exitCode=1
}else console.log('No new vehicle contact, pavement or coverage flags.')
