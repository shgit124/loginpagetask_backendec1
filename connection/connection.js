const mongoose = require("mongoose");

mongoose.connect(process.env.connection_string)
.then(() => {
    console.log("MongoDB connected successfully");
})
.catch((err) => {
    console.log("Connection failed:", err.message);
});