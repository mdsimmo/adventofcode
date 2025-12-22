const fs = require('fs')

let dirs = [
	[-1, -1],
	[-1, 0],
	[-1, 1],
	[0, -1],
	[0, 1],
	[1, -1],
	[1, 0],
	[1, 1]
]
let data = fs.readFileSync('input.txt', 'utf8').split('\n')
	.map((l) => l.split(''))
let sum = 0
let cnts = data.map((line, row) => line.map((cell, col) => {
	let cnt = 0
	for (let d of dirs) {
		let x = d[0] + col
		let y = d[1] + row
		if (data[y] != undefined) {
			let c = data[y][x]
			if (c == '@') {
				cnt++
			}
		}
	}
	if (cnt < 4 && cell == '@') {
		sum++
	}
	return cnt
}))
//console.log(cnts)
console.log(sum)
