import TripCard from "./TripCard";

interface Props {
    trips: any[];
    onBook: (trip: any) => void;
    onView: (trip: any) => void;
}

export default function AITripCards({
    trips,
    onBook,
    onView,
}: Props) {
    if (!trips.length) {
        return null;
    }

    return (
        <div className="max-w-7xl mx-auto mt-12 grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {trips.map((trip, index) => (
                <div key={trip.id ?? index}>
                    <TripCard
                        title={trip.title}
                        price={trip.totalCost}
                        duration={trip.duration}
                        transport={trip.transport}
                        hotel={trip.hotel}
                        rating={trip.rating}
                        image={trip.image}
                        weather={trip.weather}
                        weatherIcon={trip.weatherIcon}
                        distance={trip.distance}
                        travelTime={trip.travelTime}
                        onBook={() => onBook(trip)}
                        onView={() => onView(trip)}
                    />
                </div>
            ))}
        </div>
    );
}