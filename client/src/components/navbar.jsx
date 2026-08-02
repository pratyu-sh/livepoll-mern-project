import React from 'react'
import {Link, useLocation} from 'react-router-dom'
import '../styles/navbar.css'


const Navbar = () => {
  const location = useLocation();
  return (
       <nav className='navbar'>
          <div className='navbar-container'>
            <Link to='/' className='navbar-logo'>
            <span className='navbar-logo-icon'>🔥</span>
            Livepoll </Link>
            

            <div>
              <Link to='/' className={`nav-link ${location.pathname === '/' ? 'active' : ''}` }>Home</Link>
              <Link to='/create' className={`nav-link nav-link-cta ${location.pathname === '/create' ? 'active': ''}`}> Create Poll </Link>
            </div>
            
          </div>
       </nav>
  )
}

export default Navbar
