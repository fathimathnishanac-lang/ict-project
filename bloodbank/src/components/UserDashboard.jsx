import { Button, Table, TableBody, TableCell, TableHead, TableRow, TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'

const UserDashboard = () => {
  const [donors,setDonors]=useState([])
  const [form,setForm]=useState({})

  useEffect(()=>{
    axios.get("http://localhost:5000/donors")
    .then((res)=>setDonors(res.data))
  },[])

    const inputHandler=(e)=>{
      setForm({...form,[e.target.name]:e.target.value
      })
    }

    const handleRequest=async()=>{
      await axios.post("http://localhost:5000/request",form)
      alert("Request Submitted")
    }
  return (
    <div style={{margin:"100px"}}>
      <h1>User Dashboard</h1><br/><br/>
      <h2 >Available Donors</h2>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Blood Group</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {donors.map((d)=>{
            return (
              <TableRow key={d._id}>
                <TableCell>{d.Name}</TableCell>
                <TableCell>{d.BloodType}</TableCell>
                <TableCell>{d.Email}</TableCell>
                <TableCell>{d.Phone}</TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      <br/><br/>
      <h2>Request Blood</h2>
      <TextField label='Name' name='Name' onChange={inputHandler}/><br/><br/>
      <TextField label='Age' name='Age' onChange={inputHandler}/><br/><br/>
      <TextField label='Email' name='Email' onChange={inputHandler}/><br/><br/>
      <TextField label='Phone Number' name='Phone' onChange={inputHandler}/><br/><br/>
      <TextField label='Blood Group' name='BloodType' onChange={inputHandler}/><br/><br/>
      <TextField label='Category' name='Category' onChange={inputHandler}/><br/><br/>
      <TextField label='Units Required' name='Units' onChange={inputHandler}/><br/><br/>
      <Button variant='contained' onClick={handleRequest}>Submit Request</Button>
    </div>
  )
}

export default UserDashboard
