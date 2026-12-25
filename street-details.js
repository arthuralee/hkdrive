import {tamar} from './tamar.js'
import {matchKowloon} from './match-kowloon.js'
import {matchIsland} from './match-island.js'
import {matchSouth} from './match-south.js'
import {carriageways} from './decks.js'
export function streetDetails(world,data,stops,net){
 const parts=[tamar(world),carriageways(world,data,net),matchKowloon(world,data,stops,net),matchIsland(world,data,stops,net),matchSouth(world,data,stops,net)]
 return (x,z)=>{for(const f of parts)f(x,z)}
}
