import React, { useState } from 'react'
import Dashboard from './Dashboard'
import '../assets/Loginstyle1.css';
import { Link , useNavigate} from 'react-router-dom';

function Login1() {
    const [email, setemail]=useState("")
    const [password , setpassword] =useState("")

    const [login , setLogin]= useState(false)
    const navigate = useNavigate() 

    const user = JSON.parse(localStorage.getItem("user"))

    const signin = ()=>{
      if(
          user.email === email &&
        user.password === password
      )
      setLogin(true)
      

      else{
        alert("invalid credentials")
      }
    }
    
  return (
    <div className='D2'>
      {
        login ? (navigate('/dash')) :
        <div>
            <h1>Sign in Page</h1>

             <input type='text' placeholder='enter your email'
      onChange={(e)=>setemail(e.target.value)}></input>  <br></br>

        <input  type='text'  placeholder='enter your password'
        onChange={(e)=>setpassword(e.target.value)}></input> <br></br>  <br></br>

        {/* <button className='btn1' onClick={signin}> Log in</button>    */}
        </div>
      }
        
           <button className='btn1' onClick={signin}> Log in</button>  
        
     
    </div>
  )
}

export default Login1
