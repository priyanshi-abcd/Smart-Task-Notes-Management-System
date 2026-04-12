const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const PORT = process.env.PORT || 5000;
const frontendUrl = process.env.FRONTEND_URL;

const app = express();
    
app.use(cors({
    origin: frontendUrl
}));

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected...");

    app.listen(PORT, ()=>{
        console.log("Server is running on port 5000");
    });
}).catch((err)=>{
    console.log(err);
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// app.listen(5000,()=>{
//     console.log("server listening on port 5000");
// });