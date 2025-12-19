{/*import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Leaderboard from "./pages/Leaderboard/Leaderboard";

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";

import PowerUps from "./pages/cards/PowerUps";
import PowerUpShop from "./pages/cards/PowerUpShop";
import Question from "./pages/Play/Question";
import Navbar from "./components/Navbar/Navbar";
import GameFinished from "./pages/finish/game-finished";

import Updates from "./pages/cards/Updates";
const App = () => {
  return (
  <Router>
    <Navbar />  
    <Routes>
      
      <Route path="/" element={<Home />} />
      <Route path="/play" element={<Question />} />
      <Route path="/sign-in" element={<Login />} />
      <Route path="/leaderboard" element={<Leaderboard />} />
      <Route path="/powerups" element={<PowerUps />} />

      <Route path="/powerupshop" element={<PowerUpShop />} />
      <Route path="/game-finished" element={<GameFinished />} />
      <Route path="/updates" element={<Updates />} />
      <Route path="*" element={<div>404 - Page Not Found</div>} />

    </Routes>

  </Router>
  );
};

export default App;*/}

/*import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Leaderboard from "./pages/Leaderboard/Leaderboard";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import PowerUps from "./pages/cards/PowerUps";
import PowerUpShop from "./pages/cards/PowerUpShop";
import Question from "./pages/Play/Question";
import Navbar from "./components/Navbar/Navbar";
import GameFinished from "./pages/finish/game-finished";
import Updates from "./pages/cards/Updates";*/

/*import {UserContext} from "./pages/context/UserContext"; // your context

const App = () => {
  // Store user info and token in context
  const [user, setUser] = useState({
    username: "",
    points: 0,
    current_round: 1,
    asteroid: false,
    planet_boost: false,
    cosmic_reveal: false,
    dimensional_echo: false,
    picture: "",
  });

  const [token, setToken] = useState("");

  const login = (newToken, userData) => {
    setToken(newToken);
    setUser(userData);
    // Optional: save token to localStorage to persist on reload
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setToken("");
    setUser({
      username: "",
      points: 0,
      current_round: 1,
      asteroid: false,
      planet_boost: false,
      cosmic_reveal: false,
      dimensional_echo: false,
      picture: "",
    });
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <UserContext.Provider value={{ user, token, login, logout, setUser }}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/play" element={<Question />} />
          <Route path="/sign-in" element={<Login />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/powerups" element={<PowerUps />} />
          <Route path="/powerupshop" element={<PowerUpShop />} />
          <Route path="/game-finished" element={<GameFinished />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="*" element={<div>404 - Page Not Found</div>} />
        </Routes>
      </Router>
    </UserContext.Provider>
  );
};

export default App;*/

import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Leaderboard from "./pages/Leaderboard/Leaderboard";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import PowerUps from "./pages/cards/PowerUps";
import PowerUpShop from "./pages/cards/PowerUpShop";
import Question from "./pages/Play/Question";
import Navbar from "./components/Navbar/Navbar";
import GameFinished from "./pages/finish/game-finished";
import Updates from "./pages/cards/Updates";

const Layout = () => {
  const location = useLocation();

  // ❌ hide navbar on login page
  const hideNavbar = location.pathname === "/sign-in";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/play" element={<Question />} />
        <Route path="/sign-in" element={<Login />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/powerups" element={<PowerUps />} />
        <Route path="/powerupshop" element={<PowerUpShop />} />
        <Route path="/game-finished" element={<GameFinished />} />
        <Route path="/updates" element={<Updates />} />
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <Router>
      <Layout />
    </Router>
  );
};

export default App;


