const mongoose = require("mongoose");

// Write missing code here
const schema = mongoose.Schema({
  EmpName: String,
  designation: String,
  empId: String,
  img_url: String,
});

module.exports = mongoose.model("Employee", schema);
