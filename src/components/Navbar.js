import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">JobBoard</Link>
      <div className="nav-links">
        <Link to="/jobs">Browse Jobs</Link>
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/register">Sign Up</Link>}
        {user && user.role === 'employer' && <Link to="/employer/dashboard">Dashboard</Link>}
        {user && user.role === 'candidate' && <Link to="/candidate/dashboard">Dashboard</Link>}
        {user && <button className="link-btn" onClick={handleLogout}>Logout</button>}
      </div>
    </nav>
  );
}
