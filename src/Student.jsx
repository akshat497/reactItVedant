import React from 'react'

export const Student = (props) => {
  return (
    <div onClick={props.handleParent}>my name is {props.name} and my age is {props.age}</div>
  )
}
