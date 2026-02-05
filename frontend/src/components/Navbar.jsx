import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <h1 style={{ 
          fontSize: '1.5rem', 
          fontWeight: '800', 
          background: 'linear-gradient(to right, #6366f1, #ec4899)', 
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent',
          margin: 0,
          letterSpacing: '-0.5px'
        }}>
          MovieVerse
        </h1>
      </Link>
      
      <div>
        {user ? (
          <>
            <span style={{ marginRight: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Hello, {user.username}</span>
            {user.role === 'admin' && (
              <Link to="/admin" className="nav-link" style={{ marginRight: '1rem' }}>Admin Dashboard</Link>
            )}
            <button onClick={handleLogout} className="btn" style={{ background: '#f1f5f9', color: '#475569', border: '1px solid #e2e8f0' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontWeight: 600 }}>Login</Link>
            <Link to="/signup" className="btn btn-primary" style={{ marginLeft: '1rem', textDecoration: 'none', boxShadow: '0 4px 6px rgba(99, 102, 241, 0.4)' }}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
