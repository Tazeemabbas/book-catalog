const jwt = require("jsonwebtoken");

const protect = ( req, res, next) => {
  try{
console.log(req.headers.authorization);
    //get token from header
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith("Bearer")){
      return res.status(401).json({ message : "No token, not authorized"});
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded.id;

    next();
  }catch (error){
    console.log(error.message);
    res.status(401).json({ message : "Token invalid"});
  }
};

module.exports = protect;