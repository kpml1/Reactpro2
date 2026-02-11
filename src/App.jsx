import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import AppContextProvider from './context/AppContext';

import Header from './components/Header';
import Home from './pages/Home';
import About from './pages/About';
import Page404 from './pages/Page404';
import EmployeeInfo from './pages/EmployeeInfo'; 
import Favorites from './pages/Favorites';

function App() {
  return (
    <AppContextProvider>
      <BrowserRouter>
        <Header />
        <Routes> 
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/info/:uuid" element={<EmployeeInfo />} />
          <Route path="/favs" element={<Favorites />} />
          <Route path="*" element={<Page404 />} />
        </Routes>
      </BrowserRouter>
    </AppContextProvider>
  )
}

export default App