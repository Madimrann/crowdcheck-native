import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Platform, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, PROVIDER_DEFAULT } from '../../components/Map';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';
import { crowdEngine } from '../../lib/crowdEngine';
import { Place } from '../../lib/types';
import { Badge } from '../../components/ui/Badge';
import { ReportModal } from '../../components/ui/ReportModal';
import { FeedbackModal } from '../../components/ui/FeedbackModal';
import { Bell, ChevronDown, ChevronUp } from 'lucide-react-native';
import { fetchNearbyPlaces } from '../../lib/placesService';

export default function Home() {
    const router = useRouter();
    const [places, setPlaces] = useState<Place[]>([]);
    const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [reportVisible, setReportVisible] = useState(false);
    const [feedbackVisible, setFeedbackVisible] = useState(false);
    const [filterMode, setFilterMode] = useState<'all' | 'viral' | 'open' | 'chill'>('all');
    const mapRef = useRef<MapView>(null);

    const loadData = () => {
        setPlaces(crowdEngine.getPlaces());
    };

    const toggleFilter = (mode: 'viral' | 'open' | 'chill') => {
        setFilterMode(prev => prev === mode ? 'all' : mode);
    };

    const filteredPlaces = places.filter(p => {
        if (filterMode === 'all') return true;
        if (filterMode === 'chill') return p.status === 'chill';
        if (filterMode === 'viral') return p.currentUsers > 30 || p.trend === 'rising';
        if (filterMode === 'open') return true; // Mock: assume all open
        return true;
    });

    useEffect(() => {
        loadData();
        const unsubscribe = crowdEngine.subscribe(loadData);

        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            if (mapRef.current) {
                mapRef.current.animateToRegion({
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01,
                });
            }

            // Fetch real places from Google
            const realPlaces = await fetchNearbyPlaces(location.coords.latitude, location.coords.longitude);
            if (realPlaces.length > 0) {
                crowdEngine.setPlaces(realPlaces);
                // setPlaces(realPlaces); // Triggered by subscription anyway
            }
        })();

        return unsubscribe;
    }, []);

    const handleMarkerPress = (place: Place) => {
        router.push({ pathname: '/place-detail', params: { placeId: place.id } });
    };

    const handleMapPress = () => {
        setSelectedPlace(null);
    };


    const INITIAL_REGION = {
        latitude: 3.1412,
        longitude: 101.6865,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
    };

    return (
        <View style={styles.container}>
            <MapView
                ref={mapRef}
                style={styles.map}
                provider={PROVIDER_DEFAULT}
                initialRegion={INITIAL_REGION}
                onPress={handleMapPress}
                userInterfaceStyle="light"
                showsUserLocation={true}
                showsMyLocationButton={true}
                showsBuildings={true}
                showsPointsOfInterest={false}
                showsCompass={false}
            >
                {filteredPlaces.map((place) => {
                    return (
                        <Marker
                            key={place.id}
                            coordinate={{ latitude: place.latitude, longitude: place.longitude }}
                            onPress={() => handleMarkerPress(place)}
                            anchor={{ x: 0.5, y: 0.5 }}
                        >
                            <View style={[styles.compactMarker, {
                                backgroundColor: place.status === 'busy' ? '#ef4444' :
                                    place.status === 'chill' ? '#22c55e' :
                                        place.status === 'medium' ? '#f97316' : '#9ca3af'
                            }]}>
                                <View style={styles.compactMarkerInner} />
                            </View>
                        </Marker>
                    );
                })}
            </MapView>

            <SafeAreaView style={styles.topContainer} pointerEvents="box-none">
                <View style={styles.searchHeader}>
                    <View style={styles.headerTop}>
                        <Text style={styles.headerTitle}>CrowdCheck</Text>
                        <TouchableOpacity>
                            <Bell size={20} color="#18181b" />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.searchBar}>
                        <Text style={styles.placeholderText}>Search for a place</Text>
                    </View>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterContainer}>
                    <TouchableOpacity
                        style={filterMode === 'viral' ? styles.filterChipActive : styles.filterChip}
                        onPress={() => toggleFilter('viral')}
                    >
                        <Text style={filterMode === 'viral' ? styles.filterTextActive : styles.filterText}>Viral Only</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={filterMode === 'open' ? styles.filterChipActive : styles.filterChip}
                        onPress={() => toggleFilter('open')}
                    >
                        <Text style={filterMode === 'open' ? styles.filterTextActive : styles.filterText}>Open Now</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={filterMode === 'chill' ? styles.filterChipActive : styles.filterChip}
                        onPress={() => toggleFilter('chill')}
                    >
                        <Text style={filterMode === 'chill' ? styles.filterTextActive : styles.filterText}>Chill Only</Text>
                    </TouchableOpacity>
                </ScrollView>
            </SafeAreaView>

            {/* Always visible Bottom List (Visual difference from Screen 2: shows 3 items) */}
            <View style={styles.bottomOverlay}>
                <View style={styles.lightCard}>
                    <View style={styles.listViewContainer}>
                        <TouchableOpacity
                            style={styles.sheetHeader}
                            onPress={() => setIsCollapsed(!isCollapsed)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.sheetTitle}>Nearby Places</Text>
                            {isCollapsed ? <ChevronUp size={20} color="#a1a1aa" /> : <ChevronDown size={20} color="#a1a1aa" />}
                        </TouchableOpacity>
                        {!isCollapsed && <View style={styles.separator} />}

                        {!isCollapsed && filteredPlaces.slice(0, 3).map((place, index) => (
                            <TouchableOpacity
                                key={place.id}
                                style={styles.listItem}
                                onPress={() => handleMarkerPress(place)}
                            >
                                <View style={styles.listItemRow}>
                                    {place.imageUrl && (
                                        <Image
                                            source={{ uri: place.imageUrl }}
                                            style={styles.listThumb}
                                        />
                                    )}
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.listItemName}>{place.name} <Text style={styles.listItemDist}>- 500m</Text></Text>
                                        <Text style={styles.listItemSubtitle}>
                                            Downtown • {place.status === 'busy' ? 'Open Now' : 'Updated 10 mins ago'}
                                        </Text>
                                    </View>
                                    <View style={[styles.statusBadgeSmall,
                                    place.status === 'busy' ? { backgroundColor: '#ef4444' } :
                                        place.status === 'chill' ? { backgroundColor: '#22c55e' } :
                                            { backgroundColor: '#f97316' }]}>
                                        <Text style={styles.statusBadgeTextSmall}>{place.status === 'busy' ? 'VERY BUSY' : place.status.toUpperCase()}</Text>
                                    </View>
                                </View>

                                {index < 2 && <View style={styles.listSeparator} />}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </View>

            {/* Note: Modals moved to place-detail.tsx mostly, but if global feedback needed, keep distinct */}
        </View>
    );
}

