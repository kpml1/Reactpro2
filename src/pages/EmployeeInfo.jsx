import React, { useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';

const myIcon = new Icon({
    iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});

export default function EmployeeInfo() {
  const { uuid } = useParams();
  const { employees, favorites, toggleFav, checkIfFav } = useContext(AppContext);
  const navigate = useNavigate();

  const employee = employees.find(item => item.login.uuid === uuid);

  if (!employee) {
    return (
      <div className="container mt-5 text-center">
        <h2>Employee not found or loading...</h2>
        <button onClick={() => navigate(-1)} className='btn btn-dark mt-3'>Back</button>
      </div>
    );
  }

  const isFav = checkIfFav(employee.login.uuid);
  const lat = parseFloat(employee.location.coordinates.latitude);
  const lng = parseFloat(employee.location.coordinates.longitude);

  return (
    <div className='container mt-4'>
      <button onClick={() => navigate(-1)} className='btn btn-outline-dark mb-3'>Back to List</button>
      
      <div className='card shadow'>
        <div className='row g-0'>
          <div className='col-md-4 text-center p-3'>
            <img 
              src={employee.picture.large} 
              className="img-fluid rounded-circle shadow" 
              alt={employee.name.first} 
            />
          </div>
          <div className='col-md-8'>
            <div className='card-body'>
              <h2 className='card-title display-6'>
                {employee.name.first} {employee.name.last}
              </h2>
              <hr />
              <p><strong>Email:</strong> {employee.email}</p>
              <p><strong>Phone:</strong> {employee.phone}</p>
              <p><strong>Address:</strong> {employee.location.street.number} {employee.location.street.name}, {employee.location.city}, {employee.location.country}</p>
              <p><strong>Age:</strong> {employee.dob.age}</p>
              
              <button 
                onClick={() => toggleFav(employee)}
                className={isFav ? 'btn btn-danger' : 'btn btn-info text-white'}
              >
                 {isFav ? "Remove from Favorites" : "Add to Favorites"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className='mt-4 mb-5 border p-2 shadow-sm'>
        <h3 className='mb-3'>Location Map:</h3>
        {!isNaN(lat) && !isNaN(lng) ? (
            <MapContainer center={[lat, lng]} zoom={13} scrollWheelZoom={false} style={{ height: "400px", width: "100%" }}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; OpenStreetMap contributors'
            />
            <Marker position={[lat, lng]} icon={myIcon}>
                <Popup>
                {employee.location.city}, {employee.location.country}
                </Popup>
            </Marker>
            </MapContainer>
        ) : (
            <p>Location data not available for map.</p>
        )}
      </div>
    </div>
  )
}