import axios from "axios";
import {useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
 
 
const Dashboard= () => {
 
   
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();
 
    const getData = (() => {
        const token: string | null = localStorage.getItem("token");
        axios.get("http://localhost:9999/emps", { headers: { Authorization: "bearer " + token } })
            .then((res) => {
                setUsers(res.data)
            })
    })
 
    useEffect(() => {
 
       
        getData();
    }, [])
    return (
        <>
            <h1>Dashboard </h1>
            <hr />
            {
                users.map(user => {
                    return (
                        <>
                            <div key={user.No} onClick={() => {
                                navigate("details/" + user.No)
                            }
                            }>
                                <h3>{user.No} | {user.Name} | {user.Address}</h3> <hr />
 
                            </div>
 
                        </>
                    )
                })
 
 
            }
 
       
 
            <div>
                <Outlet></Outlet>
            </div>
        </>
    );
}
 
export default Dashboard;