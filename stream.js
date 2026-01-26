const fs = require('fs');

const readStream = fs.createReadStream('./docs/large.txt');

// readStream.on('data',function(data){
//     console.log(data.toString());
//     console.log('--chunk--');
// })

const writeStream = fs.createWriteStream('./docs/large-write.txt');

//pipe
// readStream.on('data',function(data){
//    writeStream.write(data.toString());
//    writeStream.write('--chunk--');
// })

readStream.pipe(writeStream);
