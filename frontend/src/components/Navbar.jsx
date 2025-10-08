// components/Navbar.jsx (Modified)

function Navbar({ setMode }) {
  return (
    <nav className="navbar">
      <div className="logo">Balaji</div>
      <ul>
        <li><a href="#about">About</a></li>
        {/* ... other links */}
        <li>
          <button 
            onClick={() => setMode('admin')} 
            style={{ 
              backgroundColor: 'transparent', 
              color: 'var(--accent)', 
              border: '1px solid var(--accent)', 
              padding: '5px 10px', 
              cursor: 'pointer' 
            }}
          >
            Admin
          </button>
        </li>
      </ul>
    </nav>
  );
}
export default Navbar;