const getHeatmapStyle = (status: string) => {
    switch (status) {
        case 'busy':
            return {
                backgroundColorOuter: 'rgba(239, 68, 68, 0.15)',
                backgroundColorInner: 'rgba(239, 68, 68, 0.4)',
                borderColor: 'rgba(239, 68, 68, 0.5)',
                color: '#ef4444'
            };
        case 'medium':
            return {
                backgroundColorOuter: 'rgba(249, 115, 22, 0.15)',
                backgroundColorInner: 'rgba(249, 115, 22, 0.4)',
                borderColor: 'rgba(249, 115, 22, 0.5)',
                color: '#f97316'
            };
        case 'chill':
            return {
                backgroundColorOuter: 'rgba(34, 197, 94, 0.15)',
                backgroundColorInner: 'rgba(34, 197, 94, 0.4)',
                borderColor: 'rgba(34, 197, 94, 0.5)',
                color: '#22c55e'
            };
        default:
            return {
                backgroundColorOuter: 'rgba(150, 150, 150, 0.1)',
                backgroundColorInner: 'rgba(150, 150, 150, 0.3)',
                borderColor: '#ccc',
                color: '#888'
            };
    }
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f4f5',
    },
    map: {
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    },
    compactMarker: {
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#fff',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    compactMarkerInner: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#fff',
    },
    topContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
    },
    searchHeader: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 16,
        marginBottom: 12,
        marginTop: Platform.OS === 'android' ? 40 : 0,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        marginHorizontal: 16,
        borderRadius: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#3b82f6',
        letterSpacing: -0.5,
    },
    searchBar: {
        backgroundColor: '#f4f4f5',
        borderRadius: 12,
        padding: 12,
    },
    placeholderText: {
        color: '#9ca3af',
        fontSize: 15,
    },
    filterContainer: {
        paddingHorizontal: 16,
        gap: 8,
        paddingBottom: 8,
    },
    filterChip: {
        backgroundColor: '#fff',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#e4e4e7',
    },
    filterChipActive: {
        backgroundColor: '#18181b',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    filterText: {
        color: '#3f3f46',
        fontWeight: '600',
        fontSize: 13,
    },
    filterTextActive: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 13,
    },
    bottomOverlay: {
        position: 'absolute',
        bottom: 90,
        left: 16,
        right: 16,
    },
    lightCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
    },
    listViewContainer: {
        paddingBottom: 0,
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sheetTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#18181b',
    },
    sheetMore: {
        fontSize: 18,
        color: '#a1a1aa',
        letterSpacing: 2,
    },
    separator: {
        height: 1,
        backgroundColor: '#f4f4f5',
        marginBottom: 16,
    },
    listItem: {
        marginBottom: 16,
    },
    listItemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    listThumb: {
        width: 48,
        height: 48,
        borderRadius: 8,
        marginRight: 12,
        backgroundColor: '#f4f4f5',
    },
    listItemName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#18181b',
    },
    listItemDist: {
        fontWeight: '400',
        color: '#71717a',
        fontSize: 13,
    },
    statusBadgeSmall: {
        paddingVertical: 2,
        paddingHorizontal: 8,
        borderRadius: 4,
    },
    statusBadgeTextSmall: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
    },
    listItemSubtitle: {
        fontSize: 12,
        color: '#71717a',
    },
    listSeparator: {
        height: 1,
        backgroundColor: '#f4f4f5',
        marginTop: 12,
    },
});
