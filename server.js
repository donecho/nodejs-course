/**✅ 1. Import required modules
 * http → Used to create a web server.

fs (File System) → Used to read files from your computer.
 */
const http = require('http');
const fs = require('fs');

//✅ 2. Create the server
/**Creates an HTTP server.

Runs this function every time a client (browser) sends a request.

req → Request from client.

res → Response sent back to client. */
const server = http.createServer((req,res)=>{
    
//✅ 3. Set response header
    res.setHeader('Content-Type','text/html');

//✅ 4. Read HTML file
    fs.readFile('./view/home.html',(err,data)=>{
        if(err){
            console.log(err);
             res.end();
        }else {
        //✅ 6. Send file to browser
            res.write(data);
             res.end();
        }
    })  
})


//✅ 7. Start the server
server.listen(3010,'localhost',()=>{
    console.log('Server listening on port 3010'); 
})
