const http = require('http');


/**
 * ✅ Creates an HTTP server
   ✅ Runs this function when a client makes a request
 */
const server = http.createServer((req,res)=>{
    // console.log('request made from client');

    //✅ Tells browser response type is HTML
    res.setHeader('Content-Type','text/html') 

    //✅ Sends HTML data to client
    res.write('<h1>Hello World</h1>');
    
    //✅ Ends the response
    //✅ Sends data to browser
    res.end();
})

    /**
     ✅ Server runs on port 3010
     ✅ Accessible using localhost
     */
server.listen(3010,'localhost',()=>{
    console.log('Server listening on port 3010');
    
})