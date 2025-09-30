import React, { useContext } from 'react'
import { NewContext } from './context/NewContextStates';




export const Home = () => {
 const {name}= useContext(NewContext);
  return (
    <div>{name}</div>
  )
}
