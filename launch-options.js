// Page URLs only. Asset cache versions are independent of launch settings.
const panels=['tunnels','photos','garage']
const starts=['start','sight','drive','road','region-road','view','journey','regional-journey','inspect','flyover','underpass','corridor','nathan']
export function parseLaunch(search){
 const params=new URLSearchParams(search)
 const get=k=>params.get(k)
 const enabled=k=>['','1','true'].includes(get(k)?.toLowerCase())
 const choice=(key,values)=>values.includes(get(key))?get(key):null
 const traffic=get('traffic')?.trim()
 return {
  starts:Object.fromEntries([...starts,'m'].map(k=>[k,get(k)])),
  to:get('to'),vehicle:get('vehicle'),panel:panels.find(enabled),
  time:choice('time',['day','sunset','night']),weather:choice('weather',['clear','rain']),
  traffic:traffic&&Number.isFinite(+traffic)?Math.min(100,Math.max(0,+traffic)):null,
  review:params.has('review')?{name:get('review'),ids:get('ids'),part:get('part'),report:get('report')==='1'}:null,
  live:get('stream')!=='0',detail:choice('pilot',['0','1','survey']),safe:enabled('safe'),mobile:enabled('mobile'),perf:enabled('perf')
 }
}
export const launch=parseLaunch(globalThis.location?.search)

// Validate before creating a renderer or automatically preparing a report.
export function selectReview({name,ids,part,report},originalCount,regionalCount){
 const regional=name==='regional'
 if(!regional&&name!=='roads')return {error:'This review is unavailable. Choose a current gallery.'}
 const first=regional?originalCount+1:1,count=regional?regionalCount:originalCount
 const last=first+count-1
 const valid=(s,min,max)=>/^\d+$/.test(s)&&+s>=min&&+s<=max
 if(ids!==null){
  const values=ids.split(',').map(s=>s.trim())
  if(!values.every(v=>valid(v,first,last)))return {error:'Choose photo IDs from '+first+' to '+last+'.'}
  return {regional,ids:new Set(values.map(Number)),report}
 }
 const pages=Math.ceil(count/21)
 if(part!==null&&!valid(part,1,pages))return {error:'Choose a batch from 1 to '+pages+'.'}
 return {regional,part:Number(part),report}
}

export function takeCheckpoint(history){
 if(!history?.state?.hkDrive)return
 const {hkDrive,...rest}=history.state
 history.replaceState(rest,'')
 return hkDrive
}

export function detailURL(href,next){
 const url=new URL(href)
 for(const key of [...starts,'m','to',...panels,'safe','pilot','vehicle','time','weather','traffic'])url.searchParams.delete(key)
 if(next!==null)url.searchParams.set('pilot',next)
 return url
}
