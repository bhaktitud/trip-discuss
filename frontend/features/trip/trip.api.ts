import { apiFetch } from "../../lib/api";

export type TripSummary = {
  id: string;
  title: string;
  location: string;
  date: string;
};

export type TripDetails = TripSummary & {
  description: string;
  minParticipants: number;
  maxParticipants: number;
  status: string;
};

export type TripMessage = {
  id: string;
  tripId: string;
  userId?: string;
  content: string;
  type: string;
  createdAt: string;
};

export async function getTrips() {
  return apiFetch<TripSummary[]>("/api/v1/trips");
}

export async function getTrip(tripId: string) {
  return apiFetch<TripDetails>(`/api/v1/trips/${tripId}`);
}

export async function joinTrip(tripId: string) {
  return apiFetch<{ participant: unknown; payment: unknown }>(`/api/v1/trips/${tripId}/join`, {
    method: 'POST',
  });
}

export async function getTripMessages(tripId: string) {
  return apiFetch<TripMessage[]>(`/api/v1/trips/${tripId}/messages`);
}
