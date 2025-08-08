const mongoose = require("mongoose")
require("dotenv").config ()

mongoose.connect(process.env.MONGO_URL)
.then(()=> console.log("mongodb connect successfully 🥂"))
.catch(()=> console.log("error to connecting mongodb ❌"))