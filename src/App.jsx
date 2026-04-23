import React from 'react';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import './index.css';

function App() {
  return (
    <HashRouter>
      <div className="App">
        <div id="header">
          <div className="container">
            <nav>
              <h1 className="logo"><span>V</span>aideesh.</h1>
              <ul id="sidemenu">
                <li>
                  <NavLink to="/" className={({ isActive }) => (isActive ? 'active-link' : '')}>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/projects" className={({ isActive }) => (isActive ? 'active-link' : '')}>
                    Projects
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>

        <div className="copyright">
          <p>Copyright Vaideesh K</p>
        </div>
      </div>
    </HashRouter>
  );
}

export default App;