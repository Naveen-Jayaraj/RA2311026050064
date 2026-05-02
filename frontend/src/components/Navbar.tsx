"use client";

import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NotificationsIcon from '@mui/icons-material/Notifications';

export default function Navbar() {
  const pathname = usePathname();

  const getButtonColor = (path: string) => {
    return pathname === path ? 'primary' : 'inherit';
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
              component={Link} 
              href="/"
              sx={{ fontWeight: pathname === '/' ? 700 : 500 }}
            >
              All
            </Button>
            <Button 
              color={getButtonColor('/priority')} 
              component={Link} 
              href="/priority"
              sx={{ fontWeight: pathname === '/priority' ? 700 : 500 }}
            >
              Priority
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
