'use client';

import { useEffect, useState } from 'react';
import { getTrip, getTripMessages, joinTrip, TripDetails, TripMessage } from './trip.api';

export function useTrip(tripId: string) {
  const [trip, setTrip] = useState<TripDetails | null>(null);
  const [messages, setMessages] = useState<TripMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [joinLoading, setJoinLoading] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);

  const loadTrip = async () => {
    setLoading(true);
    setError(null);

    try {
      const [tripData, tripMessages] = await Promise.all([getTrip(tripId), getTripMessages(tripId)]);
      setTrip(tripData);
      setMessages(tripMessages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load trip');
    } finally {
      setLoading(false);
    }
  };

  const join = async () => {
    setJoinLoading(true);
    setJoinError(null);

    try {
      await joinTrip(tripId);
      await loadTrip();
    } catch (err) {
      setJoinError(err instanceof Error ? err.message : 'Failed to join trip');
    } finally {
      setJoinLoading(false);
    }
  };

  useEffect(() => {
    loadTrip();
  }, [tripId]);

  return {
    trip,
    messages,
    loading,
    error,
    joinLoading,
    joinError,
    reload: loadTrip,
    join,
    setMessages,
  };
}
