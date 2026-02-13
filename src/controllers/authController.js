const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")


async function registerUser(req,res) {
    console.log("register function called");
    const {username,email,password} = req.body;
    console.log("data get");

    const isUserAlreadyExist = userModel.findOne({email})

    if(isUserAlreadyExist) {
        return res.status(409).json({
            message:"user already exist"
        })
    }
    
    const user = userModel.create({
        username:username,
        email:email,
        password:password
    })

    console.log("user created");
    

    const token = jwt.sign(
        {id:user._id},
        process.env.JWT_SECRET,
        {expiresIn:"7d"}
    )

    console.log("token created");
    
    res.cookie("token", token)

    res.status(201).json({
        message:"User Registered Successfully",
        user:user,
    })
}

module.exports = {registerUser}