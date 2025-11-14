const http = require("http");
const requestHandler=require("./server") // import 

const server =http.createServer(requestHandler);

  const port =3000
 server.listen(port,()=>{
console.log(`runnig server on address http://localhost:${port}`)
 });
