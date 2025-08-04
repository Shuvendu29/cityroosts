import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Box, ThemeProvider, CssBaseline } from '@mui/material';

// Theme
import { cityRoostsTheme } from './theme/cityRoostsTheme';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import { Login } from './components/Login';
import LoginPage from './pages/LoginPage';
import LoginRegisterPage from './pages/LoginRegisterPage';
import PropertyOwnerDashboard from './pages/PropertyOwnerDashboard';
import CustomerLogin from './pages/CustomerLogin';
import DashboardPage from './pages/DashboardPage';
import PropertiesPage from './pages/PropertiesPage';
import PaymentsPage from './pages/PaymentsPage';
import ServicesPage from './pages/ServicesPage';

// Services
import { AuthProvider } from './services/auth';

const queryClient = new QueryClient();

function App() {
  return (
    <ThemeProvider theme={cityRoostsTheme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Router>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/auth" element={<LoginRegisterPage />} />
              <Route path="/owner-dashboard" element={<PropertyOwnerDashboard />} />
              <Route path="/customer-login" element={<CustomerLogin />} />
              <Route path="/*" element={
                <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                  <Header />
                  <Box component="main" sx={{ flexGrow: 1, py: 3 }}>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/dashboard" element={<DashboardPage />} />
                      <Route path="/properties" element={<PropertiesPage />} />
                      <Route path="/payments" element={<PaymentsPage />} />
                      <Route path="/services" element={<ServicesPage />} />
                    </Routes>
                  </Box>
                  <Footer />
                </Box>
              } />
            </Routes>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
