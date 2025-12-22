const fs = require('fs')

let data = fs.readFileSync('test.txt', 'utf8').split('\n').filter((line) => line.length >= 1)

//console.log(data)

let sum = 0
outer:
for (let line of data) {
	let parts = line.split(' ')

	let target = parts[parts.length - 1]
	target = target.slice(1, target.length - 1).split(',').map((c) => parseInt(c))

	let options = parts.slice(1, parts.length - 1)
		.map((v) => v.slice(1, v.length - 1).split(',').map((n) => parseInt(n)))

	console.log(target)
	console.log(options)

	// breadth first search
	let search = [
		new Array(target.length).fill(0)
	]
	for (let steps = 1; ; steps++) {
		let newSearch = []

		for (let state of search) {
			for (let op of options) {
				let newState = state.slice()
				for (let index of op) {
					newState[index]++
				}

				if (arrayEqual(newState, target)) {
					sum += steps
					continue outer
				}

				newSearch.push(newState)
			}
		}
		console.log("Step " + steps)
		//console.log(newSearch)
		search = newSearch
	}
	break
}
console.log("Total: " + sum)

function arrayEqual(a1, a2) {
	if (a1.length != a2.length) {
		return false
	}
	for (let i = 0; i < a1.length; i++) {
		if (a1[i] != a2[i]) {
			return false
		}
	}
	return true
}
