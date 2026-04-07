import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, User, Menu, X, Heart, GitCompare, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import useAuthStore from '@/store/authStore';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDark = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <nav 
      data-testid="navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/70 dark:bg-black/60 backdrop-blur-xl border-b border-white/40 dark:border-white/10 shadow-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link 
            to="/" 
            data-testid="navbar-logo"
            className="flex items-center space-x-2"
          >
            <Home className="h-6 w-6 text-primary" strokeWidth={2} />
            <span className="text-xl font-semibold tracking-tight">TrustNest</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/search" 
              data-testid="navbar-search-link"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Browse Properties
            </Link>
            {isAuthenticated ? (
              <>
                <Link 
                  to="/dashboard" 
                  data-testid="navbar-dashboard-link"
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  Dashboard
                </Link>
                {user?.role === 'owner' && (
                  <Link 
                    to="/owner" 
                    data-testid="navbar-owner-link"
                    className="text-sm font-medium hover:text-primary transition-colors"
                  >
                    My Listings
                  </Link>
                )}
                <Link 
                  to="/compare" 
                  data-testid="navbar-compare-link"
                  className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1"
                >
                  <GitCompare className="h-4 w-4" />
                  Compare
                </Link>
                <Link 
                  to="/profile" 
                  data-testid="navbar-profile-link"
                  className="text-sm font-medium hover:text-primary transition-colors"
                >
                  <User className="h-5 w-5" />
                </Link>
                <Button 
                  onClick={logout}
                  data-testid="navbar-logout-btn"
                  variant="ghost"
                  size="sm"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" data-testid="navbar-login-link">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/signup" data-testid="navbar-signup-link">
                  <Button size="sm" className="rounded-full">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
            <button
              onClick={toggleDark}
              data-testid="navbar-theme-toggle"
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            data-testid="navbar-mobile-menu-btn"
            className="md:hidden p-2"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          data-testid="navbar-mobile-menu"
          className="md:hidden bg-white dark:bg-card border-t border-border"
        >
          <div className="px-4 py-4 space-y-3">
            <Link to="/search" className="block py-2 text-sm font-medium">Browse Properties</Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="block py-2 text-sm font-medium">Dashboard</Link>
                {user?.role === 'owner' && (
                  <Link to="/owner" className="block py-2 text-sm font-medium">My Listings</Link>
                )}
                <Link to="/compare" className="block py-2 text-sm font-medium">Compare</Link>
                <Link to="/profile" className="block py-2 text-sm font-medium">Profile</Link>
                <button onClick={logout} className="block py-2 text-sm font-medium w-full text-left">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="block py-2 text-sm font-medium">Login</Link>
                <Link to="/signup" className="block py-2 text-sm font-medium">Sign Up</Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;