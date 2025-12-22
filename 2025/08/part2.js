const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n').filter((x) => x.length >= 1)
	.map((line) => line.split(',').map((n) => parseInt(n)))

//console.log(data)

let maxArea = 0
for (let i = 0; i < data.length; i++) {
	outer:
	for (let j = i + 1; j < data.length; j++) {
		let p1 = data[i]
		let p2 = data[j]
		let p1x = Math.min(p1[0], p2[0])
		let p2x = Math.max(p1[0], p2[0])
		let p1y = Math.min(p1[1], p2[1])
		let p2y = Math.max(p1[1], p2[1])
		let area = (p2x - p1x + 1) * (p2y - p1y + 1)

		//console.log("Check: " + p1 + "-" + p2 + ": " + area)

		if (area <= maxArea) {
			//console.log(" Reject - too small")
			continue outer
		}

		// check if any line crosses this square
		for (let k = 0; k < data.length; k++) {
			let [pkx, pky] = data[k]

			// check if point is inside the square
			if (pkx > p1x && pkx < p2x && pky > p1y && pky < p2y) {
				// inside - reject area
				//console.log(" Reject - point inside: [" + pkx + "," + pky + "]")
				continue outer
			}

			// check for a line that crosses
			let pk1 = data[k]
			let pk2 = data[(k + 1) % data.length]
			let pk1x = Math.min(pk1[0], pk2[0])
			let pk2x = Math.max(pk1[0], pk2[0])
			let pk1y = Math.min(pk1[1], pk2[1])
			let pk2y = Math.max(pk1[1], pk2[1])
			if (pk1x == pk2x) {
				// vertical line
				if (pk1x <= p1x || pk1x >= p2x) {
					// does not cross - line ok
					continue
				}
				if (pk1y <= p1y && pk2y >= p2y) {
					// line crosses - reject area
					//console.log(" Reject - line crosses: [" + pkx + " - " + pky + "]")
					continue outer
				}
			}
			if (pk1y == pk2y) {
				// horizontal line
				if (pk1y <= p1y || pk1y >= p2y) {
					// does not cross - line ok
					continue
				}
				if (pk1x <= p1x && pk2x >= p2x) {
					// line crosses - reject area
					//console.log(" Reject - line crosses: [" + pkx + " - " + pky + "]")
					continue outer
				}
			}
		}

		maxArea = area
	}
}
console.log(maxArea)
