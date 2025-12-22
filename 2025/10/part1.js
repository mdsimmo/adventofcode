const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n').filter((line) => line.length >= 1)

console.log(data)

let sum = 0
outer:
for (let line of data) {
	let parts = line.split(' ')

	let target = parts[0]
	target = target.split('').slice(1, target.length - 1).map((c) => c == '#')

	let options = parts.slice(1, parts.length - 1)
		.map((v) => v.slice(1, v.length - 1).split(',').map((n) => parseInt(n)))

	//console.log(target)
	//console.log(options)

	// breadth first search
	let search = [
		new Array(target.length).fill(false)
	]
	for (let steps = 1; ; steps++) {
		let newSearch = []

		for (let state of search) {
			for (let op of options) {
				let newState = state.slice()
				for (let index of op) {
					newState[index] = !newState[index]
				}

				if (arrayEqual(newState, target)) {
					sum += steps
					continue outer
				}

				newSearch.push(newState)
			}
		}
		//console.log("Step " + steps)
		//console.log(newSearch)
		search = newSearch
	}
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
