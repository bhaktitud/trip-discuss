'use client';

import Link from 'next/link';
import { Button } from '../ui/Button';
import { TripChat } from './TripChat';
import { useTrip } from '../../features/trip/useTrip';
import { useAuthStore } from '../../features/auth/auth.store';

type TripDetailProps = {
  tripId: string;
};

export function TripDetail({ tripId }: TripDetailProps) {
  const user = useAuthStore((state) => state.user);
  const { trip, messages, loading, error, join, joinLoading, joinError, reload, setMessages } = useTrip(tripId);

  if (loading) {
    return (
      <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200 text-slate-700">
        Loading trip details...
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="rounded-3xl bg-white p-8 shadow-sm border border-rose-200 text-rose-700">
        <p className="font-semibold">Unable to load the trip</p>
        <p className="mt-2 text-sm">{error || 'Trip not found'}</p>
        <div className="mt-6">
          <Button variant="secondary" size="md" onClick={reload}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">{trip.title}</h1>
            <p className="mt-3 text-slate-600">{trip.description}</p>
          </div>
          <div className="space-y-3 rounded-3xl bg-slate-50 p-6">
            <div className="text-sm text-slate-500">Participants</div>
            <div className="text-2xl font-semibold text-slate-900">
              {trip.minParticipants} - {trip.maxParticipants}
            </div>
            <div className="text-sm text-slate-600">Status: {trip.status}</div>
            <div className="space-y-3">
            {user ? (
              <>
                <Button onClick={join} disabled={joinLoading}>
                  {joinLoading ? 'Joining...' : 'Join this trip'}
                </Button>
                {joinError ? <p className="text-sm text-rose-600">{joinError}</p> : null}
              </>
            ) : (
              <div className="space-y-3 rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                <p>You must be logged in to join this trip.</p>
                <Link href="/login" className="inline-block rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700">
                  Login to join
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      </section>

      <TripChat tripId={tripId} messages={messages} setMessages={setMessages} />
    </div>
  );
}
