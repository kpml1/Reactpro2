import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

export default function Favorites() {
  const { favorites, toggleFav } = useContext(AppContext);

  if (favorites.length === 0) {
    return (
        <div className='container mt-5 text-center'>
            <h2>No favorites selected yet.</h2>
        </div>
    )
  }

  return (
    <div className='container mt-4'>
      <h1 className='display-4 text-center mb-4 text-danger'>My Favorites</h1>
      <div className='row'>
        {favorites.map(item => {
          return (
            <div key={item.login.uuid} className='col-md-4 mb-4'>
              <div className='card h-100 shadow-sm border-danger'>
                <img src={item.picture.large} className='card-img-top' alt='employee' />
                <div className='card-body'>
                  <h3 className='card-title'>{item.name.first} {item.name.last}</h3>
                  <p className='card-text'>
                    Age: {item.dob.age} <br />
                    Location: {item.location.city}, {item.location.country}
                  </p>
                  
                  
                  <button 
                    onClick={() => toggleFav(item)}
                    className='btn btn-outline-danger w-100'
                  >
                    Remove from Favorites
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}