import { Student } from "./Student"


export const Login = () => {
    //props in react 
    const arr=["amit","faizan","ravina","lalit","vishal","anjali","suchita",'prachi',"abhishek"]
  
  return (
  <>
    <Student name="ravina" age={19} />
    {arr.map((students,index)=><div key={index}>{students}</div>)}
  </>
    
  )
}

