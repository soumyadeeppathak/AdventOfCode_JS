import fs from 'fs';

var filedata = '';
var result = 0;

fs.readFile('./input_day_3.txt', 'utf8', (err, data) => {
    if (err) {
        throw err;
    }
    filedata = data;
    const regex = /\w*mul\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g;
    for (const match of filedata.matchAll(regex)) {
        result += parseInt(match[1]) * parseInt(match[2]);
    }
    console.log(result);
});