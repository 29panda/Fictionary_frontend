
/*import {
  createContext,
  useState,
  useUserContext as _useUserContext,
  useEffect,
} from "react";

const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [token, setToken] = useState("");
  const login = (new_token) => {
    localStorage.setItem("fictionary_token", new_token);
    setToken(new_token);
  };
  const logout = () => {
    localStorage.removeItem("fictionary_token", "");
    setToken("");
  };

  useEffect(() => {
    var _token = localStorage.getItem("fictionary_token");
    if (_token) {
      setToken(_token);
    }
  }, []);

  return (
    <UserContext.Provider value={{ token, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

const useUserContext = () => _useUserContext(UserContext);

export default useUserContext;
export { UserContext,UserProvider  , useUserContext };*/

import { createContext, useState, useEffect, useContext } from "react";

const UserContext = createContext(null);

const UserProvider = ({ children }) => {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);

  // ✅ Updated login to accept token + user object
  const login = (newToken, userData) => {
    localStorage.setItem("fictionary_token", newToken);
    localStorage.setItem("fictionary_user", JSON.stringify(userData));
    setToken(newToken);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("fictionary_token");
    localStorage.removeItem("fictionary_user");
    setToken("");
    setUser(null);
  };

  // ✅ Load from localStorage on mount
  useEffect(() => {
    const _token = localStorage.getItem("fictionary_token");
    const _user = localStorage.getItem("fictionary_user");
    if (_token) setToken(_token);
    if (_user) setUser(JSON.parse(_user));
  }, []);

  return (
    <UserContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        setUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

// ✅ Custom hook
export const useUserContext = () => useContext(UserContext);

export { UserContext, UserProvider };
