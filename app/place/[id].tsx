import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, DimensionValue } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { crowdEngine } from '../../lib/crowdEngine';
import { Place } from '../../lib/types';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Users, Clock, ChevronLeft, MapPin } from 'lucide-react-native';

export default function PlaceDetail() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [place, setPlace] = useState<Place | undefined>();

    useEffect(() => {
        if (typeof id === 'string') {
            const load = () => setPlace(crowdEngine.getPlace(id));
            load();
            const unsubscribe = crowdEngine.subscribe(load);
            return unsubscribe;
        }
    }, [id]);

    if (!place) return (
        <View style={styles.container}>
            <Text style={{ color: '#64748b' }}>Loading...</Text>
        </View>
    );

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
            {/* Custom Header image or color block could go here, keeping it clean for now */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <ChevronLeft size={24} color="#0f172a" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Details</Text>
                <View style={{ width: 24 }} />
            </View>

            <View style={styles.content}>
                <Text style={styles.title}>{place.name}</Text>
                <View style={styles.addressRow}>
                    <MapPin size={16} color="#94a3b8" />
                    <Text style={styles.address}>{place.address}</Text>
                </View>

                <View style={styles.badgeRow}>
                    <Badge status={place.status} />
                    <Text style={styles.categoryBadge}>{place.category}</Text>
                </View>

                <View style={styles.grid}>
                    <Card style={styles.statCard}>
                        <Users size={20} color="#3b82f6" />
                        <Text style={styles.statValue}>{place.currentUsers}</Text>
                        <Text style={styles.statLabel}>Current People</Text>
                    </Card>
                    <Card style={styles.statCard}>
                        <Clock size={20} color="#f59e0b" />
                        <Text style={styles.statValue}>{place.incomingUsers}</Text>
                        <Text style={styles.statLabel}>Incoming</Text>
                    </Card>
                </View>

                <Text style={styles.sectionTitle}>Live Forecast</Text>
                <Card style={styles.forecastCard}>
                    <ForecastRow time="Now" level="Busy" color="#ef4444" width="80%" />
                    <View style={styles.divider} />
                    <ForecastRow time="+1h" level="Busy" color="#ef4444" width="85%" />
                    <View style={styles.divider} />
                    <ForecastRow time="+2h" level="Moderate" color="#f97316" width="60%" />
                    <View style={styles.divider} />
                    <ForecastRow time="+3h" level="Chill" color="#22c55e" width="30%" />
                </Card>

                <TouchableOpacity
                    style={styles.mainBtn}
                    onPress={() => crowdEngine.sendSignal(place.id, 'omw')}
                    activeOpacity={0.9}
                >
                    <Text style={styles.mainBtnText}>I'm going now!</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

function ForecastRow({ time, level, color, width }: { time: string, level: string, color: string, width: DimensionValue }) {
    return (
        <View style={styles.forecastRow}>
            <Text style={styles.timeLabel}>{time}</Text>
            <View style={styles.barTrack}>
                <View style={[styles.barFill, { backgroundColor: color, width }]} />
            </View>
            <Text style={[styles.levelLabel, { color }]}>{level}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 60, // Adjust for status bar
        paddingBottom: 20,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#f1f5f9',
    },
    backBtn: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#0f172a',
    },
    content: {
        padding: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    addressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 20,
    },
    address: {
        fontSize: 15,
        color: '#64748b',
    },
    badgeRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 32,
    },
    categoryBadge: {
        fontSize: 13,
        color: '#64748b',
        backgroundColor: '#f1f5f9',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        overflow: 'hidden',
        fontWeight: '600',
    },
    grid: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 32,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 24,
        gap: 8,
    },
    statValue: {
        fontSize: 28,
        fontWeight: '700',
        color: '#0f172a',
    },
    statLabel: {
        fontSize: 13,
        color: '#64748b',
        fontWeight: '500',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: 16,
    },
    forecastCard: {
        padding: 20,
        gap: 16,
        marginBottom: 32,
    },
    forecastRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    timeLabel: {
        width: 40,
        color: '#64748b',
        fontSize: 14,
        fontWeight: '600',
    },
    barTrack: {
        flex: 1,
        height: 6,
        backgroundColor: '#f1f5f9',
        borderRadius: 3,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        borderRadius: 3,
    },
    levelLabel: {
        width: 60,
        fontSize: 13,
        textAlign: 'right',
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#f1f5f9',
    },
    mainBtn: {
        backgroundColor: '#0f172a',
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        shadowColor: "#0f172a",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 10,
    },
    mainBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    }
});
