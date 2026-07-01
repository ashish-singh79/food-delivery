import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import genToken from "../utills/token.js"


export const signUp = async (req, res) =>{      
    try {
       const {fullName,email,password ,mobile_no,role}  = req.body
       let  user = await User.findOne({email})
         if(user) {
            return  res.status(400).json({message: "User Already exist"})
         }
        if(password.length<6) {
            return res.status(400).json({message: "Password must be at least 6 characters."}) 
        }
        // if(mobile_no.length<10){
        //     return res.status(400).json({message:"Mobile no must be at least 10 digits."})
        // }

        const hashepassword = await bcrypt.hash(password, 10)
        user = await User.create({
            fullName,
            email,
            role,
            password: hashepassword
        })
          const token = await  genToken(user._id)
          res.cookie("token",token,{
              secure: true,
              sameSite: "none",
              maxAge: 30*24*60*60*1000,
              httpOnly: true
    }) 
    return res.status(201).json({
  message: "User created successfully",
  user: {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role
},
});
 }
catch (error){
    return res.status(500).json({message: `sign up error ${error}`})
  }
}


export const signIn = async (req, res) =>{  
  console.log("LOGIN BODY:", req.body);    
    try {
       const {email,password}  = req.body
       const user = await User.findOne({email})
         if(!user) {
            return  res.status(400).json({message: "User does not exist"})
         }
        const isMatch = await bcrypt.compare(password,user.password)
          if(!isMatch){
            return res.status(400).json({message: "incorrect Password"})
          }
          const token = await  genToken(user._id)
          res.cookie("token",token,{
              secure: true,
              sameSite: "none",
              maxAge: 30*24*60*60*1000,
              httpOnly: true
    }) 
    return res.status(202).json({
  message: "Login successful",
  user: {   
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role
    },
});
    
}catch (error){
    return res.status(500).json({message: `sign in  error ${error}`})
  }
}

export const signOut =  async (req, res) =>{
    try{
        res.clearCookie("token")
        return res.status(200).json({message: "log out successfully"})
    } catch (error) {
        return res.status(500).json({message: `sign out error ${error}`})
    }
}


