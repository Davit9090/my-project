import { NavLink } from "react-router-dom";
import { useState } from "react";
import "./header.css";


import homeIcon from "../assets/images/icons/Group46.png";
import tvIcon from "../assets/images/icons/Group56.png";
import movieIcon from "../assets/images/icons/Group54.png";
import genresIcon from "../assets/images/icons/Group53.png";
import watchLaterIcon from "../assets/images/icons/Group47.png";
import searchIcon from "../assets/images/icons/search.png";



const Header = () => {
  const [search, setSearch] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const links = [
    { to: "/", label: "HOME", icon: homeIcon },
    { to: "/tvshows", label: "TV SHOWS", icon: tvIcon },
    { to: "/movies", label: "MOVIES", icon: movieIcon },
    { to: "/genres", label: "GENRES", icon: genresIcon },
    { to: "/watchlater", label: "WATCH LATER", icon: watchLaterIcon },
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    console.log("Search:", search);
  };

  const handleNavClick = () => {
    setIsExpanded(false);
  };

  return (
    <>
      <header
        className={isExpanded ? "expanded" : ""}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <nav className="navbar">
          <form className="nav-item search-item" onSubmit={handleSearchSubmit}>
            <label htmlFor="search">
              <img src={searchIcon} alt="Search" className="nav-icon" />
            </label>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              id="search"
            />
          </form>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `nav-item${isActive ? " active" : ""}`
              }
              onClick={handleNavClick}
            >
              <img src={link.icon} alt={link.label} className="nav-icon" />
              <span>{link.label}</span>
            </NavLink>
          ))}
          <div className="extra-links">
            <button
              className="nav-item extra"
              onClick={() => {
                handleNavClick();
                console.log("LANGUAGE");
              }}
            >
              <span>LANGUAGE</span>
            </button>
            <NavLink
              to="/HelpPage"
              className={({ isActive }) =>
                `nav-item extra${isActive ? " active" : ""}`
              }
              onClick={handleNavClick}
            >
              <span>GET HELP</span>
            </NavLink>
            <button
              className="nav-item extra"
              onClick={() => {
                handleNavClick();
                console.log("EXIT");
              }}
            >
              <span>EXIT</span>
            </button>
          </div>
        </nav>
      </header>
      <div
        className={`overlay ${isExpanded ? "active" : ""}`}
        onClick={() => setIsExpanded(false)}
      ></div>
    </>
  );
};

export default Header;
