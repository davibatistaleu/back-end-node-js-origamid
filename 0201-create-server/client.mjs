import { log } from "node:console"

const response = await fetch('http://localhost:3000/Produtos', {
  method: "POST"
})

const body = await response.text()

console.log(body);
