const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n')
	.filter((x) => x.length >= 1)
	.map((line) => line.split(' ').filter((x) => x.length >= 1))

let nums = data.slice(0, -1).map((line) => line.map((n) => parseInt(n)))
let ops = data.slice(-1)[0]

console.log(data)
console.log(nums)
console.log(ops)

let sum = 0
for (let i = 0; i < nums[0].length; i++) {
	let op = ops[i]
	let result = op == '+' ? 0 : 1
	for (let j = 0; j < nums.length; j++) {
		if (op == '+') {
			result += nums[j][i]
		} else {
			result *= nums[j][i]
		}
	}
	sum += result
}
console.log(sum)
