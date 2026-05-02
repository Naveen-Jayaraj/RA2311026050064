import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import NotificationsIcon from '@mui/icons-material/Notifications';

export default function Navbar() {
  const location = useLocation();

  const getButtonColor = (path: string) => {
    return location.pathname === path ? 'primary' : 'inherit';
  };

  return (
    <AppBar position="sticky" sx={{ mb: 4, top: 0, zIndex: 1100 }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <NotificationsIcon sx={{ mr: 1.5, color: 'primary.main' }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Campus<Box component="span" sx={{ color: 'primary.main' }}>Notify</Box>
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button 
              color={getButtonColor('/')} 
              component={RouterLink} 
              to="/"
              sx={{ fontWeight: location.pathname === '/' ? 700 : 500 }}
            >
              All
            </Button>
            <Button 
              color={getButtonColor('/priority')} 
              component={RouterLink} 
              to="/priority"
              sx={{ fontWeight: location.pathname === '/priority' ? 700 : 500 }}
            >
              Priority
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
