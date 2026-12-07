const jwt=require('jsonwebtoken')
async function verifyToken(req, res, next) {
  try {
    const token = req.headers.Authorization || req.headers.authorization;
    if (!token) {
      return res.status(401).json({ status: "Fail", message: "no token" });
    }
    const decode = jwt.verify(token, "password");
    const userId = decode.userId;
    const userData=await fetch("http://localhost:3001/"+userId)
    if(!userData){
        return res.status(403).json({status:"Fail",message:"user not found"})
    }
    req.user = userId;
    req.userData=userData
    next();
  } catch (error) {
    res.status(401).json({ status: "Fail", message: "forbidden" });
  }
}
module.exports=verifyToken