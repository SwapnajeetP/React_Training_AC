import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button } from '@mui/material';
import { replace, useNavigate } from 'react-router-dom';
import axios from 'axios';

const UserTable = () => {
 const [users, setUsers] = useState([]);
    const navigate = useNavigate();
     
        const getData = (() => {
            const token: string | null = localStorage.getItem("token");
            axios.get("http://localhost:9999/emps", { headers: { Authorization: "bearer " + token } })
                .then((res) => {
                    setUsers(res.data);
                    console.log(res.data)
                })
        })
     
        useEffect(() => {
     
           
            getData();
        }, [])

    const handleEdit = (userNo) => {
        navigate(`/form/${userNo}`,{replace:true});
    };

    const handleDelete = (userNo) => {
  const token = localStorage.getItem("token");

  axios.delete(`http://localhost:9999/${userNo}`, {
    headers: {
      Authorization: "bearer " + token
    }
  })
  .then((res) => {
    console.log("User deleted:", res.data);
  })
  .catch((err) => {
    console.error("Error deleting user:", err);
  });
};

const onNavigateClick=()=>{
    navigate("/form",{replace:true})
}

    return (
        <>
        <center><Button variant="contained" onClick={onNavigateClick}>Add User</Button></center>
         <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>No</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell>Address</TableCell>
                        <TableCell>Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {users.map((user) => (
                        <TableRow key={user.No}>
                            <TableCell>{user.No}</TableCell>
                            <TableCell>{user.Name}</TableCell>
                            <TableCell>{user.Address}</TableCell>
                            <TableCell>
                                <Button variant="outlined" color="primary" onClick={() => handleEdit(user.No)}>
                                    Edit
                                </Button>
                                <Button variant="outlined" color="error" onClick={() => handleDelete(user.No)} style={{ marginLeft: '8px' }}>
                                    Delete
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
        </>
       
    );
};

export default UserTable;