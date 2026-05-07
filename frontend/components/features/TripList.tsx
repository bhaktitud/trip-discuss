'use client';

import { Button } from '../ui/Button';
import { TripCard } from './TripCard';
import { useTrips } from '../../features/trip/useTrips';

export function TripList() {
  const { trips, loading, error, reload } = useTrips();

  if (loading) {
    return (
      <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200 text-slate-700">
        Loading trips...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl bg-white p-8 shadow-sm border border-rose-200 text-rose-700">
        <p className="font-semibold">Failed to load trips</p>
        <p className="mt-2 text-sm">{error}</p>
        <Button variant="secondary" size="md" onClick={reload}>
          Retry
        </Button>
      </div>
    );
  }

  if (trips.length === 0) {
    return (
      <section className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200 text-slate-700">
        <h2 className="text-2xl font-semibold">No trips available</h2>
        <p className="mt-2 text-slate-600">Check back later or refresh the page.</p>
        <div className="mt-6">
          <Button variant="primary" onClick={reload}>
            Refresh
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Upcoming trips</h2>
          <p className="mt-1 text-slate-600">Browse curated trip options for your group.</p>
        </div>
        <Button variant="secondary" size="md" onClick={reload}>
          Refresh
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {trips.map((trip) => (
          <TripCard key={trip.id} trip={trip} />
        ))}
      </div>
    </section>
  );
}
