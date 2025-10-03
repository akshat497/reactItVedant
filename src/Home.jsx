import React, { useContext, useEffect } from 'react'
import { NewContext } from './context/NewContextStates';
import  axios from "axios"
import { login } from './Services';



export const Home = () => {
 const {name}= useContext(NewContext);
 const [data, setData] = React.useState([]);
 const [error, setError] = React.useState("");
 const [loading, setLoading] = React.useState(true)

const fetchData=async()=>{
try {
   const reps= await axios.get("https://randomuser.me/api/")
 if(reps.status){
  setLoading(false)
 }
 const result =reps.data.results
 setData(result)
  
} catch (error) {
 throw error
  
}
}

useEffect(()=>{fetchData()},[])
 console.log(data)
  return (
    <>
      {
        loading?"Loading......."
        :
        <div>
        
        {data.map((item)=>{

          return(<>
          <div>{item.email}</div>
            <div>{item.gender}</div>
          </>)
        })}</div>
      }
    </>
  )
}
