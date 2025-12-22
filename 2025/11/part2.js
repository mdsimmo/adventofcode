const fs = require('fs')

let map = {}
fs.readFileSync('input.txt', 'utf8').split('\n').filter(e => e.length > 0)
	.map((l) => {
		let source = l.split(' ')
		let parts = source.splice(1)
		source = source[0].replace(':', '')
		map[source] = parts
	})

let svr_fft = findPaths(map, 'svr', 'fft')
let fft_dac = findPaths(map, 'fft', 'dac')
let dac_out = findPaths(map, 'dac', 'out')
let svr_dac = findPaths(map, 'svr', 'dac')
let dac_fft = findPaths(map, 'dac', 'fft')
let fft_out = findPaths(map, 'fft', 'out')

//console.log(svr_fft + " " + fft_dac + " " + dac_out + " " + svr_dac + " " + dac_fft + " " + fft_out)
console.log((svr_fft * fft_dac * dac_out) + (svr_dac * dac_fft * fft_out))

function findPaths(map, src, dst) {
	return findPaths2(map, src, dst, {})
}

function findPaths2(map, src, dst, searched) {
	//console.log("Search " + src + " -> " + dst)
	if (searched[src] != undefined) {
		//console.log(" Cache hit: " + searched[src])
		return searched[src]
	}
	let paths = 0
	let queue = map[src]
	if (queue == undefined) {
		queue = []
	}
	//console.log("queue: " + queue)
	for (let j = 0; j < queue.length; j++) {
		//console.log("queue:")
		//console.log(queue)
		let step = queue[j]

		if (step == dst) {
			paths++
		} else {
			paths += findPaths2(map, step, dst, searched)
		}
	}
	searched[src] = paths
	//console.log("Searched: " + src + " -> " + dst + " = " + paths)
	return paths
}
