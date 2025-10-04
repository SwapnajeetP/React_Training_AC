import React, { useEffect, useState } from "react";
import { TextField, Button } from "@mui/material";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
function SimpleForm() {
 const [formData, setFormData] = useState({ No: null,Name: "", Address: "" });
 const {id} = useParams();
 const navigate = useNavigate();

 useEffect(()=>{
    if(id) {
const token: string | null = localStorage.getItem("token");
     axios.get("http://localhost:9999/emps", { headers: { Authorization: "bearer " + token } })
                .then((res) => {
                    const userToEdit= res.data.find(x => x.No == id);
                    if(userToEdit) {
                    setFormData(userToEdit);
                    console.log("Edit user:",userToEdit)
                    }
                    
                })
    }
     
 },[])

 const handleChange = (e) => {
   const { name, value } = e.target;
   setFormData({ ...formData, [name]: value });
 };

 
const handleSubmit = (e) => {
  e.preventDefault();
  const token = localStorage.getItem("token");

  if (id) {
    // Edit
    axios.put(`http://localhost:9999/${formData.No}`, {
      Name: formData.Name,
      Address: formData.Address
    }, {
      headers: { Authorization: "bearer " + token }
    })
    .then(res => {console.log("Updated:", res.data);
        navigate(`/form`,{replace:true});
    })
    .catch(err => console.error("Update error:", err));
  } else {
    // Create
    axios.post("http://localhost:9999/emps", formData, {
      headers: { Authorization: "bearer " + token }
    })
    .then(res => {console.log("Created:", res.data);
        navigate(`/form`,{replace:true});
    })
    .catch(err => console.error("Create error:", err));
  }
};


 return (
    <>
    <center><h2>User Details</h2></center> 
   <form onSubmit={handleSubmit} style={{ maxWidth: "400px", margin: "auto" }}>
     <TextField
       name="No"
       variant="outlined"
       fullWidth
       margin="normal"
       value={formData.No}
       onChange={handleChange}
     />
     <TextField
       label="Name"
       name="Name"
       variant="outlined"
       fullWidth
       margin="normal"
       value={formData.Name}
       onChange={handleChange}
     />
     <TextField
       label="Address"
       name="Address"
       type="address"
       variant="outlined"
       fullWidth
       margin="normal"
       value={formData.Address}
       onChange={handleChange}
     />
    <Button type="submit" variant="contained" color="primary" fullWidth>
       {id ? "Update" : "Submit"}
    </Button>
   </form>
   </>
 );
}
export default SimpleForm;