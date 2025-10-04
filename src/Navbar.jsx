import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import './Navbar.css';
import logo from './assets/Apps4pro.png'
import profile from './assets/profile.jpg'

function Navbar() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="navbar">
      
      <img src={logo} alt="logo" className="logo" />
      <div className="container">
        <Link to='/Exchange'>Exchange</Link>
        <Link to='/Mapping'>Mapping</Link>
        <Link to='/Setting'>Setting</Link>
      </div>

      <div className="profile" ref={dropdownRef}>
        <img
          src={profile}
          alt="profile"
          className="profile-icon"
          onClick={() => setOpen(!open)}
        />
        {open && (
          <div className="dropdown">
            <p>My Account</p>
            <p>Settings</p>
            <p>Logout</p>
          </div>
        )}
      </div>
    </div>
  );
}
export default Navbar;
