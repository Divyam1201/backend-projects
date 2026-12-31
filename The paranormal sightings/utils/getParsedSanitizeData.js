import sanitizeHtml from "sanitize-html";
export async function getParsedSanitizeData(req){

    let body="";
    for await(const chunk of req) {
        body+= chunk    
    }
   const sanitizedData = sanitizeHtml(body,{allowedTags:['br','b','i']})
    return JSON.parse(sanitizedData)

}