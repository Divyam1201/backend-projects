import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'
import { handleGet, handlePost } from './handlers/routeHandlers.js'
import { getParsedSanitizeData } from './utils/getParsedSanitizeData.js'

const PORT = 8000
const __dirname = import.meta.dirname
const server = http.createServer(async (req, res) => {
    if(req.url.startsWith('/api')){
        if(req.method==="GET"){
            return await handleGet(res)
            
        }
        if(req.method==="POST"){
            const parsedSanitizeData = await getParsedSanitizeData(req)
              
            return await handlePost(parsedSanitizeData,res)
            
        }
    }
    await serveStatic(req,res, __dirname)
}) 

server.listen(PORT, ()=> console.log(`Connected on port: ${PORT}`))
