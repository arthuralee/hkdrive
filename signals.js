// Shared 32 second traffic cycle. Through traffic on the more north-south axis starts first.
export function phase(north,t) {
 const s=(t+(north?0:16))%32
 return s<12.5?2:s<15?1:0
}
