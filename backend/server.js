const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/auth"));

mongoose.connect("mongodb://127.0.0.1:27017/communityDB")
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req,res)=>{
   res.send("Backend is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
