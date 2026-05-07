import { TripList } from "../components/features/TripList";

export default function Home() {
  return (
    <main className="p-6">
      <section className="max-w-5xl mx-auto space-y-6">
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
          <h1 className="text-4xl font-semibold text-slate-900">Trip Discuss</h1>
          <p className="mt-2 text-slate-600">Browse upcoming trips and join your next group adventure.</p>
        </div>
        <TripList />
      </section>
    </main>
  );
}
