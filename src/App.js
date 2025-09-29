
import { Route, Routes } from 'react-router-dom';
import { AboutUs } from './AboutUs';

import { Button } from './Button';
import { ContactUs } from './ContactUs';
import Header from './Header';
import { Home } from './Home';

import { Login } from './Login';
import { Student } from './Student';
import { Address } from './Address';
import Uncontrolled from './Unconteolled';

function App() {
  let name="vishal"
  function helloChild(){
    alert("hello i am parent and my child is caaling this function")
  }
  return (
  <>
  <Header/>
  <Uncontrolled/>
   <Routes>

    <Route path='/home' element={<Home/>}/>
     <Route path='/aboutus' element={<AboutUs/>}/>
      <Route path='/contactus' element={<ContactUs/>}>
             <Route path='address' element={Address}/>
      </Route>
   </Routes>
  {/* <Login/>
  <Student name={name} age={23} handleParent={helloChild}/>
    <Student name="lalit" age={23}/> */}
 
  </>
  );
}

export default App;
