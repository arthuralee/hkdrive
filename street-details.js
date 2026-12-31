import {tamar} from './tamar.js'
import {matchKowloon} from './match-kowloon.js'
import {matchIsland} from './match-island.js'
import {matchSouth} from './match-south.js'
import {carriageways,regionalDecks} from './decks.js'
export function streetDetails(world,data,stops,net,stream=false,installed){
 const government=tamar(world)
 const decks=stream?regionalDecks(world,data,net,false):carriageways(world,data,net)
 const districts=[matchKowloon(world,data,stops,net),matchIsland(world,data,stops,net,installed),matchSouth(world,data,stops,net)]
 return (x,z,ms)=>{
  government(x,z)
  decks(x,z,ms)
  for(const update of districts)update(x,z)
 }
}
