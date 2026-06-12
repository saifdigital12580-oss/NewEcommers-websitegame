const express = require("express")
const { userRegisterController, userLoginController, logout, authCheckController } = require("../Controller/authController")
const authMiddleware = require("../Middleware/authMiddleware")
const authRouter = express.Router()

authRouter.post("/register-user", userRegisterController)
authRouter.post("/login-user", userLoginController)
authRouter.post("/logout-user" , logout)
authRouter.post("/get-user" , authMiddleware , (req,res)=>{
    try {
        return res.status(200).json({message:"Data Get Successfully!!"})
    } catch (error) {
        console.log("Server Error : ", error.message)
    }
})

authRouter.get("/auth-check" , authMiddleware ,authCheckController)
module.exports = authRouter