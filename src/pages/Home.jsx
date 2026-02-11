import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function Home() {
  const { employees, loading, toggleFav, checkIfFav } = useContext(AppContext);
  const [search, setSearch] = useState("");

  const filtered = (employees || []).filter(item => {
    const fullName = (item.name.first + " " + item.name.last).toLowerCase();
    return fullName.includes(search.toLowerCase());
  });

  if (loading) return <div className="container mt-5 text-center"><h2>Loading...</h2></div>;

  return (
    <div className='container'>
      <h1 className='display-4 my-3 text-center'>Employee Search</h1>
      
      <input 
        onChange={(e) => setSearch(e.target.value)} 
        type="text" 
        className='form-control mb-4 shadow-sm' 
        placeholder='Search by name...' 
      />

      <div className='row'>
        {filtered.map(item => {
          const isFav = checkIfFav(item.login.uuid);

          return (
            <div key={item.login.uuid} className='col-md-4 mb-4'>
              <div className='card h-100 shadow-sm'>
                <img src={item.picture.large} className='card-img-top' alt='employee' />
                
                <div className='card-body'>
                  <h3 className='card-title'>{item.name.first} {item.name.last}</h3>
                  <p className='card-text'>
                    Age: {item.dob.age} <br />
                    Location: {item.location.city}, {item.location.country}
                  </p>
                  
                  <div className='d-flex justify-content-between'>
                    <Link to={`/info/${item.login.uuid}`} className='btn btn-primary'>
                        More Info
                    </Link>

                    <button 
                        onClick={() => toggleFav(item)}
                        className={isFav ? 'btn btn-danger' : 'btn btn-secondary'}
                    >
                        {isFav ? "Remove Fav" : "Add Fav"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}