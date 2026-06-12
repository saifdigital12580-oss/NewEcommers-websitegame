

const bcrypt = require('bcrypt');
const User = require('../models/User');
const Order = require('../models/Order');
const jwt = require('jsonwebtoken');

const userRegisterController = async (req, res) => {
  try {

    const { body } = await req;

    const { username, email, password } = body;

    if (!username || !email || !password) {
      return res.status(500).json({ message: "Invalid or Missing Credentials" })
    }

    const hashpassword = await bcrypt.hash(password, 10)
    console.log(hashpassword)

    const user = await User.create({
      username,
      email,
      password: hashpassword,
    })

    if (!user) {
      return res.status(500).json({ message: "Not created !!" })
    }

    return res.status(201).json({ message: "Registered Successfully !!", user })

  } catch (error) {
    console.log("Error:", error.message)
  }
}




const userLoginController = async (req, res, next) => {
  try {

    // console.log(req.body)
    const { email, password } =  req.body;

    console.log("cheaking------1")

    if (!email || !password) {
      return res.status(401).json({ message: "Missing Email & password!" })
    }

    console.log("cheaking-----2")

    const user = await User.findOne({ email })
    

    console.log("cheaking-----3", user)

    if (!user) {
      return res.status(401).json({ message: "User is not found!" })
    }

    console.log("Cheaking----4")
 
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid Correct password!" })
    }


    console.log("cheaking------5")

    const token = await jwt.sign(
      { id: user._id, username: user.username, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    )

    console.log("cheaking----6", token)

    res.cookie("token", token, {
      httpOnly: true,
    });

    console.log("cheaking------7")

    return res.status(201).json({ message: "Login is Done 🔐 !" });


  } catch (error) {
    console.log("error:", error.message)
  }
}



const logout = (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logout Successfully" })
  } catch (error) {
    console.log("Server Error : ", error.message)
  }
}


const authCheckController = (req, res) => {
  try {
     return res.status(200).json({message:"Verified !"})
  } catch (error) {
    console.log("Server Error : ", error.message)
  }
}








module.exports = { userRegisterController, userLoginController, logout , authCheckController }