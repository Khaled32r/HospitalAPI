import jwt, { decode } from "jsonwebtoken";

const auth=(requairedRole=null)=>{
return async(req,res,next)=>{

            let token= req.headers['authorization'];

            if(!token){
                return res.status(401).json({message:"Access denied. NO token provided"})
            }

            token=token.split(" ")[1]
            jwt.verify(token,process.env.SECRET_KEY,(err,decoded)=>{

                if (err) {
                return res.status(400).json({message:"invalid token!"})
                }else{
                    console.log(decoded)
                    req.user=decoded
                    if (requairedRole && decoded.role !==requairedRole) {
                        return res.status(403).json({message:"Access denied. NO admain user"})
                    }
                    next();
                }
            })
    }
}
export default auth