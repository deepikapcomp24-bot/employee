import { useEffect, useState } from "react";
import { Button, Card, CardActions, CardContent, Grid, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:3002/view");
      setData(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to fetch employees");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await axios.delete(`http://localhost:3003/delete/${id}`);
      alert("Employee deleted successfully!");
      fetchData();
    } catch (err) {
      console.log(err);
      alert("Failed to delete employee");
    }
  };

  const editEmployee = (id) => {
    navigate(`/edit/${id}`);
  };

  return (
    <Grid container spacing={6} sx={{ padding: 4 }}>
      {data.map((val) => (
        <Grid item xs={12} sm={6} md={4} key={val._id}>
          <Card sx={{ display: "flex", flexDirection: "column" }}>
            <CardContent>
              <img src={val.img_url} width="100%" alt="Employee" />
              <Typography variant="h5">{val.EmpName}</Typography>
              <Typography>{val.designation}</Typography>
              <Typography>{val.empId}</Typography>
            </CardContent>
            <CardActions sx={{ justifyContent: "center" }}>
              <Button variant="contained" color="error" onClick={() => deleteEmployee(val._id)}>
                Delete
              </Button>
              <Button variant="contained" color="secondary" onClick={() => editEmployee(val._id)}>
                Update
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Home;
