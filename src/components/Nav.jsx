import React from 'react'
import { Link } from 'react-router-dom'

function Nav() {
  return (
    <div>
      <nav>
        <ul>
            <li><Link to='/'>Home</Link></li>
        </ul>
        <ul>
            <li><Link to='/about'>About</Link></li>
        </ul>
        <ul>
            <li><Link to='/contact'>Contact</Link></li>
        </ul>
      </nav>
    </div>
  )
}

export default Nav
