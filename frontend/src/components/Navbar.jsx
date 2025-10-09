// components/Navbar.jsx (Modified)

import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Balaji</div>
      <ul>
        <li><a href="#about">About</a></li>
        {/* ... other links */}
        <li>
          <Link to="/admin">
            <button style={{ backgroundColor: 'transparent', color: 'var(--accent)', border: '1px solid var(--accent)', padding: '5px 10px', cursor: 'pointer' }}>
              Admin
            </button>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
export default Navbar;