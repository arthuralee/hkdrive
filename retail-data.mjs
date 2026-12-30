// Run spatial matching once per map build. Store building indexes alongside
// the footprints they refer to so they cannot drift between game releases.
import * as T from 'three'
import {network} from './net.js'
import {photoStops} from './photo-roads.js'
import {landmarks} from './landmarks.js'
import {omitKowloon} from './match-kowloon.js'
import {keepSouthBuilding} from './match-south.js'
import {shopRecords} from './shop-records.js'
import {planCityRetail} from './buildings.js'

export function planRetail(data,corridors=false){
 const omitted=landmarks(new T.Group(),data)
 for(const b of omitKowloon(data,photoStops(network(data,false,false))))omitted.add(b)
 const buildings=data.buildings.filter(b=>!omitted.has(b)&&keepSouthBuilding(b))
 return planCityRetail(buildings,data.roads.filter(r=>!r.tunnel),data.signals,shopRecords,undefined,corridors)
}

export function packRetail(data,{edges,coverage}){
 const indexes=new Map(data.buildings.map((b,i)=>[b,i]))
 const fronts=Array.from(edges,([b,faces])=>[indexes.get(b),faces.map(([edge,bays])=>
  [edge,bays.map(({record,...bay})=>bay)])])
 return {fronts,coverage:[...coverage]}
}
