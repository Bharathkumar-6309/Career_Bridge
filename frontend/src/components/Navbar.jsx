import { Link } from 'react-router-dom';
import { User, Briefcase, BookOpen } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass-nav flex justify-between items-center" style={{ padding: '1rem 2rem' }}>
      <Link to="/" className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold', textDecoration: 'none' }}>
        CareerBridge
      </Link>
      
      <div className="flex items-center gap-4">
        <Link to="/roles" className="btn btn-outline" style={{ border: 'none', padding: '0.5rem' }}>
          <BookOpen size={18} style={{ marginRight: '0.5rem' }} /> Roles
        </Link>
        <Link to="/jobs" className="btn btn-outline" style={{ border: 'none', padding: '0.5rem' }}>
          <Briefcase size={18} style={{ marginRight: '0.5rem' }} /> Jobs
        </Link>
        <Link to="/login" className="btn btn-primary">
          <User size={18} style={{ marginRight: '0.5rem' }} /> Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
