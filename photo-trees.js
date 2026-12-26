// Offsets are measured from the photo stop, with positive depth in the camera direction.
export const repulsePalms = [
  [-11,7,5.8], [-14,20,5.3], [-14,39,5.5], [-16,56,6.6],
  [7,18,6.5], [9,27,7.5], [11,38,7.9], [15,49,7.4], [18,60,8],
]
const wongChukPalms = [
  [-9,14,8.8], [-10,28,9.7], [-11,42,8.9], [-14,62,10.1],
  [28,33,7.2], [28,57,8.4],
]

export function photoTrees(stops) {
  const placements = []
  for (const stop of stops) {
    const {road, heading} = stop.profile
    const bearing = heading * Math.PI / 180
    const sin = Math.sin(bearing), cos = Math.cos(bearing)
    const add = (x, d, height, style) => {
      placements.push([stop.x + x * cos + d * sin, stop.z + x * sin - d * cos, height, style])
    }
    switch (road) {
      // Short runs only, anchored to features in the reference photos.
      case 'Chatham Road South':
        for (const [x,d,h] of [[13,11,8],[13,23,10],[14,31,7],[14,52,10],[15,69,8]]) add(x,d,h,'park')
        break
      case 'Ferry Street':
        for (const [x,d,h] of [[-12,19,7],[-12,33,9],[-13,53,8],[11,43,7]]) add(x,d,h,'street')
        break
      case 'Hung Luen Road':
        for (const d of [12,21,30,42,52,64]) add(-13,d,7.7+Math.sin(d),'palm')
        break
      case 'Wing Tai Road':
        for (const d of [19,29,41,58]) add(-15,d,7+Math.cos(d),'street')
        break
      case 'Cyberport Road':
        for (const d of [9,21,37,49,62]) add(-8,d,7.1+Math.sin(d),'street')
        break
      case 'Lei Yue Mun Road':
        for (const d of [14,28,49,58]) add(17,d,9+Math.sin(d),'park')
        break
      case 'Shing Kai Road':
        for (const d of [16,24,37,51,62]) add(-16,d,6.2+Math.sin(d),'street')
        break
      case 'Wong Nai Chung Road':
        // The racecourse is inside the bend, opposite the shopfronts.
        for (const [x,d,h] of [[10,7,9],[10,18,8],[12,27,10],[16,38,9],[20,45,8],[28,54,9],[35,59,10]]) add(x,d,h,'park')
        break
      case 'Peak Road':
        // Groves behind the stone wall on the approach to Magazine Gap.
        for (const [x,d,h] of [[-14,5,9],[-13,14,12],[-17,20,11],[-11,26,9],[-19,31,14],[-23,38,10],[-28,41,13],[-15,42,11],
          [15,9,12],[18,14,10],[16,22,11],[21,26,12],[23,37,10],[14,41,9],[18,49,13],[21,55,9]]) add(x,d,h,'wood')
        break
      case 'Chai Wan Road':
        for (let j = 2; j < 10; j++) {
          const d = 7 + j * 9
          add(-9 - (d - 18) * .16, d, 7.4 + j % 3, 'street')
        }
        break
      case 'Gloucester Road':
        for (let j = 0; j < 13; j++) {
          const d = 9 + j * 7.3
          if (j % 2 === 0) add(24.33, d + 1, 7.98 + j % 3 * .65, 'palm')
          if (j % 2 === 1 && d > 44) add(-13.4, d, 9.7, 'park')
        }
        break
      case 'Repulse Bay Road':
        for (const [x, d, height] of repulsePalms) add(x, d, height + .4, 'palm')
        break
      case 'Wong Chuk Hang Road':
        for (const [x, d, height] of wongChukPalms) add(x, d, height + .4, 'palm')
        break
      case 'Deep Water Bay Road':
        add(-9.5, 12.4, 10.7, 'banyan')
        break
    }
  }
  return placements
}
