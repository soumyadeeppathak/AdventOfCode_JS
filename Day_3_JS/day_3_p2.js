import fs from 'fs';

fs.readFile('./input_day_3.txt', 'utf-8', (err, data) => {
    if(err) throw err;

    var calculationStatus = true;
    var result = 0;
    const regex = /(mul\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)|do\(\)|don't\(\))/g;

    for(const term of data.matchAll(regex)){
        switch(term[0]){
            case 'do()':
                calculationStatus = true;
                break;
            case 'don\'t()':
                calculationStatus = false;
                break;
            default:
                break;
        }

        if(term[0].startsWith('mul') && calculationStatus){
            result += Number(term[2]) * Number(term[3]);
        }

    }

    console.log(result);
})