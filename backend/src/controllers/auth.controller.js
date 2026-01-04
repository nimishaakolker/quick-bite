const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")

async function registerUser(req, res){
    const {fullName, email, password} = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        email
    })

    if(isUserAlreadyExists){
        return res.status(400).json({
            message : "User Already Exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword
    });

    const token = jwt.sign({
        id : user._id,
    }, "732c75055acb5d94fa70cb83a1012788");

    res.cookie("token", token);

    res.status(201).json({
        message : "User registered successfully",
        user : {
            _id : user._id,
            email : user.email,
            fullName : user.fullName
        }
    })

}


module.exports = {
    registerUser
}