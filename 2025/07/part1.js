const fs = require('fs')

let data = fs.readFileSync('input.txt', 'utf8').split('\n').filter((line) => line.length >= 1).map((line) => line.split(''))

let splits = 0
for (let i = 0; i < data.length - 1; i++) {
	// spread beams
	for (let j = 0; j < data[i].length; j++) {
		if (data[i][j] == '%') {
			data[i][j - 1] = '|'
			data[i][j + 1] = '|'
		}
	}
	// propigate beams down
	for (let j = 0; j < data[i].length; j++) {
		if (data[i][j] == '|' || data[i][j] == 'S') {
			switch (data[i + 1][j]) {
				case '^':
					data[i + 1][j] = '%'
					splits++
					break
				case '.':
					data[i + 1][j] = '|'
					break
			}
		}
	}
}
console.log(data.map((line) => line.join("")))
console.log(splits)
