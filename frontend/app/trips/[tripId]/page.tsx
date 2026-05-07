'use client';

import { useParams } from 'next/navigation';
import { TripDetail } from '../../../components/features/TripDetail';

export default function TripPage() {
  const params = useParams();

  if (!params.tripId) {
    return (
      <main className="p-6">
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-rose-200 text-rose-700">
          Invalid trip selected.
        </div>
      </main>
    );
  }

  return (
    <main className="p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <TripDetail tripId={params.tripId} />
      </div>
    </main>
  );
}
