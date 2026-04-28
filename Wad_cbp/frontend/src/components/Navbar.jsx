import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User, LayoutDashboard, FileText, Compass, Sparkles } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                <Sparkles size={20} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                AI Career Navigator
            </Link>
            <div className="nav-links">
                {user ? (
                    <>
                        <Link to="/dashboard" className={isActive('/dashboard')}>
                            <LayoutDashboard size={16}/> Dashboard
                        </Link>
                        <Link to="/resume" className={isActive('/resume')}>
                            <FileText size={16}/> Resume
                        </Link>
                        <Link to="/career" className={isActive('/career')}>
                            <Compass size={16}/> Compass
                        </Link>
                        <Link to="/profile" className={isActive('/profile')}>
                            <User size={16}/> Profile
                        </Link>
                        <button onClick={handleLogout} className="btn btn-outline" style={{ marginLeft: '12px', padding: '8px 16px', fontSize: '0.85rem' }}>
                            <LogOut size={14} /> Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="nav-link">Login</Link>
                        <Link to="/register" className="btn btn-primary" style={{ padding: '8px 20px' }}>
                            <Sparkles size={14} /> Get Started
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
