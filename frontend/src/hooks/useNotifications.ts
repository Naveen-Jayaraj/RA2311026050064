"use client";

import { useState, useEffect, useCallback } from 'react';

export interface NotificationData {
  ID: string;
  Type: string;
  Message: string;
  Timestamp: string;
  priority?: number;
}

export function useNotifications() {
  const [readIds, setReadIds] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('viewed_notification_ids');
    if (stored) {
      try {
        setReadIds(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse read IDs", e);
      }
    }
  }, []);

  const markAsRead = useCallback((id: string) => {
    setReadIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem('viewed_notification_ids', JSON.stringify(next));
      return next;
    });
  }, []);

  const isRead = useCallback((id: string) => {
    return readIds.includes(id);
  }, [readIds]);

  return { markAsRead, isRead, readIds };
}
