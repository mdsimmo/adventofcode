const fs = require('fs')

let nums = fs.readFileSync('input.txt', 'utf8').split('\n')
	.filter((x) => x.length >= 1)
let ops = nums.splice(-1)[0]

console.log(nums)
console.log(ops)

let sum = 0
let op = ''
let result = 0
for (let i = 0; i < nums[0].length; i++) {

	if (ops[i] != ' ') {
		op = ops[i]
		result = op == '+' ? 0 : 1
		console.log("New Op: " + op)
	}

	// read the column number
	let num = 0
	for (let j = 0; j < nums.length; j++) {
		let c = nums[j][i]
		if (c != ' ') {
			num = num * 10 + (c - 0)
		}
	}
	console.log("  Num:" + num)

	if (num == 0) {
		sum += result
		console.log(" Res:" + result)
	} else {
		if (op == '+') {
			result += num
		} else {
			result *= num
		}
	}
}
sum += result
console.log(sum)
