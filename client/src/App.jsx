import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/navbar.jsx";
import "./styles/index.css";
import Homepage from "./pages/HomePage.jsx";
import Pollpage from "./pages/PollPage.jsx";
import Createpage from "./pages/CreatePage.jsx";
const App = () => {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
    </>
  );
};

export default App;
