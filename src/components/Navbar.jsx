import React from 'react'

const Navbar = () => {
  return (
    <nav className="navbar">
        <div className='logo'>
            <h1>Horizon Courts</h1>
        </div>
        <div className="navlinks">
            <a href="">About Us</a>
            <a href="">Services</a>
            <a href="">Caches</a>
            <a href="">Events</a>
            <a href="">Contacts</a>
        </div>
        <div className="navleft">
            <a href="">Book now ↗</a>
        </div>
    </nav>
  )
}

export default Navbar
