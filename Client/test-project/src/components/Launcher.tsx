import { Link, Route, Routes } from "react-router-dom";
import React from "react";
import ProtectedRoute from "./ProtectedRoute";
import UserTable from "./Datatable";
import SimpleForm from "./UserForm";

const Home =React.lazy(()=>(import('./Home')))
const About =React.lazy(()=>(import('./About')))
const Contact =React.lazy(()=>(import('./Contact')))
const Dashboard =React.lazy(()=>(import('./Dashboard')))
const Login =React.lazy(()=>(import('./Login')))

const Launcher = () => {
    return ( 
         <>
         <hr />
           <Link to={"/"}>Home</Link> {" | "}
           <Link to={"/about"}>About</Link> {" | "}
           <Link to={"/contact"}>Contact Us</Link> {" | "}
           <Link to={"/db"}>Dashboard</Link> {" | "}
           <Link to={"/login"}>Login</Link> {" | "}
           <Link to={"/form"}>Form</Link> {" | "}
           <hr />

           <Routes>
                <Route path="/" element={<Home/>}></Route>
                <Route path="/home" element={<Home/>}></Route>
                <Route path="/about" element={<About/>}></Route>
                <Route path="/contact" element={<Contact/>}></Route>
                <Route path="/form/:id" element={<SimpleForm />} />
                <Route path="/form" element={<SimpleForm/>}>Form</Route>
                <Route path="/db" element={
                   <ProtectedRoute>
                        <UserTable/>
                    </ProtectedRoute>
                    }>
                </Route>
                <Route path="/login" element={<Login/>}></Route>
                <Route path="*" element={ <h1>Not Found</h1>}></Route>
           </Routes>
        </>
     );
}

export default Launcher;
 