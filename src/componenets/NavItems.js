import { Link } from "react-router-dom";

const NavItems = () => (
  <div className="nav-items">
    <ul>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/about">About</Link></li>
      <li><Link to="/contact">Contact</Link></li>
      <li className="nav-watchlist">Watchlist</li>
    </ul>
  </div>
);

export default NavItems;
