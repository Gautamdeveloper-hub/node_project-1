const http =require("http");

const requestHandler=require("./user");

const server =http.createServer(requestHandler)

const port =3002;
server.listen(port,()=>{
  console.log(`server running on address http://localhost:${port}`)
})
