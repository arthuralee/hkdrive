import {auditSlabs} from './deck-shell-audit.mjs'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from 'three'
import {network} from './net.js'
import {setTerrain} from './elevation.js'
import {carriageways} from './decks.js'

// Inspect the packed game's final float32 geometry. A test starting at a
// barrier or a retaining wall cannot detect an edge where neither was built.
const data=JSON.parse(gunzipSync(readFileSync('dist/kowloon.bin')))
const grid=gunzipSync(readFileSync('dist/terrain.bin'))
setTerrain(new Int16Array(grid.buffer,grid.byteOffset,grid.length/2))
const world=new T.Group()
carriageways(world,data,network(data))
console.log(auditSlabs(world))
