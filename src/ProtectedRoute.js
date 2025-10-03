import React, { Component, useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom';

export const ProtectedRoute = ({Component}) => {
    const Navigate=useNavigate();
    const [first, setfirst] = useState("")

useEffect(()=>{
    let userExist=localStorage.getItem("token");
    if(!userExist){
        Navigate("/error")

    }
},[])

useCallback(()=>{

},[first])

  return (
    <div>{Component}</div>
  )
}
