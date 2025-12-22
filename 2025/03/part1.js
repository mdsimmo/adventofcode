const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n')
let sum = 0
for (let line of data) {
	if (line.length == 0) {
		continue
	}
	let nums = line.split('').map((n) => { return n - 0 })
	//console.log(nums)
	let max1 = maxIndex(nums.slice(0, -1))
	let max2 = maxIndex(nums.slice(max1 + 1)) + max1 + 1
	let maxJolts = nums[max1] * 10 + nums[max2]
	sum += maxJolts
	//console.log(maxJolts)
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
