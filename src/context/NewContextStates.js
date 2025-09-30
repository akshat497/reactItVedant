import React, { createContext } from 'react'

export const NewContext=createContext();

export const NewContextStates = ({children}) => {

    const [name, setName] = React.useState("akshat")
  return (
    <NewContext.Provider value={{name}}>
     {children}
    </NewContext.Provider>
  )
}
