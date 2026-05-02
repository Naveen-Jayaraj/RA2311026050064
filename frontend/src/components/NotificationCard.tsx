"use client";

import { Card, CardContent, Typography, Box, Chip, alpha } from '@mui/material';
import { NotificationData } from '../hooks/useNotifications';

interface Props {
  notification: NotificationData;
  isRead: boolean;
  onMarkRead: (id: string) => void;
}

const typeColors: Record<string, 'primary' | 'secondary' | 'success' | 'warning' | 'info'> = {
  Event: 'info',
  Result: 'success',
  Placement: 'warning',
};

export default function NotificationCard({ notification, isRead, onMarkRead }: Props) {
  return (
    <Card 
      onClick={() => onMarkRead(notification.ID)}
      sx={{ 
        mb: 2.5, 
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        borderLeft: isRead ? `4px solid ${alpha('#ffffff', 0.1)}` : `4px solid #3B82F6`,
        bgcolor: isRead ? 'background.paper' : alpha('#3B82F6', 0.05),
        opacity: isRead ? 0.75 : 1,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          opacity: 1,
        }
      }}
    >
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Box flex={1} mr={2}>
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ 
                fontWeight: isRead ? 500 : 700,
                color: isRead ? 'text.secondary' : 'text.primary',
                lineHeight: 1.4
              }}
            >
              {notification.Message}
            </Typography>
            {!isRead && (
              <Chip 
                size="small" 
                label="New" 
                color="primary" 
                sx={{ 
                  mt: 1, 
                  height: 22, 
                  fontSize: '0.75rem',
                  animation: 'pulse 2s infinite',
                  '@keyframes pulse': {
                    '0%': { boxShadow: '0 0 0 0 rgba(59, 130, 246, 0.4)' },
                    '70%': { boxShadow: '0 0 0 6px rgba(59, 130, 246, 0)' },
                    '100%': { boxShadow: '0 0 0 0 rgba(59, 130, 246, 0)' }
                  }
                }} 
              />
            )}
          </Box>
          <Chip 
            label={notification.Type} 
            color={typeColors[notification.Type] || 'default'} 
            size="small"
            sx={{ fontWeight: 600 }}
          />
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
          {new Date(notification.Timestamp).toLocaleString(undefined, { 
            dateStyle: 'medium', 
            timeStyle: 'short' 
          })}
        </Typography>
      </CardContent>
    </Card>
  );
}
