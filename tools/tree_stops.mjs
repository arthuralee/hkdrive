import {readFileSync} from 'node:fs'
import {network} from '../net.js'
import {photoStops} from '../photo-roads.js'
import {photoTrees} from '../photo-trees.js'
const net=network(JSON.parse(readFileSync('data.json')))
console.log(JSON.stringify(photoStops(net).flatMap(p=>photoTrees([p]).map(tree=>[p.profile.road,...tree]))))
