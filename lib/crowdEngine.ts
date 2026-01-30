import { Place, UserSignal, SignalType, CrowdStatus } from './types';

class CrowdEngine {
    private places: Place[] = [];
    private signals: UserSignal[] = [];
    private listeners: (() => void)[] = [];

    constructor() {
        // initMockData removed, will rely on setPlaces or default empty
        this.initMockData();
        // Simulation restored per user request
        if (typeof window !== 'undefined' || true) {
            setInterval(() => this.simulateRandomActivity(), 5000);
        }
    }

    setPlaces(newPlaces: Place[]) {
        this.places = newPlaces;
        this.notify();
    }

    private initMockData() {
        // Mocking near Putrajaya/Cyberjaya based on user reference or generic KL location
        // Defaulting to a central location for demo
        this.places = [
            {
                id: '1',
                name: 'Super Ramen Bar',
                category: 'Food',
                address: '123 Noodle St',
                currentUsers: 45,
                incomingUsers: 12,
                capacity: 50,
                confidence: 0.85,
                status: 'busy',
                trend: 'rising',
                latitude: 3.1412,
                longitude: 101.6865, // Near KLCC
                vibe: '🔥',
            },
            {
                id: '2',
                name: 'The Night Owl',
                category: 'Club',
                address: '88 Beat Ave',
                currentUsers: 15,
                incomingUsers: 3,
                capacity: 200,
                confidence: 0.9,
                status: 'chill',
                trend: 'stable',
                latitude: 3.1425,
                longitude: 101.6880,
                vibe: '💀',
            },
            {
                id: '3',
                name: 'Blue Bottle Cafe',
                category: 'Cafe',
                address: '4th & King',
                currentUsers: 32,
                incomingUsers: 5,
                capacity: 60,
                confidence: 0.6,
                status: 'medium',
                trend: 'stable',
                latitude: 3.1400,
                longitude: 101.6850,
                vibe: null,
            }
        ];
    }

    getPlaces(): Place[] {
        return [...this.places];
    }

    getPlace(id: string): Place | undefined {
        return this.places.find(p => p.id === id);
    }

    getUserSignals(): UserSignal[] {
        return [...this.signals].sort((a, b) => b.timestamp - a.timestamp);
    }

    getRecommendations(currentPlaceId: string): Place[] {
        const current = this.getPlace(currentPlaceId);
        if (!current) return [];

        // Simple logic: same category, different ID, status is NOT busy
        return this.places.filter(p =>
            p.id !== currentPlaceId &&
            p.category === current.category &&
            p.status !== 'busy'
        ).slice(0, 2); // Return top 2
    }

    sendSignal(placeId: string, type: SignalType, value?: string) {
        const signal: UserSignal = {
            id: Math.random().toString(36).substr(2, 9),
            placeId,
            userId: 'me',
            type,
            value,
            timestamp: Date.now()
        };
        this.signals.push(signal);

        if (type === 'vibe_vote' && value) {
            const place = this.places.find(p => p.id === placeId);
            if (place) {
                // Simple logic: last vote wins for demo
                // In real app: aggregate votes
                place.vibe = value as any;
            }
        } else {
            this.processSignal(signal);
        }

        this.notify();
    }

    private processSignal(signal: UserSignal) {
        const place = this.places.find(p => p.id === signal.placeId);
        if (!place) return;

        if (signal.type === 'here') {
            place.currentUsers++;
            // If users > capacity * 0.8 -> busy
            this.updateStatus(place);
        } else if (signal.type === 'omw') {
            place.incomingUsers++;
            place.trend = 'rising';
        }
    }

    private updateStatus(place: Place) {
        const load = place.currentUsers / place.capacity;
        if (load > 0.8) place.status = 'busy';
        else if (load > 0.4) place.status = 'medium';
        else place.status = 'chill';
    }

    private simulateRandomActivity() {
        // Randomly add/remove people to make it feel alive
        const place = this.places[Math.floor(Math.random() * this.places.length)];
        const change = Math.random() > 0.5 ? 1 : -1;
        place.currentUsers = Math.max(0, place.currentUsers + change);
        this.updateStatus(place);
        this.notify();
    }

    subscribe(listener: () => void) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    private notify() {
        this.listeners.forEach(l => l());
    }
}

// Singleton instance
export const crowdEngine = new CrowdEngine();
