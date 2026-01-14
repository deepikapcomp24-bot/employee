const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3002;

app.use(express.json());
app.use(cors());

require("./connection"); // your MongoDB connection

const BlogModel = require("./BlogModel");

// Add employee
app.post("/add", async (req, res) => {
  try {
    const result = await BlogModel(req.body).save();
    res.status(201).send({ message: "Employee added successfully", data: result });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Failed to add employee", error });
  }
});

// View all employees
app.get("/view", async (req, res) => {
  try {
    const data = await BlogModel.find();
    res.send(data);
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Failed to fetch employees" });
  }
});

// Delete employee by ID
app.delete("/delete/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await BlogModel.findByIdAndDelete(id);
    res.send({ message: "Employee deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Failed to delete employee", error });
  }
});

// Update employee by ID
app.put("/update/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const updated = await BlogModel.findByIdAndUpdate(id, req.body, { new: true });
    res.send({ message: "Employee updated successfully", data: updated });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Failed to update employee", error });
  }
});

app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
