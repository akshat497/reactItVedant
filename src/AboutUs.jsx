// AboutUs.js
import React, { useEffect, useState } from "react";

export function AboutUs() {
  const [first, setfirst] = useState([])
   const [names, setnames] = useState([])
  
  // Intentionally throw an error
  // throw new Error("Oops! AboutUs component crashed!");
  function addInLocalStorage(){
    
    let names=JSON.parse(localStorage.getItem("name"))||[];
      names.push(first) 
    localStorage.setItem("name",JSON.stringify(names))
    
  }
  function add(x,y){

    return x+y

  }

  function HOF(x,y,fun){

     return fun(x,y)

  }
console.log(HOF(3,4,add))


  // const nameFromLocal=localStorage.getItem("name")
 
  return(<>
{/* <div>Name:{namefromLocal}</div> */}
    <input type="text" value={first} onChange={(e)=>{setfirst(e.target.value)}}/>
    <button onClick={addInLocalStorage}>Save in locals storage</button>
  </>)

  // Normal return (won’t be reached)
  // return <div>About Us Page</div>;
}
