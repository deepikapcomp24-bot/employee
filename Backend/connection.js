const mongoose = require("mongoose");

mongoose
  .connect("mongodb+srv://rakeshbhagya69_db_user:ngW08XPdHYHC8zH3@employee.nbeiefr.mongodb.net/?appName=employee")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });
