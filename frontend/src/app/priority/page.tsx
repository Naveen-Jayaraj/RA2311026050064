"use client";

import { useState, useEffect } from 'react';
import { Container, Typography, Box, Alert, FormControl, InputLabel, Select, MenuItem, Slider, Skeleton, Fade, Card, CardContent } from '@mui/material';
import axios from 'axios';
import NotificationCard from '../../components/NotificationCard';
import { useNotifications, NotificationData } from '../../hooks/useNotifications';

export default function PriorityInbox() {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [limit, setLimit] = useState<number>(10);
  const [filterType, setFilterType] = useState<string>('All');
  
  const { isRead, markAsRead } = useNotifications();

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:3001/notifications?n=${limit}`)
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
  }, [limit]);

  const filteredNotifications = filterType === 'All' 
    ? notifications 
    : notifications.filter(n => n.Type === filterType);

  return (
    <Container maxWidth="md" sx={{ mb: 6 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
        Priority Inbox
      </Typography>
      
      <Card sx={{ mb: 4, bgcolor: 'background.paper' }}>
        <CardContent sx={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', p: 3, '&:last-child': { pb: 3 } }}>
          <Box sx={{ minWidth: 200, flex: 1 }}>
            <Typography gutterBottom color="text.secondary" fontWeight={500}>
              Showing Top {limit}
            </Typography>
            <Slider 
              value={limit} 
              onChange={(_, val) => setLimit(val as number)} 
              step={5} 
              marks 
              min={5} 
              max={50} 
              color="primary"
              sx={{ mt: 1 }}
            />
          </Box>
          <FormControl sx={{ minWidth: 200 }} size="medium">
            <InputLabel>Filter by Type</InputLabel>
            <Select
              value={filterType}
              label="Filter by Type"
              onChange={(e) => setFilterType(e.target.value)}
              sx={{ borderRadius: 2 }}
            >
              <MenuItem value="All">All Types</MenuItem>
              <MenuItem value="Placement">Placement</MenuItem>
              <MenuItem value="Result">Result</MenuItem>
              <MenuItem value="Event">Event</MenuItem>
            </Select>
          </FormControl>
        </CardContent>
      </Card>

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error}
        </Alert>
      )}
      
      {loading ? (
        <Box>
          {[1, 2, 3].map((i) => (
            <Box key={i} sx={{ mb: 2.5 }}>
              <Skeleton variant="rectangular" height={118} sx={{ borderRadius: 3 }} />
            </Box>
          ))}
        </Box>
      ) : (
        <Box>
          {!error && filteredNotifications.length === 0 && (
            <Box textAlign="center" py={8}>
              <Typography variant="h6" color="text.secondary">
                No notifications found
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Try adjusting your filters or limit.
              </Typography>
            </Box>
          )}
          {filteredNotifications.map((notif, index) => (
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
