export interface AITripOption {

    id: number;

    title: string;

    transport: string;

    hotel: string;

    food: string;

    duration: string;

    totalCost: number;

    rating: number;

    image: string;

    itinerary: string[];

    weather: string;

}

export interface AIResponse {

    trips: AITripOption[];

}