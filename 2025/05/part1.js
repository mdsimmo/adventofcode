const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n\n')
let freshRanges = data[0].split('\n').map((line) => line.split('-').map((n) => parseInt(n)))
let ingrs = data[1].split('\n').map((line) => parseInt(line))

let sum = 0
for (let ingr of ingrs) {
	for (let range of freshRanges) {
		let min = range[0]
		let max = range[1]
		if (ingr >= min && ingr <= max) {
			sum++
			break
		}
	}
}
console.log(sum)
