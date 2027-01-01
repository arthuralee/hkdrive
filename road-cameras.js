// Review tripods are independent of legal driving starts. Offsets are true
// east and south in metres from the corresponding lane pose. Heights are
// above the local terrain, not the snapped carriageway (often a flyover).
// Last column describes the framing and flags subjects outside our model.
const tripods = {
 // East, south, height, compass bearing, pitch, vertical FOV, subject.
 3:[-23,10.5,7.45,238,-5,72,'On the curved pedestrian ramp, looking along the blue railing.'],
 4:[33.4,16.4,1.7,81,16,79,'Looking up at the commercial centre directory and entrance.'],
 6:[9,7,1.8,341,16,58,'Flower market corner across the road.'],
 11:[9.3,21,2,330,6,62,'From the Silvercord curb looking back along the bus bay toward Harbour City.'],
 16:[13,7,9.4,47,-2,47,'Divided carriageway toward the twin towers.'],
 23:[-28,-12,15,131,-18,52,'Elevated view toward the Pedder Street underpass approach.'],
 29:[3,-20.6,6.3,283,-5,43,'View across the tram island toward the Bank of China Tower.'],
 37:[9,-5,7,257,-12,54,'Seaward view across the bus shelter. The coastal backdrop is approximate.'],
 39:[-33,-4,8.2,119,-12,54,'Above the lower carriageway looking across the flyover.'],
 47:[-5,-14,17,133,-29,60,'Oblique view over the stacked Glenealy approaches.'],
 50:[-4,-3,1.65,112,6,48,'Facing the shop bays across the sidewalk. Individual tenants are approximate.'],
 51:[-7,9,1.7,40,18,55,'Across the bus corridor toward the upper residential floors.'],
 52:[-28,-7,1.65,97,16,57,'Across the market junction toward the corner shopfronts.'],
 53:[-2,-2,1.65,209,7,56,'Close view of a shop bay. The original leather shop is not modeled individually.'],
 54:[-16,-11,1.6,203,15,55,'Facing To Kwa Wan Market. The market uses a generic facade.'],
 57:[-1,-4,1.6,341,5,44,'Facing the north side of the street. The bank frontage is approximate.'],
 58:[5.2,6.4,1.65,335.64,-6,64,'Wide view toward the Stanley Market Road turn, using the photo bearing.'],
 60:[1,-1.3,1.8,8,28,58,'Looking up across the footbridge. Temporary construction is not simulated.'],
 61:[-9,-10,1.7,284,6,52,'From the boarding side at the bus stop. Passing traffic varies.'],
 62:[-2,-3,1.75,119,40,76,'Looking up at the residential corner and podium.'],
 65:[-1,-5,1.7,326,5,62,'Looking toward the entrance bays. The photographed shop is not modeled individually.'],
 67:[-11,2,1.75,339,11,57,'Across the street toward the commercial frontage.'],
 69:[-5,8,7.5,291,6,56,'Exterior view at walkway height. The hotel interior in the reference is not modeled.'],
 72:[-4,-6,1.66,224,2,54,'Facing the sitting-out area beside the sidewalk.'],
 75:[-2,2,1.75,44,21,75,'Looking up at the podium across the sloping sidewalk.'],
 76:[3.164584,-36.331897,1.85,292,4,55,'Looking northwest along the surface carriageway, about 47 m from the photo. The station and lower road levels remain incomplete.'],
 77:[13,-8,11.5,159,4,46,'Looking across the road toward the Lam Tin frontage. Buildings here use simplified geometry.'],
 79:[-10,-23,1.72,172,1,55,'Looking along the sidewalk near South Bay Road Garden. The planting and seating are approximate.'],
 83:[-19,-2,2.5,111,2,54,'Across the street toward the sports park. The stadium is not individually modeled.']
}
export function tripod(id){
 const t=tripods[id]
 if(!t)return null
 const [east,south,elevation,heading,pitch,fov,framing]=t
 return {east,south,elevation,heading,pitch,fov,framing}
}
