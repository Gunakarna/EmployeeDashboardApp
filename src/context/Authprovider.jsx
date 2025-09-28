import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userdata, setUserData] = useState({ employees: [], admin: [] });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Initialize data only once (if not already present in localStorage)
    if (!localStorage.getItem("employees")) {
      localStorage.setItem("employees", JSON.stringify([])); // start with empty
    }
    if (!localStorage.getItem("admin")) {
      localStorage.setItem("admin", JSON.stringify([])); // start with empty
    }

    // Load data from localStorage
    const employees = JSON.parse(localStorage.getItem("employees")) || [];
    const admin = JSON.parse(localStorage.getItem("admin")) || [];

    setUserData({ employees, admin });
    setLoaded(true);
  }, []);

  return (
    <AuthContext.Provider value={{ userdata, setUserData, loaded }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
