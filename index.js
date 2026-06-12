const express = require("express")
const app = express()
const connectDB = require("./mongoos/db")
const dotenv = require("dotenv")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const bodyParser = require("body-parser")
// const orderRouter = require("./Routes/orderRoutes");
const authRouter = require("./Routes/authroutes")
const productRouter = require("./Routes/productRoutes")
dotenv.config()
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});




app.use(cors(
    {
        origin: "http://localhost:5173",
        credentials: true,
      
    }
))



app.use(express.json())
app.use(cookieParser())
app.use(bodyParser.json())

app.use("/product",productRouter);
// app.use("/order", orderRouter);
app.use("/auth", authRouter)



app.post("/send-mail" , async(req,res)=>{
  try {
     const info = await transporter.sendMail({
      from:process.env.SMTP_USER,
      to:"khanawansaif@gmail.com",
      subject:"Done :)",
      text:"This is a Texting mail",
      html:"<h1>Youtube </h1>"
     })

        //  jamalimashooq39@gmail.com
      return res.json({message:"Email sent successfully !" } , info.messageId)


  } catch (error) {
  console.log("Error Server : " , error.message);
  }
})




app.get("/", (req, res) => {
    res.send("Api is working------")
})


app.listen(process.env.PORT, () => {
    console.log(`Server is Working on......${process.env.PORT}`)
    connectDB()
})