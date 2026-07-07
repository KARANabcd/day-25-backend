const mongoose = require("mongoose");

function connectToDB(){
  return mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      console.log("connected to DB");
    })
    .catch((error) => {
      console.error("DB connection error:", error);
      process.exit(1);
    });
}

module.exports = connectToDB;