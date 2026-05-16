import React from 'react'
import '../assets/Dashboard.css'
function Dashboard() {
    const user=JSON.parse(localStorage.getItem("user"))

  return (
    <div className='dashboard'>
      <h1 >welcome to the Dashboard</h1>
      <h2 style={{color:"red", fontSize:"30px", paddingLeft:"90px"}}> Welcome <span style={{color:"pink", fontSize:"34px"}}>{user.name}</span></h2> 
      

      
    </div>
  )
}

export default Dashboard
