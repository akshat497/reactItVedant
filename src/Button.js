import React, { useEffect, useState } from 'react'
import { Cart } from './Cart'

export const Button = () => {
    const [first, setfirst] = useState(5)//initial state is 0 //hook

    //hooks in react lets u use the premiumum side of react

    //useeffect hook

    // useEffect(()=>{
    //     console.log("i am useeffect")
    //     setfirst(first+1)
    // },[first])


    function add(){
        //start of function
        setfirst(first+1)//scheduled
        console.log("inside funtion",first)
    }
    console.log("outside function",first)
  return (
    <div>
    <button onClick={add}>Add to cart </button>
    <div>
       <Cart count={first}/>
    </div>
    </div>
  )
}
