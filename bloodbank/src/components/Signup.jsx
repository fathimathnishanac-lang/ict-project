import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
  const[form,setForm]=useState({})

  const inputHandler=(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const handleSignup=(e)=>{
    axios.post("http://localhost:5000/signup",form)
      alert("Signup Successful")
    }

  return (
    <div style={{margin:"50px"}}>
       <br/><br/><br/>
        <h1>Create Account</h1>
        <h5>Signup to get started</h5><br/>
        <TextField label='Name' name='Name' variant='outlined' onChange={inputHandler}/><br/><br/>
        <TextField label='Email' name='Email' variant='outlined' onChange={inputHandler}/><br/><br/>
        <TextField label='Password' name='Password' variant='outlined'  onChange={inputHandler}/><br/><br/>
        <TextField label='Role' name='role' variant='outlined' onChange={inputHandler}/><br/><br/>
        <Button color='error' variant='contained'onClick={handleSignup} >Signup</Button>
        <h5>Already have an account?<Button color="error" variant="text">Login</Button></h5>
    </div>
  )
}

export default Signup
