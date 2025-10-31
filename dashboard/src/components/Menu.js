import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", path: "/" },
  { label: "Orders", path: "/orders" },
  { label: "Holdings", path: "/holdings" },
  { label: "Positions", path: "/positions" },
  { label: "Funds", path: "/funds" },
  { label: "Apps", path: "/apps" }
];

const Menu = () => {
  const location = useLocation();
  const [isProfileDropdownOpen, setisProfileDropdownOpen] = useState(false);

  const handleProfileClick = () => {
    setisProfileDropdownOpen((open) => !open);
  };

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} alt="Logo"/>
      <div className="menus">
        <ul>
          {menuItems.map((item, idx) => (
            <li key={item.path}>
              <Link to={item.path} style={{ textDecoration: "none" }}>
                <p className={location.pathname === item.path ? "menu selected" : "menu"}>
                  {item.label}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
          {isProfileDropdownOpen && (
            <div className="profile-dropdown">
              <ul>
                <li>Profile</li>
                <li>Logout</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
