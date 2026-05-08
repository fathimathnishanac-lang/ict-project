import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [form,setForm]=useState({})
  var navigate=useNavigate()

  const inputHandler=(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }
  const handleLogin = async()=>{
    const res=await axios.post("http://localhost:5000/login",form)
    if(res.data.role==="admin"){
      navigate("/admin")
    }
    else{
      navigate("/dashboard")
    }
  }
  return (
    <div style={{margin:"50px"}}>
        <br/><br/><br/>
        <h1>Welcome Back!</h1>
        <h5>Login to your account</h5><br/>
        <TextField label='Email'name='Email' variant='outlined' onChange={inputHandler}/><br/><br/>
        <TextField label='Password' name='Password' variant='outlined' type='password' onChange={inputHandler}/><br/><br/>
        <Button color="error" variant='contained' onClick={handleLogin}>Login</Button>
        <h5>Don't have an account?<Button color="error" variant="text">SignUp</Button></h5>
    </div>
  )
}

export default Login
