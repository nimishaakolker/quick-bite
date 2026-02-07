const userModel = require('../models/user.model')
const adminModel = require('../models/admin.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

async function registerUser(req, res) {
    const { fullName, email, password } = req.body;

    const isUserAlreadyExists = await userModel.findOne(
        {
            email
        }
    )

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: user._id,

    },process.env.JWT_SECERT)

    res.cookie("token", token)

    res.status(201).json({
        message:"User registered successfully",
        user:{
            _id: user._id,
            email:user.email,
            fullName:user.fullName
        }
    })
}

async function loginUser(req,res){
    const {email, password} = req.body;

    const user = await userModel.findOne({
        email
    })

    if(!user){
        return res.status(400).json({
            message : "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const token = jwt.sign({
        id: user._id
    },process.env.JWT_SECERT)

    res.cookie("token", token);
    
    res.status(200).json({
        message: "User logged in successfully",
        user:{
            _id : user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
}


function logoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully"
    })
}   


async function registerAdmin(req, res){
    const {name , email, password} = req.body;
    const isAccountAlreadyExists = await adminModel.findOne({email});

    if(isAccountAlreadyExists){
        return res.status(400).json({
            message : "Admin already exists"
        })
    } 

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin =await adminModel.create({
        name,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        _id : admin._id
    }, process.env.JWT_SECERT);

    res.cookie("token", token);

    res.status(201).json({
        message: "food partner registered succesfully",
        _id: admin._id,
        name : admin.name,
        email : admin.email
    })
}

async function loginAdmin(req,res){
    const {email, password} = req.body;

    const admin = await adminModel.findOne({
        email
    })

    if(!admin){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

     const isPasswordValid = await bcrypt.compare(password, admin.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const token = jwt.sign({
        _id: admin._id,  
    },process.env.JWT_SECERT);

    res.cookie("token", token);

    res.status(200).json({
        message:"Admin logged in successfully",
        id : admin._id,
        name: admin.name,
        email: admin.email
    })
}

function logoutAdmin(req,res){
res.clearCookie("token")
res.status(200).json({
    message: "Admin logged out successfully"
})
}
module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerAdmin,
    loginAdmin,
    logoutAdmin
}