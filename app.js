const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config()
const userRoute=require("./routes/user")
let cors = require('cors')


// Settings
const app = express();
const port = process.env.PORT || 3000;

//middlewares
app.use(cors())
app.use(express.json());
app.use("/api", userRoute);

//routes
app.get("/", (req, res) => {
    res.send("Welcome to my API");
})

//mongodb connection
mongoose.connect(process.env.MONGODB_URI).then(() => console.log("Connect to Mongo DB Atlas")).catch((error) => console.error(error));

//Server listening
app.listen(port, ()=> console.log("Server listening to", port))