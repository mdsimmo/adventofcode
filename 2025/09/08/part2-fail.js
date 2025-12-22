const fs = require('fs')

console.log("Reading data")
let data = fs.readFileSync('input.txt', 'utf8').split('\n').filter((x) => x.length >= 1)
	.map((line) => line.split(',').map((n) => parseInt(n)))

//console.log(data)

// find max datapoints
console.log("Finding bounds")
let xMax = 0
let yMax = 0
for (let i = 0; i < data.length; i++) {
	let [x, y] = data[i]
	xMax = Math.max(x, xMax)
	yMax = Math.max(y, yMax)
}

// create a new flipped array
console.log("Creating array")
let flipped = new Array(xMax + 1)
for (let i = 0; i <= xMax; i++) {
	flipped[i] = new Array(yMax).fill(false)
}

console.log("Drawing squares")
// draw the grid on
for (let i = 0; i < data.length; i++) {
	let p1 = data[i]
	let p2 = data[(i + 1) % data.length]

	let [p1x, p1y] = p1
	let [p2x, p2y] = p2

	if ((p1x != p2x) && (p1y != p2y)) {
		throw new Error("No straight line")
	}
	if (p1x == p2x) {
		for (let y = Math.min(p1y, p2y); y < Math.max(p1y, p2y); y++) {
			for (let x = 0; x < p1x; x++) {
				flipped[x][y] = !flipped[x][y]
			}
		}
	}
}

console.log("Drawing lines")
for (let i = 0; i < data.length; i++) {
	let p1 = data[i]
	let p2 = data[(i + 1) % data.length]

	let [p1x, p1y] = p1
	let [p2x, p2y] = p2
	for (let y = p1y; y != p2y; y += p2y > p1y ? 1 : -1) {
		let x = p1x
		flipped[x][y] = true
	}
	for (let x = p1x; x != p2x; x += p2x > p1x ? 1 : -1) {
		let y = p1y
		flipped[x][y] = true
	}
}

console.log("Printing")
for (let y = 0; y <= yMax; y++) {
	let line = ''
	for (let x = 0; x <= xMax; x++) {
		line += flipped[x][y] ? '#' : '.'
	}
	console.log(line)
}

console.log("Finding max area")
let maxArea = 0
for (let i = 0; i < data.length; i++) {
	outer:
	for (let j = i + 1; j < data.length; j++) {
		let p1 = data[i]
		let p2 = data[j]
		let area = Math.abs(p1[0] - p2[0] + 1) * Math.abs(p1[1] - p2[1] + 1)

		if (area <= maxArea) {
			continue
		}

		for (let x = Math.min(p1[0], p2[0]); x <= Math.max(p1[0], p2[0]); x++) {
			for (let y = Math.min(p1[1], p2[1]); y <= Math.max(p1[1], p2[1]); y++) {
				if (!flipped[x][y]) {
					continue outer
				}
			}
		}
		maxArea = area
	}
}
console.log(maxArea)
