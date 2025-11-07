import React from "react";
import { Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container, Box } from "@mui/material";
import { Logout } from "@mui/icons-material";

// ✅ Import Pages
import ResidentsPage from "./pages/ResidentsPage";
import HouseholdsPage from "./pages/HouseholdsPage";
import IncidentsPage from "./pages/IncidentsPage";
import DocumentsPage from "./pages/DocumentsPage";
import CertificatePage from "./pages/CertificatePage";
import UsersPage from "./pages/UsersPage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { logout, isAuthenticated, getCurrentUser } from "./api/authApi";

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getCurrentUser();
  const isAdmin = user?.role === 'admin';
  
  // Hide navbar on login page
  const isLoginPage = location.pathname === '/login';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Navbar - Hidden on login page */}
      {!isLoginPage && (
        <AppBar position="static" color="primary">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">Barangay Information System</Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Button color="inherit" component={Link} to="/residents">
              Residents
            </Button>
            <Button color="inherit" component={Link} to="/households">
              Households
            </Button>
            <Button color="inherit" component={Link} to="/incidents">
              Incidents
            </Button>
            <Button color="inherit" component={Link} to="/documents">
              Documents
            </Button>
            <Button color="inherit" component={Link} to="/certificate">
              Certificate
            </Button>
            {isAdmin && (
              <Button color="inherit" component={Link} to="/users">
                Users
              </Button>
            )}
            {user && (
              <Typography variant="body2" sx={{ mr: 1 }}>
                {user.full_name || user.username} ({user.role})
              </Typography>
            )}
            <Button
              color="inherit"
              startIcon={<Logout />}
              onClick={handleLogout}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      )}

      {/* Main Content */}
      <Container sx={{ marginTop: isLoginPage ? 0 : 4 }}>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <ResidentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/residents"
            element={
              <ProtectedRoute>
                <ResidentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/households"
            element={
              <ProtectedRoute>
                <HouseholdsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/incidents"
            element={
              <ProtectedRoute>
                <IncidentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/documents"
            element={
              <ProtectedRoute>
                <DocumentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/certificate"
            element={
              <ProtectedRoute>
                <CertificatePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <UsersPage />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </Container>
    </>
  );
}

export default function App() {
  return <AppContent />;
}
