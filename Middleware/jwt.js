const jwt =require("jsonwebtoken")
const secretekey = "de8ac320184259ac9576694e"
const jwtAuthMiddleware = async( req, res,next)=>{

    const authheader = req.headers.authorization
    if (!authheader ) {
        res.status(401).json({message:"token not provide"})
    }
  const token = authheader.split(" ")[1];
    if (!token) {
        res.status(400).json({message:"unauthorized"})
    }
    try {
        const decode = jwt.verify(token ,secretekey)
         req.user = decode 
         next()
    } catch (error) {
            res.status(500).json({message:"invalid token"})
    }

}

// generate token function 
const generateToken = (userdata)=>{
         const payload = {
                id: userdata.id,
                username: userdata.username
            }
     return   jwt.sign(payload , secretekey , {expiresIn: "1d"})    
}

module.exports = {jwtAuthMiddleware , generateToken}