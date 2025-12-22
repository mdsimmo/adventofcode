const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n').filter((x) => x.length >= 1)
	.map((line) => line.split(',').map((n) => parseInt(n)))

//console.log(data)

let maxArea = 0
for (let i = 0; i < data.length; i++) {
	for (let j = i + 1; j < data.length; j++) {
		let p1 = data[i]
		let p2 = data[j]
		let area = Math.abs(p1[0] - p2[0] + 1) * Math.abs(p1[1] - p2[1] + 1)

		maxArea = Math.max(area, maxArea)
	}
}
console.log(maxArea)
