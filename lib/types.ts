export type CrowdStatus = 'busy' | 'medium' | 'chill' | 'unknown';
export type VibeType = '🔥' | '🐢' | '💀' | '✨' | null;

export interface Place {
    id: string;
    name: string;
    category: string;
    address: string;
    imageUrl?: string;
    currentUsers: number;     // Active users in geo-fence
    incomingUsers: number;    // Users saying "OMW"
    capacity: number;         // Max comfortable capacity
    confidence: number;       // 0-1 score of data reliability
    status: CrowdStatus;
    trend: 'rising' | 'falling' | 'stable';
    // Coordinates for Map
    latitude: number;
    longitude: number;
    // Vibe Check
    vibe: VibeType;
}

export type SignalType = 'thinking' | 'omw' | 'here' | 'vibe_vote' | 'report_wait' | 'sentiment';

export interface UserSignal {
    id: string;
    placeId: string;
    userId: string;
    type: SignalType;
    value?: string; // For vibe vote value
    timestamp: number;
}
