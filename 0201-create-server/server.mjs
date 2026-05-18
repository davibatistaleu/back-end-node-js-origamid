// é importante instalarmos no terminal: npm install @types/node

import { createServer } from 'node:http';

const server = createServer((request, response)=>{
  response.statusCode = 200

  if (request.method === 'GET' && request.url === "/") {
    response.statusCode = 200
    response.end('Home')
    
  } else if (request.method === 'POST' && request.url === "/Produtos") {
    response.end('Produtos')
    response.statusCode = 201
  } else{
    response.statusCode = 404
    response.end('Página não encontrada.')
  }
})

server.listen(3000, () => {
  console.log("Server: http://localhost:3000")
})
