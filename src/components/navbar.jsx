import React, { Component } from 'react';
const NavBar =({totalCounters})=>{
    console.log("Navbar - Rendered");
        return (<nav className="navbar bg-body-tertiary">
  <div className="container-fluid">
    <span className="navbar-brand mb-0 h1">Navbar</span>
    <span className="badge bg-pill bg-secondary">{totalCounters}</span>
  </div>
</nav>
        );
    };

    

 
export default NavBar;