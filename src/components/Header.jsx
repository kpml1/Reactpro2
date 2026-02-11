import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className='container-fluid bg-info'>
      <div className='container p-2'>
        <div className='row align-items-center'>
          <div className='logo col-auto'>
            <h2>Employee App</h2>
          </div>
          <nav className='col-auto'>
            <ul className='d-flex list-unstyled m-0 gap-3'>
              <li><Link to="/" className='text-decoration-none text-dark fw-bold'>Home</Link></li>
              <li><Link to="/about" className='text-decoration-none text-dark fw-bold'>About</Link></li>
              <li><Link to="/favs" className='text-decoration-none text-dark fw-bold'>Favorites</Link></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}