import React, { createContext, useEffect, useState } from "react";
import axios from 'axios';

export const AppContext = createContext(null);

export default function AppContextProvider({ children }) {
  // Global Application State
  const [employees, setEmployees] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // 1. Load saved favorites from LocalStorage on app start
    const storedFavs = localStorage.getItem("myFavs");
    if (storedFavs) {
      setFavorites(JSON.parse(storedFavs));
    }
    // 2. Fetch employee data from API
    doApi(); 
  }, []);

  // Fetch data with Failover mechanism (Primary -> Backup)
  const doApi = async () => {
    setLoading(true);
    
    // Configuration: Primary API supports 'seed' (consistent data), Backup API is for emergencies
    const mainUrl = "https://randomuser.me/api/?results=10&seed=google";
    const backupUrl = "https://monkeys.co.il/api2/wo.php";

    try {
      // Attempt 1: Fetch from Primary Server
      const { data } = await axios.get(mainUrl);
      console.log("Loaded from Main Server (Google Seed)");
      
      // Normalize data structure (Handle different API response formats)
      if (data.results) {
        setEmployees(data.results);
      } else {
        setEmployees(data);
      }
      
    } catch (error) {
      // Failover Triggered: Main server unreachable, switching to Backup
      console.warn("Main server failed, switching to backup server...");
      
      try {
        // Attempt 2: Fetch from Backup Server
        const { data } = await axios.get(backupUrl);
        console.log("Loaded from Backup Server");

        if (data.results) {
          setEmployees(data.results);
        } else {
          setEmployees(data); 
        }
      } catch (backupError) {
        // Critical Failure: Both servers are down
        alert("System Error: Both servers are unavailable. Please try again later.");
      }
    } finally {
      // Ensure loading spinner is disabled regardless of success/failure
      setLoading(false);
    }
  }

  // Toggle favorite status (Add if not exists, Remove if exists)
  const toggleFav = (item) => {
    let newFavs;
    const isInFav = favorites.find(fav => fav.login.uuid === item.login.uuid);

    if (isInFav) {
      newFavs = favorites.filter(fav => fav.login.uuid !== item.login.uuid);
    } else {
      newFavs = [...favorites, item];
    }

    setFavorites(newFavs);
    saveToLocal(newFavs);
  }

  const saveToLocal = (_ar) => {
    localStorage.setItem("myFavs", JSON.stringify(_ar));
  }

  const checkIfFav = (uuid) => {
    return favorites.some(item => item.login.uuid === uuid);
  }

  const globalVal = {
    employees,
    favorites,
    toggleFav,
    checkIfFav,
    loading
  }

  return (
    <AppContext.Provider value={globalVal}>
      {children}
    </AppContext.Provider>
  )
}