const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n').filter((x) => x.length >= 1)
	.map((line) => line.split(',').map((x) => parseInt(x)))

//console.log("Data:")
//console.log(data)

let distances = []
for (let i = 0; i < data.length; i++) {
	for (let j = i + 1; j < data.length; j++) {
		let a = data[i]
		let b = data[j]
		let dx = a[0] - b[0]
		let dy = a[1] - b[1]
		let dz = a[2] - b[2]
		let d2 = dx * dx + dy * dy + dz * dz
		distances.push([d2, a, b])
	}

}
distances.sort((a, b) => a[0] - b[0])
//console.log("Distances:")
//console.log(distances)

let groupLamps = {}
let lampGroups = {}
for (let i = 0; i < data.length; i++) {
	groupLamps[i] = [data[i]]
	lampGroups[data[i]] = i
}

for (let i = 0; i < 1000; i++) {
	let a = distances[i][1]
	let b = distances[i][2]
	//console.log("Grouping:")
	//console.log(a)
	//console.log(b)
	gA = lampGroups[a]
	gB = lampGroups[b]

	// already grouped, ignore
	if (gA == gB) {
		continue
	}

	// combine group b into group a
	groupLamps[gA].push(...groupLamps[gB])
	for (let lamp of groupLamps[gB]) {
		lampGroups[lamp] = gA
	}
	groupLamps[gB] = []
	//console.log("Group Lamps:")
	//console.log(groupLamps)
	//console.log("Lamp Groups:")
	//console.log(lampGroups)
}

let groupSizes = []
for (let group of Object.keys(groupLamps)) {
	groupSizes.push(groupLamps[group].length)
}
groupSizes.sort((a, b) => b - a)

//console.log("Group Sizes:")
//console.log(groupSizes)
console.log(groupSizes[0] * groupSizes[1] * groupSizes[2])
