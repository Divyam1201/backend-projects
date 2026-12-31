import { getData } from "../utils/getData.js";
import { sendResponse } from "../utils/sendResponse.js";
import fs from 'node:fs/promises'
import path from 'node:path'
export async function handleGet(res){
    const data = await getData()
     sendResponse(res,200,'application/json', JSON.stringify(data))
}

export async function handlePost(parsedSanitizeData,res){
    let prevData = await getData()
    prevData.unshift(parsedSanitizeData)
    console.log(prevData)
    await fs.writeFile(path.join('data','data.json'),JSON.stringify(prevData),'utf8')
    sendResponse(res,201,'application/json', JSON.stringify(parsedSanitizeData))

}