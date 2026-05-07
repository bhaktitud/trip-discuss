import Link from 'next/link';
import type { TripSummary } from "../../features/trip/trip.api";

type TripCardProps = {
  trip: TripSummary;
};

export function TripCard({ trip }: TripCardProps) {
  return (
    <Link href={`/trips/${trip.id}`} className="block rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-sky-500">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">{trip.title}</h2>
          <p className="mt-1 text-sm text-slate-500">{trip.location}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700">
          {trip.date}
        </span>
      </div>
    </Link>
  );
}
