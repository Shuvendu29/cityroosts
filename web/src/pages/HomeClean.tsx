import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  useTheme,
  Fade,
} from '@mui/material';
import { Search, Payment, Build, Home, CheckCircle } from '@mui/icons-material';
import { keyframes, alpha } from '@mui/system';
import CityRoostsLogo from '../components/CityRoostsLogo';

// Animation keyframes
const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;
const slideInFromBottom = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;
const slideInFromLeft = keyframes`
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
`;
const slideInFromRight = keyframes`
  from { opacity: 0; transform: translateX(30px); }
  to { opacity: 1; transform: translateX(0); }
`;

const features = [
  {
    icon: <Search sx={{ fontSize: 48 }} />, title: 'Find Your Perfect Home',
    description: 'Browse our curated collection of quality rental properties with verified listings.'
  },
  {
    icon: <Payment sx={{ fontSize: 48 }} />, title: 'Secure Payments',
    description: 'Easy monthly rent payments through our integrated system with payment reminders.'
  },
  {
    icon: <Build sx={{ fontSize: 48 }} />, title: 'Professional Services',
    description: 'Access to maintenance, cleaning, and property management services.'
  },
  {
    icon: <Home sx={{ fontSize: 48 }} />, title: 'Long-term Agreements',
    description: 'Stable rental agreements with transparent terms and professional management.'
  },
  {
    icon: <CheckCircle sx={{ fontSize: 48 }} />, title: 'Team Visits',
    description: 'Scheduled property visits and inspections to ensure quality and standards.'
  },
];

