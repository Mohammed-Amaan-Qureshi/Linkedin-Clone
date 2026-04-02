import User from "../model/user.model.js";
import generateToken from "../config/token.js"
import bcrypt from "bcrypt";

export const signup = async (req, res) => {
  try {
    let { firstName, lastName, userName, email, password } = req.body;

    let existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: "email already exists!" });
    }

    let existingUserName = await User.findOne({ userName });
    if (existingUserName) {
      return res.status(400).json({ message: "User Name already exists!" });
    }

    // if (firstName || lastName || userName || email || password) {
    //   return res.status(400).json({ message: "All fiels are required!" });
    // }

    if(password.length < 8 ){
        return res.status(400).json({message : "Password must be at least 8 characters long!"})
    }

    let hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName,
      lastName,
      userName,
      email,
      password: hashedPassword,
    });

    let token = await generateToken(user._id)

    res.cookie("token",token,{
        httpOnly: true,
        maxAge: 7*24*60*60*1000,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    })

    return res.status(200).json(user);
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: "Signup Error" });
  }
};

export const login = async (req,res)=>{
  try {
    let {email, password } = req.body;
    
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "email dosen't exists!" });
    }
    
    const isHashed = await bcrypt.compare(password,user.password)

    if(!isHashed){
      return res.status(400).json({message: "Incorrect password!"})
    }
    
    let token = await generateToken(user._id)

    res.cookie("token",token,{
      httpOnly: true,
        maxAge: 7*24*60*60*1000,
        sameSite: "lax",
        secure: process.env.NODE_ENV==="production"
    })

    console.log("User Found")

    return res.status(200).json(user);
  } catch (error) {
    console.log(error)
      return res.status(500).json({message: "Error while Login!"})
  }
}

export const logout = async (req,res)=>{
  try {
    res.clearCookie("token")
    console.log("Logout Successfully.")
    return res.status(200).json({message: "Log-Out Successfully"})
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: "Log-Out Error!" });
  }
} 
