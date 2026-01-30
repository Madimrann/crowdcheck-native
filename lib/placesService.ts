import { Place } from './types';

// TODO: Replace with your actual Google Maps API Key
export const GOOGLE_API_KEY = 'AIzaSyD-TiO8ZLbTHGQXFiv3J-nGV3GKsT04rzU';

interface GooglePlaceResult {
    place_id: string;
    name: string;
    geometry: {
        location: {
            lat: number;
            lng: number;
        };
    };
    vicinity: string;
    types: string[];
    rating?: number;
    user_ratings_total?: number;
    business_status?: string;
    photos?: {
        photo_reference: string;
        height: number;
        width: number;
    }[];
}

export const fetchNearbyPlaces = async (lat: number, lng: number): Promise<Place[]> => {
    if (!GOOGLE_API_KEY) {
        console.warn("Google API Key is missing. Returning empty list.");
        return [];
    }

    const radius = 2000; // 2km radius
    const type = 'restaurant'; // Default to restaurants for now, can be generic
    const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radius}&type=${type}&key=${GOOGLE_API_KEY}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.status !== 'OK') {
            console.error("Google Places API Error:", data.status, data.error_message);
            return [];
        }

        const results: GooglePlaceResult[] = data.results;

        // Transform Google Data to our CrowdCheck Place type
        return results.map(gPlace => {
            // Busyness Simulation (Restored per user request)
            const statuses: ('busy' | 'chill' | 'medium')[] = ['busy', 'chill', 'medium', 'medium'];
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

            // Construct Photo URL if available
            let photoUrl = null;
            if (gPlace.photos && gPlace.photos.length > 0) {
                const ref = gPlace.photos[0].photo_reference;
                photoUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${ref}&key=${GOOGLE_API_KEY}`;
            }

            return {
                id: gPlace.place_id,
                name: gPlace.name,
                latitude: gPlace.geometry.location.lat,
                longitude: gPlace.geometry.location.lng,
                address: gPlace.vicinity,
                type: gPlace.types[0],
                status: randomStatus, // Randomized initial status
                trend: Math.random() > 0.5 ? 'rising' : 'stable',
                currentUsers: Math.floor(Math.random() * 50) + 10,
                incomingUsers: Math.floor(Math.random() * 10),
                capacity: 100, // Estimated default
                confidence: 0,
                vibe: null,
                imageUrl: photoUrl || undefined,
                category: gPlace.types.includes('cafe') ? 'Cafe' : 'Food',
                description: `Rated ${gPlace.rating} stars by ${gPlace.user_ratings_total} users.`,
            };
        });

    } catch (error) {
        console.error("Failed to fetch places:", error);
        return [];
    }
};
