// Street-facing forms cover the first two storeys above the shops. The
// footprint, height and any surveyed geometry still come from the map.
const forms={
 tenement:{bay:2.43,pier:.20,reveal:.18,sill:.71,head:.40,slab:.12,floors:[3.74,6.64,9.57],panes:[0,1,2,3,10]},
 verandah:{bay:3.38,pier:.19,reveal:.11,sill:.38,head:.32,slab:.18,floors:[3.85,6.93,10.02],panes:[0,4,6,10]},
 bay:{bay:2.81,pier:.23,reveal:.21,sill:.64,head:.44,slab:.13,floors:[3.97,7.15,10.33],panes:[0,1,3,6,10]},
 ribbon:{bay:2.61,pier:.075,reveal:.07,sill:.58,head:.28,slab:.11,floors:[4.22,7.49,10.76],panes:[2,5,7,9]},
 glass:{bay:1.94,pier:.06,reveal:.035,sill:.25,head:.20,slab:.08,floors:[4.65,8.27,11.92],panes:[7,8,9]},
 stone:{bay:3.62,pier:.46,reveal:.35,sill:.64,head:.58,slab:.18,floors:[4.62,8.17,11.74],panes:[3,7,8,11]},
 workshop:{bay:4.47,pier:.30,reveal:.17,sill:1.02,head:.54,slab:.14,floors:[4.41,7.84,11.26],panes:[2,5,9,10]},
 lowrise:{bay:2.17,pier:.27,reveal:.13,sill:.67,head:.30,slab:.16,floors:[3.47,6.28,9.04],panes:[0,1,3,11]},
}

// Wall body, structural trim, header and deep recess. Trim is warm grey,
// off-white, or dark metal. Sign artwork carries the retail colour.
const materials={
 tile:[[0xb4afa1,0xa8a59c,0x98948a,0x4e4c46],[0xada59a,0xb4b0a7,0x968d81,0x514b45],[0x9ba3a1,0xa7aaa5,0x858e8b,0x48514f]],
 render:[[0xc7bdb0,0xbeb8ad,0xa6a095,0x635e55],[0xbab7a8,0xa6a398,0x9e9a8a,0x5a594f],[0xb8aaa1,0xb2ada3,0x9f9188,0x5b504b]],
 stone:[[0xc3b9a9,0xb4afa5,0xa49a8c,0x55524d],[0xa6a6a0,0xb4b3aa,0x8c8b83,0x51514d],[0xa89c8e,0xaaa397,0x8f8272,0x56524d]],
 concrete:[[0xaaa99f,0xa09e95,0x858479,0x52534d],[0x9b9e9a,0xaaa9a1,0x848782,0x4d504c],[0xb4afa5,0xb6b0a5,0x918c80,0x57534e]],
 metal:[[0x8d9698,0xa6a8a5,0x717c7e,0x424b4d],[0xadb0aa,0xa7a9a3,0x878c89,0x4a504c],[0x91918c,0xa3a39d,0x747773,0x464743]],
}

const local={bay:4.25,knownBay:6.3,lobby:3,recess:.89,signs:['board','strip','lettering'],awning:.55,blade:5,
 kinds:['service','food','food','market','health','fashion']}
const retail={
 local,
 market:{...local,bay:3.35,knownBay:4.95,lobby:5,recess:.72,signs:['board','painted','strip'],awning:.88,blade:3,
  kinds:['market','food','market','service','food','health','market']},
 jewellery:{...local,bay:4.65,knownBay:6.70,lobby:4,recess:1.05,signs:['board','strip','lettering'],awning:.61,blade:3,
  kinds:['gold','fashion','food','service','gold','health','bank']},
 boutique:{...local,bay:4.2,knownBay:6.5,lobby:3,recess:1.14,signs:['lettering','board','transom'],awning:.69,blade:7,
  kinds:['food','fashion','service','food','fashion','health']},
 prime:{...local,bay:6.10,knownBay:7.80,lobby:2,recess:1.28,signs:['lettering','transom','strip'],awning:.41,blade:12,
  kinds:['fashion','fashion','bank','food','service','fashion','health']},
 office:{...local,bay:5.65,knownBay:7.10,lobby:2,recess:1.31,signs:['transom','lettering','strip'],awning:.32,blade:12,
  kinds:['bank','food','bank','service','food','market','health']},
 work:{...local,bay:5.30,knownBay:6.90,lobby:4,recess:.95,signs:['strip','painted','board'],awning:.37,blade:9,
  kinds:['service','market','service','food','service','bank']},
 estate:{...local,bay:5.25,knownBay:6.80,lobby:3,recess:1.38,signs:['strip','board','transom'],awning:.48,blade:8,
  kinds:['market','food','health','service','food','bank']},
}

