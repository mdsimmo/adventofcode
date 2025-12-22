const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n')
let sum = 0
for (let line of data) {
	if (line.length == 0) {
		continue
	}
	let nums = line.split('').map((n) => { return n - 0 })
	console.log(nums)
	let jolts = 0
	let iPrev = -1
	for (let i = 0; i < 12; i++) {
		let selectable = nums.slice(iPrev + 1, nums.length - 11 + i)
		let maxI = maxIndex(selectable) + iPrev + 1
		//console.log((iPrev + 1) + " " + (nums.length - 11 + i) + " - " + maxI)
		//console.log(selectable)
		jolts = jolts * 10 + nums[maxI]
		iPrev = maxI
	}
	sum += jolts
	console.log(jolts)
}
console.log("Sum: " + sum)

function maxIndex(arr) {
	let maxI = 0
	let maxNum = arr[0]
	for (i = 0; i < arr.length; i++) {
		if (arr[i] > maxNum) {
			maxNum = arr[i]
			maxI = i
		}
	}
	return maxI
}