const HomeClean: React.FC = () => {
  const theme = useTheme();
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: '100vh',
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
          display: 'flex',
          alignItems: 'center',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ textAlign: 'center', py: { xs: 8, md: 12 } }}>
            <Fade in={true} timeout={1000}>
              <Box>
                <Box sx={{ mb: 4, animation: `${floatAnimation} 3s ease-in-out infinite` }}>
                  <CityRoostsLogo width={200} animated={true} variant="light" />
                </Box>
                <Typography
                  variant="h2"
                  component="h1"
                  sx={{
                    mb: 3,
                    fontWeight: 800,
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    textShadow: '0 4px 8px rgba(0,0,0,0.3)',
                    animation: `${slideInFromLeft} 1s ease-out 0.5s both`,
                  }}
                >
                  Your Premium Home
                  <br />
                  <Box component="span" sx={{ color: theme.palette.secondary.light }}>
                    Awaits You
                  </Box>
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    mb: 4,
                    opacity: 0.9,
                    maxWidth: 600,
                    mx: 'auto',
                    lineHeight: 1.6,
                    animation: `${slideInFromRight} 1s ease-out 0.7s both`,
                  }}
                >
                  Discover exceptional rental properties with long-term agreements, professional services, and seamless payment solutions.
                </Typography>
                <Box sx={{
                  display: 'flex',
                  gap: 3,
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  animation: `${slideInFromBottom} 1s ease-out 0.9s both`,
                }}>
                  <Button
                    variant="contained"
                    size="large"
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1.2rem',
                      borderRadius: 3,
                      background: 'rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      '&:hover': {
                        background: 'rgba(255,255,255,0.3)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    Explore Properties
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1.2rem',
                      borderRadius: 3,
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      color: 'white',
                      '&:hover': {
                        background: 'rgba(255,255,255,0.2)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    List Your Property
                  </Button>
                </Box>
              </Box>
            </Fade>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            variant="h3"
            component="h2"
            sx={{
              mb: 3,
              fontWeight: 700,
              background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Why Choose CityRoosts?
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            We provide comprehensive solutions for modern rental living
          </Typography>
        </Box>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Fade in={true} timeout={1000} style={{ transitionDelay: `${index * 200}ms` }}>
                <Card
                  sx={{
                    height: '100%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                    borderRadius: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Box
                      sx={{
                        color: theme.palette.primary.main,
                        mb: 3,
                        animation: `${floatAnimation} 3s ease-in-out infinite`,
                        animationDelay: `${index * 0.5}s`,
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Fade>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Stats Section */}
      <Box
        sx={{
          py: { xs: 6, md: 10 },
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} sx={{ textAlign: 'center' }}>
            <Grid item xs={12} md={4}>
              <Typography variant="h3" color="primary" gutterBottom sx={{ fontWeight: 700 }}>
                1000+
              </Typography>
              <Typography variant="h6" color="text.secondary">Verified Properties</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h3" color="primary" gutterBottom sx={{ fontWeight: 700 }}>
                500+
              </Typography>
              <Typography variant="h6" color="text.secondary">Happy Tenants</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h3" color="primary" gutterBottom sx={{ fontWeight: 700 }}>
                200+
              </Typography>
              <Typography variant="h6" color="text.secondary">Properties Renovated</Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', py: { xs: 6, md: 10 } }}>
          <Typography
            variant="h4"
            component="h2"
            gutterBottom
            sx={{ fontWeight: 700, mb: 3 }}
          >
            Ready to Get Started?
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
            Join thousands of satisfied property owners and tenants who trust CityRoosts for their rental needs
          </Typography>
          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 3,
                fontSize: '1.1rem',
                '&:hover': {
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Get Started Today
            </Button>
            <Button
              variant="outlined"
              size="large"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 3,
                fontSize: '1.1rem',
                '&:hover': {
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Learn More
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HomeClean;
      title: 'Find Your Perfect Home',
      description: 'Browse through our curated collection of quality rental properties with verified listings',
    },
    {
      icon: <Payment sx={{ fontSize: 48 }} />,
      title: 'Secure Payments',
      description: 'Easy monthly rent payments through our integrated Razorpay system with payment reminders',
    },
    {
      icon: <Build sx={{ fontSize: 48 }} />,
      title: 'Professional Services',
      description: 'Access to maintenance, cleaning, and property management services through our network',
    },
    {
      icon: <Home sx={{ fontSize: 48 }} />,
      title: 'Long-term Agreements',
      description: 'Stable rental agreements with transparent terms and professional property management',
    },
    {
      icon: <CheckCircle sx={{ fontSize: 48 }} />,
      title: 'Team Visits',
      description: 'Scheduled property visits and inspections to ensure quality and maintenance standards',
    },
    {
      icon: <Payment sx={{ fontSize: 48 }} />,
      title: 'Instant Communication',
      description: 'Direct WhatsApp integration for quick communication between tenants and owners',
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: '100vh',
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
          display: 'flex',
          alignItems: 'center',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="white" fill-opacity="0.05"%3E%3Cpath d="M20 20c0 0 8-8 8-8s8 8 8 8-8 8-8 8-8-8-8-8z"/%3E%3C/g%3E%3C/svg%3E")',
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ textAlign: 'center', py: { xs: 8, md: 12 } }}>
            <Fade in={true} timeout={1000}>
              <Box>
                <Box sx={{ mb: 4, animation: `${floatAnimation} 3s ease-in-out infinite` }}>
                  <CityRoostsLogo 
                    width={200} 
                    animated={true}
                    variant="light"
                  />
                </Box>
                <Typography 
                  variant="h2" 
                  component="h1" 
                  sx={{ 
                    mb: 3,
                    fontWeight: 800,
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    textShadow: '0 4px 8px rgba(0,0,0,0.3)',
                    animation: `${slideInFromLeft} 1s ease-out 0.5s both`,
                  }}
                >
                  Your Premium Home
                  <br />
                  <Box component="span" sx={{ color: theme.palette.secondary.light }}>
                    Awaits You
                  </Box>
                </Typography>
                <Typography 
                  variant="h5" 
                  sx={{ 
                    mb: 4, 
                    opacity: 0.9,
                    maxWidth: 600,
                    mx: 'auto',
                    lineHeight: 1.6,
                    animation: `${slideInFromRight} 1s ease-out 0.7s both`,
                  }}
                >
                  Discover exceptional rental properties with long-term agreements, 
                  professional services, and seamless payment solutions.
                </Typography>
                <Box sx={{ 
                  display: 'flex', 
                  gap: 3, 
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  animation: `${slideInFromBottom} 1s ease-out 0.9s both`,
                }}>
                  <Button
                    variant="contained"
                    size="large"
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1.2rem',
                      borderRadius: 3,
                      background: 'rgba(255,255,255,0.2)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      '&:hover': {
                        background: 'rgba(255,255,255,0.3)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    Explore Properties
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1.2rem',
                      borderRadius: 3,
                      background: 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      color: 'white',
                      '&:hover': {
                        background: 'rgba(255,255,255,0.2)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    List Your Property
                  </Button>
                </Box>
              </Box>
            </Fade>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography 
            variant="h3" 
            component="h2" 
            sx={{ 
              mb: 3,
              fontWeight: 700,
              background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Why Choose CityRoosts?
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            We provide comprehensive solutions for modern rental living
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Fade in={true} timeout={1000} style={{ transitionDelay: `${index * 200}ms` }}>
                <Card
                  sx={{
                    height: '100%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                    borderRadius: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.15)}`,
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Box 
                      sx={{ 
                        color: theme.palette.primary.main, 
                        mb: 3,
                        animation: `${floatAnimation} 3s ease-in-out infinite`,
                        animationDelay: `${index * 0.5}s`,
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Fade>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Stats Section */}
      <Box sx={{ 
        py: { xs: 6, md: 10 }, 
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} sx={{ textAlign: 'center' }}>
            <Grid item xs={12} md={4}>
              <Typography variant="h3" color="primary" gutterBottom sx={{ fontWeight: 700 }}>
                1000+
              </Typography>
              <Typography variant="h6" color="text.secondary">Verified Properties</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h3" color="primary" gutterBottom sx={{ fontWeight: 700 }}>
                500+
              </Typography>
              <Typography variant="h6" color="text.secondary">Happy Tenants</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h3" color="primary" gutterBottom sx={{ fontWeight: 700 }}>
                200+
              </Typography>
              <Typography variant="h6" color="text.secondary">Properties Renovated</Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', py: { xs: 6, md: 10 } }}>
          <Typography 
            variant="h4" 
            component="h2" 
            gutterBottom 
            sx={{ 
              fontWeight: 700,
              mb: 3,
            }}
          >
            Ready to Get Started?
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
            Join thousands of satisfied property owners and tenants who trust CityRoosts for their rental needs
          </Typography>
          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button 
              variant="contained" 
              size="large" 
              sx={{ 
                px: 4, 
                py: 1.5,
                borderRadius: 3,
                fontSize: '1.1rem',
                '&:hover': {
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Get Started Today
            </Button>
            <Button 
              variant="outlined" 
              size="large"
              sx={{ 
                px: 4, 
                py: 1.5,
                borderRadius: 3,
                fontSize: '1.1rem',
                '&:hover': {
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Learn More
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;
