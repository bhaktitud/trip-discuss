import { render, screen, waitFor } from '@testing-library/react';
import { TripList } from './TripList';
import * as tripApi from '../../features/trip/trip.api';

jest.mock('../../features/trip/trip.api');

const mockedGetTrips = tripApi.getTrips as jest.MockedFunction<typeof tripApi.getTrips>;

const trips = [
  {
    id: 'trip-1',
    title: 'Weekend in Paris',
    location: 'Paris, France',
    date: '2026-07-11',
  },
];

test('renders trips after loading', async () => {
  mockedGetTrips.mockResolvedValue(trips);

  render(<TripList />);

  expect(screen.getByText(/loading trips/i)).toBeInTheDocument();

  await waitFor(() => {
    expect(screen.getByText(/weekend in paris/i)).toBeInTheDocument();
  });

  expect(screen.getByText(/paris, france/i)).toBeInTheDocument();
});
