const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n')
let pos = 50
let sum = 0
for (line of data) {
	//console.log(line)
	let dir = line[0] == 'L' ? -1 : 1
	let qty = parseInt(line.substring(1))
	if (qty <= 0) {
		throw new Error("Bad qty: " + qty)
	}
	if (qty >= 100) {
		sum += Math.floor(qty / 100)
		qty = qty % 100
	}
	let prev = pos
	pos += qty * dir
	if ((pos <= 0 || pos >= 100) && prev != 0) {
		sum++
	}
	pos = (pos + 100) % 100
	//console.log(pos + " " + sum)
}
console.log('sum: ' + sum)
