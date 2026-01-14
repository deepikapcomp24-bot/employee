import { Box, Button, TextField, CircularProgress } from "@mui/material";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // for editing
  const [inputs, setInputs] = useState({
    EmpName: "",
    designation: "",
    empId: "",
    img_url: "",
  });
  const [loading, setLoading] = useState(false);

  // Fetch data for edit
  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:3002/view`)
        .then(res => {
          const emp = res.data.find(e => e._id === id);
          if (emp) setInputs(emp);
        })
        .catch(err => console.log(err));
    }
  }, [id]);

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (id) {
        // Update
        await axios.put(`http://localhost:3003/update/${id}`, inputs);
        alert("Employee updated successfully!");
      } else {
        // Add
        await axios.post("http://localhost:3002/add", inputs);
        alert("Employee added successfully!");
      }
      navigate("/"); // go back to Home
    } catch (error) {
      console.log(error);
      alert("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "90vh" }}>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2, width: "600px" }}
      >
        <TextField
          placeholder="Employee Name"
          name="EmpName"
          value={inputs.EmpName}
          onChange={inputHandler}
          required
        />
        <TextField
          placeholder="Designation"
          name="designation"
          value={inputs.designation}
          onChange={inputHandler}
          multiline
          rows={4}
          required
        />
        <TextField
          placeholder="Employee ID"
          name="empId"
          value={inputs.empId}
          onChange={inputHandler}
          required
        />
        <TextField
          placeholder="Photo URL"
          name="img_url"
          value={inputs.img_url}
          onChange={inputHandler}
          required
        />
        <Button type="submit" variant="contained" color="secondary" disabled={loading}>
          {loading ? <CircularProgress size={24} color="inherit" /> : id ? "Update" : "Submit"}
        </Button>
      </Box>
    </Box>
  );
};

export default Add;
