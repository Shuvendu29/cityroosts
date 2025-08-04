FAST_REFRESH=false
GENERATE_SOURCEMAP=false';
TSC_COMPILE_ON_ERROR=true
ESLINT_NO_DEV_ERRORS=true
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
  ListItem,
  ListItemAvatar,
  ListItemText,
} from '@mui/material';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import PlumbingIcon from '@mui/icons-material/Plumbing';
import ElectricalServicesIcon from '@mui/icons-material/ElectricalServices';
import LocalLaundryServiceIcon from '@mui/icons-material/LocalLaundryService';
import { sampleServices } from '../data/sampleServices';

export default function ServicesDetails() {
  // Map icon string to actual icon component
  const getIcon = (icon: string) => {
    switch (icon) {
      case 'CleaningServices':
        return <CleaningServicesIcon />;
      case 'Plumbing':
        return <PlumbingIcon />;
      case 'ElectricalServices':
        return <ElectricalServicesIcon />;
      case 'LocalLaundryService':
        return <LocalLaundryServiceIcon />;
      default:
        return <Avatar />;
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: 'background.default', minHeight: '100vh' }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 700 }}>
        Services We Provide
      </Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <List>
            {sampleServices.map((service) => (
              <ListItem key={service.name} sx={{ mb: 2 }}>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: 'primary.main' }}>{getIcon(service.icon)}</Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={<Typography variant="h6">{service.name}</Typography>}
                  secondary={
                    <>
                      {service.description}
                      <br />
                      <Typography variant="body2" color="text.secondary">
                        Provider: {service.provider} | Price: ₹{service.price} | {service.available ? 'Available' : 'Not Available'}
                      </Typography>
                    </>
                  }
                />
              </ListItem>
            ))}
          </List>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Why Choose CityRoosts Services?
              </Typography>
              <Typography variant="body1" color="text.secondary">
                - Trusted professionals with verified backgrounds<br />
                - Quick response and easy booking<br />
                - Transparent pricing and secure payments<br />
                - Satisfaction guaranteed for all services
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
