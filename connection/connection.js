const  mongoose = require("mongoose")

mongoose.connect(process.env.CONNECTION_STRING).then((res)=>{
    console.log("mongoDb connected with data base")
}).catch((rej)=>{
    console.log("connection failed")
})