// Repeated entries give the prevalent forms more weight. The secondary forms
// keep new office blocks and surviving older buildings on the same street.
const districts={
 'mong-kok':       ['tenement tenement bay ribbon verandah', 'tile render concrete', 'jewellery', .88],
 'yau-ma-tei':     ['tenement verandah tenement lowrise bay', 'tile render render', 'market', .94],
 'jordan':         ['bay tenement stone tenement ribbon', 'tile concrete stone', 'local', .72],
 'tsim-sha-tsui':  ['stone glass ribbon stone tenement', 'stone stone metal', 'prime', .33],
 'sham-shui-po':   ['tenement tenement verandah workshop lowrise', 'tile render concrete', 'market', .96],
 'kowloon-city':   ['lowrise tenement verandah lowrise bay', 'render tile render', 'local', .85],
 'hung-hom':       ['bay ribbon tenement workshop verandah', 'tile concrete stone', 'local', .72],
 'kwun-tong':      ['workshop workshop ribbon glass tenement', 'concrete metal tile', 'work', .84],
 'causeway-bay':   ['ribbon stone glass bay stone', 'stone metal tile', 'prime', .40],
 'wan-chai':       ['bay tenement ribbon stone verandah', 'tile concrete stone', 'local', .72],
 'central':        ['glass stone glass stone ribbon', 'stone metal stone', 'office', .23],
 'admiralty':      ['glass stone glass ribbon stone', 'metal stone stone', 'office', .24],
 'sheung-wan':     ['tenement bay stone verandah lowrise', 'tile render stone', 'local', .74],
 'sai-ying-pun':   ['tenement verandah bay lowrise stone', 'render tile concrete', 'boutique', .70],
 'north-point':    ['bay verandah tenement bay ribbon', 'tile tile concrete', 'local', .70],
 'quarry-bay':     ['ribbon glass bay workshop ribbon', 'metal concrete tile', 'office', .47],
 'tsuen-wan':      ['ribbon tenement workshop bay ribbon', 'concrete tile stone', 'estate', .71],
 mixed:           ['tenement verandah bay ribbon stone glass workshop lowrise', 'tile concrete render', 'local', .68],
}

const profiles=Object.fromEntries(Object.entries(districts).map(([id,[weights,finishes,shop,weather]])=>[id,{
 id,weights:weights.split(' '),finishes:finishes.split(' '),shop:retail[shop],weather,variants:new Map(),
}]))

export function corridorArchitecture(seed,raw,corridor){
 const profile=Object.hasOwn(profiles,corridor?.district)?profiles[corridor.district]:profiles.mixed
 const hash=Math.imul(seed^(seed>>>14),0x45d9f3b)>>>0
 const prominent=/\b(?:office|hotel|mall|shopping|plaza)\b/i.test(`${raw.type??''} ${raw.name??''}`)
 const name=prominent&&hash%3!==0?(profile.shop===retail.work?'ribbon':hash&4?'stone':'glass'):
  profile.weights[(hash>>>5)%profile.weights.length]
 const variant=(hash>>>11)%9
 const key=`${name}-${variant}`
 if(profile.variants.has(key))return profile.variants.get(key)
 const form=forms[name],clean=name==='glass'||name==='stone'
 const finish=clean?(name==='glass'?'metal':'stone'):profile.finishes[variant%3]
 const palette=materials[finish][Math.floor(variant/3)]
 const spread=(variant%3-1)*.14,offset=(Math.floor(variant/3)-1)*.11
 const architecture={...form,id:`${profile.id}-${key}`,name,finish,palette,
  bay:form.bay*(1+spread),pier:form.pier*(1-spread),slab:form.slab+offset*.22,sill:form.sill+offset*.63,
  floors:form.floors.map((height,i)=>height+(i+1)*offset),shop:profile.shop,
  glazing:clean?0x52666f:name==='workshop'?0x56605d:0x565e60,
  weather:profile.weather*(clean?.40:1)*(1+spread),
 }
 profile.variants.set(key,architecture)
 return architecture
}
