import React from 'react'
import { useState } from 'react'
function Signup() {
  //state variables
  const [username,setusername]=useState('')
  const [email,setemail]=useState('')
  const [password,setpassword]=useState('')
  
  //handle the submit
 async function handlesubmit(e){
   e.preventDefault()

  let data={username,password,email}
   //sedn this data to backend
 let finalres= await fetch('http://localhost:3000/signup',{
    method:'POST',
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(data)
   })
   let ultimateresult=await finalres.json()
   alert(`${ultimateresult.msg}`)

  }

  return (
    <>
    <div style={{textAlign:"center"}} >
    <h2>Registration Form</h2>
     <form onSubmit={handlesubmit}  >
      <div>
      <label htmlFor="">Username</label>  <br />
   <input value={username}  onChange={(e)=>setusername(e.target.value)}   type="text" />
      </div>

      <div>
  <label htmlFor="">email</label>   <br />
   <input value={email} onChange={(e)=>setemail(e.target.value)} type="text" />
      </div>

      <div>

   <label htmlFor="">Password</label> <br /> 
   <input  value={password}  onChange={(e)=>setpassword(e.target.value)}   type="password" />
      </div>  <br /> 
   
<button  style={{backgroundColor:"skyblue"}}   type='submit'>Register</button>

     </form>

    </div>


    
    
    </>
  )
}

export default Signup