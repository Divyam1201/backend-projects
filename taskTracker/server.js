import http from 'node:http'


const app = http.createServer()

const PORT = 8000

app.listen(PORT,()=>{
console.log("app is running on PORT",PORT)
})