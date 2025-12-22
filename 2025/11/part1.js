const fs = require('fs')

let map = {}
fs.readFileSync('input.txt', 'utf8').split('\n').filter(e => e.length > 0)
	.map((l) => {
		let source = l.split(' ')
		let parts = source.splice(1)
		source = source[0].replace(':', '')
		map[source] = parts
	})

//console.log(map)

let paths = 0
let queue = map['you']
//console.log(queue)
while (queue.length > 0) {
	//console.log("queue:")
	//console.log(queue)
	let first = queue.splice(0, 1)

	//console.log("first: " + first)
	let newNodes = map[first]
	//console.log("new: " + newNodes)

	for (let i = 0; i < newNodes.length; i++) {
		let node = newNodes[i]
		if (node == 'out') {
			paths++
		} else {
			queue.push(node)
		}
	}
}
console.log(paths)
