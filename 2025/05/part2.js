const { dir } = require('console')
const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n\n')
let freshRanges = data[0].split('\n').map((line) => line.split('-').map((n) => parseInt(n)))

let newRanges = condense(freshRanges)
console.log(newRanges)
let sum = 0
for (let range of newRanges) {
	let min = range[0]
	let max = range[1]
	sum += max - min + 1
}
console.log(sum)

function condense(ranges) {
	let dirty = true
	while (dirty) {
		dirty = false
		for (let i = 0; i < ranges.length; i++) {
			let min1 = ranges[i][0]
			let max1 = ranges[i][1]

			for (let j = i + 1; j < ranges.length; j++) {
				let min2 = ranges[j][0]
				let max2 = ranges[j][1]
				// check for min bound overlapping
				if (min2 >= min1 && min2 <= max1) {
					// expand the firsr range - if needed
					if (max2 > max1) {
						ranges[i][1] = max2
					}
					// delete the second range
					ranges.splice(j, 1)
					j--
					dirty = true
					continue
				}

				// check for max bound overlapping
				if (max2 >= min1 && max2 <= max1) {
					// exend the first range - if needed
					if (min2 < min1) {
						ranges[i][0] = min2
					}
					// delete the second range
					ranges.splice(j, 1)
					dirty = true
					j--
					continue
				}

				// check for first range fully covered by second range
				if (min1 >= min2 && max1 <= max2) {
					ranges[i] = ranges[j]
					ranges.splice(j, 1)
					dirty = 1
					j--
					continue
				}
			}
		}
	}
	return ranges
}
