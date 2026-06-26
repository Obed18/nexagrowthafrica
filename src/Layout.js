import React from "react";
import { Outlet } from "react-router-dom";
import NavHero from "./components/NavHero";
import Footer from "./components/Footer";

const Layout = () => {
  return (
    <div className="app-container">
      <NavHero />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
