import {tamar} from './tamar.js'
import {matchKowloon} from './match-kowloon.js'
import {matchIsland} from './match-island.js'
import {matchSouth} from './match-south.js'
import {carriageways,regionalDecks} from './decks.js'
export function streetDetails(world,data,stops,net,stream=false,installed){
 const parts=[tamar(world),stream?regionalDecks(world,data,net,false):carriageways(world,data,net),matchKowloon(world,data,stops,net),matchIsland(world,data,stops,net,installed),matchSouth(world,data,stops,net)]
 return (x,z)=>{for(const f of parts)f(x,z)}
}
