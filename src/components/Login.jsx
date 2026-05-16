import React, { useState } from 'react'
import '../assets/Loginstyle.css'
function Login() {

    const [name,setname] =useState("")
    const [email,setemail]=useState("")
    const [password, setpassword] =useState("")

    const signup=()=>
    {
        const user={name,email,password}
        localStorage.setItem("user",JSON.stringify(user))
     alert("signup success")    
    }
   
     
  return (
    <div className='D1'>

        <div className='D11'>
        <h1>Signup Page</h1>
         
         <input type='text'
         placeholder='enter the name'
         onChange={(e)=>setname(e.target.value)}></input>  <br></br>

         <input type ="email" 
         placeholder='enter your email'
         onChange={(e)=>setemail(e.target.value)}></input> <br></br>

         <input type='text'
         placeholder='enter your password'
         onChange={(e)=>setpassword(e.target.value)}></input> <br></br> <br></br>
                                  
         <button className='btn' onClick={signup}>Sign Up</button>  <br></br> <br></br>

         <a href='/Login' style={{color:"blue"}}> i have an account </a>
         

         </div>

         
      
    </div>
  )
}

export default Login
