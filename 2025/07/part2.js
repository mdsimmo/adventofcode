const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n').filter((line) => line.length >= 1).map((line) => line.split(''))

// create a beam count array
let beams = new Array(data.length)
for (let i = 0; i < beams.length; i++) {
	beams[i] = new Array(data[0].length).fill(0)
}

for (let i = 0; i < data.length - 1; i++) {
	// initialise beam
	for (let j = 0; j < data[i].length; j++) {
		if (data[i][j] == 'S') {
			data[i][j] = '|'
			beams[i][j] = 1
		}
	}
	// spread beams
	for (let j = 0; j < data[i].length; j++) {
		if (data[i][j] == '%') {
			data[i][j - 1] = '|'
			data[i][j + 1] = '|'
			beams[i][j - 1] += beams[i][j]
			beams[i][j + 1] += beams[i][j]
		}
	}
	// propigate beams down
	for (let j = 0; j < data[i].length; j++) {
		if (data[i][j] == '|') {
			switch (data[i + 1][j]) {
				case '^':
					data[i + 1][j] = '%'
					beams[i + 1][j] = beams[i][j]
					break
				case '.':
					data[i + 1][j] = '|'
					beams[i + 1][j] = beams[i][j]
					break
			}
		}
	}
}
console.log(data.map((line) => line.join("")))
let sum = 0
for (let i = 0; i < beams[0].length; i++) {
	sum += beams[beams.length - 1][i]
}
console.log(sum)
