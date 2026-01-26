const { log } = require('console');
const fs = require('fs');

/**
 * fs.readFile() – Short Note

fs.readFile() is used to read a file's content in Node.js.
It works asynchronously (non-blocking).

*Syntax* fs.readFile(path, encoding, callback);*
 */
// fs.readFile('./docs/readfile.txt',(error,data)=>{
//     if(error){
//         console.log(error);
//     }

//     console.log(data.toString());
// })


/**
 * fs.writeFile() – Short Note
 * 
fs.writeFile() is used to create or overwrite a file with data in Node.js.
It works asynchronously (non-blocking).

*Syntax**fs.writeFile(path, data, encoding, callback);
 */
// fs.writeFile('./docs/writefile.txt',
//     'Hello Write/ and then rewrite',(err)=>{
//         if(err){
//             console.log(err);
//         }
//         console.log('after writing files');
//     }
// )

/**
 * File Delete (fs.unlink()) – Short Note

fs.unlink() is used to delete a file in Node.js.
It works asynchronously (non-blocking).

*Syntax**fs.unlink(path, callback);
 */
// fs.unlink('./docs/writefile.txt',(err)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log('file deleted');
// })

/**
 * fs.mkdir() – Short Note

fs.mkdir() is used to create a new folder (directory) in Node.js.
It works asynchronously.

**Syntax*fs.mkdir(path, options, callback);
 */

// fs.mkdir('./new-folder',(err)=>{
//     if (err){
//         console.log(err);
//     }
//     console.log("Folder Created");
    
// })

/**fs.rmdir() – Short Note

fs.rmdir() is used to remove (delete) a folder (directory) in Node.js.
It works asynchronously. *
*Syntax**fs.rmdir(path, callback);
*/

// fs.rmdir('./new-folder',(err)=>{
//     if(err){
//         console.log(err);
//     }
//     console.log('Folder Removed');
    
// })

/**
 * fs.existsSync() – Short Note

fs.existsSync() is used to check if a file or folder exists.
It works synchronously (blocks execution until finished).
Returns true or false.

**Syntax*fs.existsSync(path);
 */

if(fs.existsSync('./docs/writefile.txt')){
     fs.readFile('./docs/writefile.txt',(err,data)=>{
        if(err){
            console.log(error);
        }

        console.log(data.toString());
    })
  
}else {
      fs.writeFile('./docs/writefile.txt','Hello, this is write file',(err)=>{
        if(err){
            console.log(err);
        }
        console.log('After writing files');  
    })
}


