import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import Login from './components/Login';
import Signup from './components/Signup';
import Navigation from './components/Navigation';
import TodoList from './components/TodoList';
import UserProfile from './components/UserProfile';
import { authAPI } from './api/auth';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

function App() {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('todos');
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'

  // Check authentication status on app load
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      
      if (token && userData) {
        try {
          const user = JSON.parse(userData);
          setUser(user);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Error parsing user data:', error);
          handleLogout();
        }
      }
    };

    checkAuth();
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    setCurrentPage('todos');
  };

  const handleSignupSuccess = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    setCurrentPage('todos');
  };

  const handleLogout = () => {
    authAPI.logout();
    setUser(null);
    setIsAuthenticated(false);
    setCurrentPage('todos');
  };

  const handleProfileUpdate = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
  };

  const switchToSignup = () => {
    setAuthMode('signup');
  };

  const switchToLogin = () => {
    setAuthMode('login');
  };

  // Render authentication screens
  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50', width: '100vw', maxWidth: '100%' }}>
          {authMode === 'login' ? (
            <Login 
              onSwitchToSignup={switchToSignup}
              onLoginSuccess={handleLoginSuccess}
            />
          ) : (
            <Signup 
              onSwitchToLogin={switchToLogin}
              onSignupSuccess={handleSignupSuccess}
            />
          )}
        </Box>
      </ThemeProvider>
    );
  }

  // Render authenticated app
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50', width: '100vw', maxWidth: '100%' }}>
        <Navigation 
          user={user}
          onLogout={handleLogout}
          onNavigate={handleNavigation}
        />
        
        <Box sx={{ pt: 2, width: '100%' }}>
          {currentPage === 'todos' && <TodoList />}
          {currentPage === 'profile' && (
            <UserProfile 
              user={user}
              onLogout={handleLogout}
              onProfileUpdate={handleProfileUpdate}
            />
          )}
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
