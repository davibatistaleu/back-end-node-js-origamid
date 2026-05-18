import { log } from "node:console";
import { createServer } from "node:http";

const server = createServer((req, res)=>{
  res.end('Hello World!')
  res.statusCode = 201
})

server.listen(3000,()=> console.log("Server: http://localhost:3000"))
