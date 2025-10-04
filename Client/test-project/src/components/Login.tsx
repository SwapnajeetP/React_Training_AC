import axios from "axios";
import { BaseSyntheticEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
 
 
const Login = () => {
 
    const navigate =useNavigate()
 
    const [user,setUser]=useState({username:"",password:""})
 
    const OnTextChange=(e:BaseSyntheticEvent)=>{
        const replicaUser = {...user};
        replicaUser[e.target.name]=e.target.value;
        setUser(replicaUser);
    }
   
    const SignIn =()=>{
        console.log(JSON.stringify(user));
 
        axios.post("http://localhost:9999/signin",user).then((response)=>{
           
            if(response.data.jwtoken !=undefined)
            {
                localStorage.setItem("token",response.data.jwtoken);
                localStorage.setItem("isloggedIn","true");
                navigate("/db",{replace:true});
            }
 
        })
    }
 
    return (
        <>
        <h1>Login Here</h1>
        <hr />
        <h2>User Name</h2> <input type="text" name="username" value={user.username} onChange={OnTextChange}/>
        <h2>Password</h2> <input type="text" name="password" value={user.password} onChange={OnTextChange}/>
        <br /><br />
        <button onClick={SignIn}>Sign In</button>
        </>
     );
}
 
export default Login;