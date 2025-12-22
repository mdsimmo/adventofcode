const fs = require('fs')

let data = fs.readFileSync('test.txt', 'utf8').split(',')
let sum = 0
for (line of data) {
	let parts = line.split('-')
	let low = parseInt(parts[0])
	let high = parseInt(parts[1])
	for (let i = low; i <= high; i++) {
		let text = i.toString()
		if (text.length % 2 != 0) {
			continue
		}
		let part1 = text.substring(0, text.length / 2)
		let part2 = text.substring(text.length / 2)
		if (part1 == part2) {
			console.log(i)
			sum += i
		}
	}
}
console.log("RESULT: " + sum)
