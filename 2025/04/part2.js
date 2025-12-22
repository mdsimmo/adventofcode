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
let rolls = countRolls(data)
let rollsInitial = rolls
while (true) {
	data = removeRolls(data)
	let rollsNew = countRolls(data)
	if (rolls == rollsNew) {
		break
	}
	rolls = rollsNew
}
console.log(rollsInitial - rolls)

function countRolls(data) {
	let sum = 0
	data.map((line) => line.map((cell) => {
		if (cell == '@') {
			sum++
		}
	}))
	return sum
}
function removeRolls(data) {
	return data.map((line, row) => line.map((cell, col) => {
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
		if (cnt < 4) {
			return '.'
		} else {
			return cell
		}
	}))

}
