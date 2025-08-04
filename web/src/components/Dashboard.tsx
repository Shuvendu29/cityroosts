import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Avatar,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  AppBar,
  Toolbar,
  IconButton,
  Menu,
  MenuItem,
  Badge
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Home,
  Payment,
  Build,
  Notifications,
  AccountCircle,
  Add,
  TrendingUp,
  MoneyOff,
  CheckCircle,
  Pending
} from '@mui/icons-material';
import { useAuth } from '../services/auth';
import CityRoostsLogo from './CityRoostsLogo';

interface DashboardProps {
  onLogout: () => void;
}

interface Property {
  id: string;
  title: string;
  address: string;
  rent: number;
  status: 'occupied' | 'vacant' | 'maintenance';
  tenantName?: string;
}

interface Payment {
  id: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'overdue';
  propertyTitle: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const { userProfile, logout } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    // Mock data - replace with actual API calls
    if (userProfile?.role === 'owner') {
      setProperties([
        {
          id: '1',
          title: 'Downtown Apartment',
          address: '123 Main St, City',
          rent: 1200,
          status: 'occupied',
          tenantName: 'John Doe'
        },
        {
          id: '2',
          title: 'Suburban House',
          address: '456 Oak Ave, Suburb',
          rent: 1800,
          status: 'vacant'
        }
      ]);
      
      setPayments([
        {
          id: '1',
          amount: 1200,
          date: '2024-01-01',
          status: 'paid',
          propertyTitle: 'Downtown Apartment'
        },
        {
          id: '2',
          amount: 1200,
          date: '2024-01-15',
          status: 'pending',
          propertyTitle: 'Downtown Apartment'
        }
      ]);
    } else {
      // Tenant data
      setPayments([
        {
          id: '1',
          amount: 1200,
          date: '2024-01-01',
          status: 'paid',
          propertyTitle: 'My Apartment'
        },
        {
          id: '2',
          amount: 1200,
          date: '2024-02-01',
          status: 'pending',
          propertyTitle: 'My Apartment'
        }
      ]);
    }
  }, [userProfile]);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    await logout();
    onLogout();
    handleMenuClose();
  };

  const getStatusChip = (status: string) => {
    const colors = {
      occupied: 'success',
      vacant: 'warning',
      maintenance: 'error',
      paid: 'success',
      pending: 'warning',
      overdue: 'error'
    };
    
    return (
      <Chip
        label={status.charAt(0).toUpperCase() + status.slice(1)}
        color={colors[status as keyof typeof colors] as any}
        size="small"
      />
    );
  };

  const getTotalRevenue = () => {
    return payments
      .filter(p => p.status === 'paid')
      .reduce((sum, p) => sum + p.amount, 0);
  };

  const getPendingAmount = () => {
    return payments
      .filter(p => p.status === 'pending')
      .reduce((sum, p) => sum + p.amount, 0);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Top Navigation */}
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar>
          <CityRoostsLogo width={120} />
          <Box sx={{ flexGrow: 1 }} />
          <IconButton color="inherit">
            <Badge badgeContent={4} color="primary">
              <Notifications />
            </Badge>
          </IconButton>
          <IconButton
            color="inherit"
            onClick={handleMenuClick}
          >
            <Avatar sx={{ width: 32, height: 32 }}>
              {userProfile?.name?.charAt(0).toUpperCase()}
            </Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
            <MenuItem onClick={handleMenuClose}>Settings</MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 3, mb: 3 }}>
        {/* Welcome Section */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" gutterBottom>
            Welcome back, {userProfile?.name}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {userProfile?.role === 'owner' 
              ? 'Manage your properties and track payments' 
              : 'Track your payments and property details'
            }
          </Typography>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {userProfile?.role === 'owner' ? (
            <>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Home color="primary" sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="h6">{properties.length}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Properties
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <TrendingUp color="success" sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="h6">${getTotalRevenue()}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Total Revenue
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Pending color="warning" sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="h6">${getPendingAmount()}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Pending Payments
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Build color="info" sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="h6">2</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Service Requests
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </>
          ) : (
            <>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <CheckCircle color="success" sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="h6">${getTotalRevenue()}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Paid This Year
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <MoneyOff color="warning" sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="h6">${getPendingAmount()}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Pending Payment
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Build color="info" sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="h6">1</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Service Requests
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </>
          )}
        </Grid>

        <Grid container spacing={3}>
          {/* Properties Section (Owner only) */}
          {userProfile?.role === 'owner' && (
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6">My Properties</Typography>
                  <Button startIcon={<Add />} variant="outlined" size="small">
                    Add Property
                  </Button>
                </Box>
                <List>
                  {properties.map((property) => (
                    <ListItem key={property.id} divider>
                      <ListItemIcon>
                        <Home />
                      </ListItemIcon>
                      <ListItemText
                        primary={property.title}
                        secondary={
                          <Box>
                            <Typography variant="body2">{property.address}</Typography>
                            <Typography variant="body2">
                              ${property.rent}/month • {getStatusChip(property.status)}
                            </Typography>
                            {property.tenantName && (
                              <Typography variant="body2">
                                Tenant: {property.tenantName}
                              </Typography>
                            )}
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </Paper>
            </Grid>
          )}

          {/* Recent Payments */}
          <Grid item xs={12} md={userProfile?.role === 'owner' ? 6 : 12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Recent Payments
              </Typography>
              <List>
                {payments.map((payment) => (
                  <ListItem key={payment.id} divider>
                    <ListItemIcon>
                      <Payment />
                    </ListItemIcon>
                    <ListItemText
                      primary={`$${payment.amount}`}
                      secondary={
                        <Box>
                          <Typography variant="body2">{payment.propertyTitle}</Typography>
                          <Typography variant="body2">
                            {new Date(payment.date).toLocaleDateString()} • {getStatusChip(payment.status)}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
