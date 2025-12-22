const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split(',')
let sum = 0
for (line of data) {
	let parts = line.split('-')
	let low = parseInt(parts[0])
	let high = parseInt(parts[1])
	outerouter:
	for (let i = low; i <= high; i++) {
		let text = i.toString()
		outer:
		for (let repeats = 2; repeats <= text.length; repeats += 1) {
			if (text.length % repeats != 0) {
				continue
			}
			let chars = text.length / repeats
			let slice0 = text.substring(0, chars)
			for (let c = chars; c < text.length; c += chars) {
				let slice = text.substring(c, c + chars)
				if (slice != slice0) {
					continue outer
				}
			}
			console.log(i)
			sum += i
			continue outerouter
		}
	}
}
console.log("RESULT: " + sum)
