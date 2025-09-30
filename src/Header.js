import { Link } from "react-router-dom";


export default function Header(props) {

  return (
<div className='navBar'>

    <div className='buttons'>
    <div><Link to='/home'> Home</Link></div>
       
        <div><Link to='/aboutus'> About us</Link></div>
        <div><Link to='/contactus'> Contact us</Link></div>
    </div>
    <select>
        <option>india</option>
        <option>usa</option>
        <option>uk</option>
    </select>
    <div className='searchBar'>
          <input type='search' placeholder='search...'/>
    </div>
</div>
  )
}

