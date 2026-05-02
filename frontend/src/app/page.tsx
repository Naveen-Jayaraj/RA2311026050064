"use client";

import { useState, useEffect } from 'react';
import { Container, Typography, Box, Alert, Skeleton, Fade } from '@mui/material';
import axios from 'axios';
import NotificationCard from '../components/NotificationCard';
import { useNotifications, NotificationData } from '../hooks/useNotifications';

export default function AllNotifications() {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isRead, markAsRead } = useNotifications();

  useEffect(() => {
    axios.get('http://localhost:3001/notifications?n=all')
      .then(res => {
        setNotifications(res.data);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load notifications.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <Container maxWidth="md" sx={{ mb: 6 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        All Notifications
      </Typography>
      
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box>
          {[1, 2, 3, 4, 5].map((i) => (
            <Box key={i} sx={{ mb: 2.5 }}>
              <Skeleton variant="rectangular" height={118} sx={{ borderRadius: 3 }} />
            </Box>
          ))}
        </Box>
      ) : (
        <Box>
          {!error && notifications.length === 0 && (
            <Box textAlign="center" py={8}>
              <Typography variant="h6" color="text.secondary">
                You're all caught up!
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                No notifications to show at the moment.
              </Typography>
            </Box>
          )}
          {notifications.map((notif, index) => (
            <Fade in={true} timeout={300 + index * 100} key={notif.ID}>
              <Box>
                <NotificationCard 
                  notification={notif} 
                  isRead={isRead(notif.ID)} 
                  onMarkRead={markAsRead} 
                />
              </Box>
            </Fade>
          ))}
        </Box>
      )}
    </Container>
  );
}
