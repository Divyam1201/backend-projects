import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


export async function hashPassword(userPassword:string):Promise<String>{
const hashpassword =  await bcrypt.hash(userPassword, 10)
return hashpassword
}

export async function generateJWTtoken(userData:{name:string,email:string},privateKey:string){
    const token = jwt.sign({name:userData.name,email:userData.email},privateKey,{algorithm:"RS256"})
    return token
}