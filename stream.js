const fs = require('fs');

/**
 *  Buffer = whole data at once
    Stream = data in small chunks
 */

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

/**
 * Buffer (Short Notes)

✅ Temporary memory to store data.

✅ Holds entire data at once.

✅ Used when file/data is small.

✅ Binary format (bytes).

✅ Convert to text using .toString().

fs.readFile("file.txt", (err, data) => {
   console.log(data.toString());
});
 */

/**
 * Stream (Short Notes)

✅ Data flows piece by piece (chunks).

✅ Memory efficient for large files.

✅ Starts processing before full file loads.

✅ Uses events like data, end, error.

📌 Example:

const stream = fs.createReadStream("file.txt");
stream.on("data", chunk => console.log(chunk.toString()));
 */