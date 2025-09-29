import React, { useRef, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

export const ContactUs = () => {

    //controlled components and uncontrolled components
    

    const [name, setname] = useState("");
   const useref=useRef()
//    const submit=(e)=>{
//     e.preventDefault()

//     console.log("value inside real dom",useref.current.Value)

//    }
  return (
    <div>

        <NavLink to="address">address</NavLink>


        {/* <form>
        <input type='text' value={name} onChange={(e)=>{setname(e.target.value)}}/>
       <input type='text' ref={useref}/>
       <button onClick={()=>{submit()}}>submit</button>
  
        </form> */}
        <Outlet/>
    </div>
  )
}
