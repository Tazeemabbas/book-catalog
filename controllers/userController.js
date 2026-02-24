const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//register new user
const registerUser = async (req, res) =>{
  try{
    const { name, email, password, } = req.body ;

    const existingUser = await User.findOne({ email });
    if(existingUser){
      return res.status(400).json({ message: "User already exists"});
    }

    //hash password before saving
  const hashedPassword = await bcrypt.hash(password, 10);

  //create user in DB 
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  res.status(201).json({ message:  "User registered successfuly"});
  
  }catch(err){
    res.status(500).json({ message: "Server error"});
  }

};

//login user
const loginUser = async (req, res) =>{
  try{
    const { email, password } = req.body;

    //find user by email
    const user = await User.findOne({ email});
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials"});
    }

    //compare entered password with hashed password
    const isMacth = await bcrypt.compare(password, user.password);
    if (!isMacth){
      return res.status(400).json({ message: "Invalid credentials"});
    }

    //create JWT token
    const token = jwt.sign(
      {id: user._id},
      process.env.JWT_SECRET,
      { expiresIn : "1d"}
    );

    res.json({ token});
  }catch(error){
    console.log(error); 
    res.status(500).json({ message: "Server error"});
  }
};


module.exports = { registerUser, loginUser};