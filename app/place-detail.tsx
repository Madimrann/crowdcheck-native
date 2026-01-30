import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { crowdEngine } from '../lib/crowdEngine';
import { useState, useEffect } from 'react';
import { Place } from '../lib/types';
import { FeedbackModal } from '../components/ui/FeedbackModal';
import { ReportModal } from '../components/ui/ReportModal';

export default function PlaceDetail() {
    const router = useRouter();
    const { placeId } = useLocalSearchParams<{ placeId: string }>();
    const [place, setPlace] = useState<Place | null>(null);
    const [reportVisible, setReportVisible] = useState(false);
    const [feedbackVisible, setFeedbackVisible] = useState(false);

    useEffect(() => {
        if (placeId) {
            const p = crowdEngine.getPlace(placeId);
            setPlace(p || null);
        }
    }, [placeId]);

    const handleIntent = (type: 'thinking' | 'omw' | 'here') => {
        if (!place) return;
        crowdEngine.sendSignal(place.id, type);

        if (type === 'here') {
            // Simulate check-in delay then show report/feedback flow
            setTimeout(() => setReportVisible(true), 1000);
        }
    };

    if (!place) return <View style={styles.container} />;

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ChevronLeft size={24} color="#18181b" />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerTitle} numberOfLines={1}>{place.name}</Text>
                    <Text style={styles.headerSubtitle}>
                        {place.category} • {place.status === 'busy' ? 'Open Now' : 'Open'}
                    </Text>
                </View>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Large Status Circle */}
                <View style={styles.statusSection}>
                    <View style={[styles.statusCircle, {
                        backgroundColor: place.status === 'busy' ? '#ef4444' :
                            place.status === 'chill' ? '#22c55e' : '#f97316'
                    }]}>
                        <Text style={styles.statusCircleText}>
                            {place.status === 'busy' ? 'VERY BUSY' : place.status.toUpperCase()}
                        </Text>
                        <Text style={styles.statusCircleSubtext}>
                            {place.status === 'busy' ? 'Long Wait Likely' :
                                place.status === 'chill' ? 'No Wait Expected' : 'Short Wait'}
                        </Text>
                    </View>
                </View>

                {/* Peak Time & Crowd Trend */}
                <View style={styles.infoSection}>
                    <Text style={styles.peakTime}>Peak time: 7:00 PM - 9:00 PM</Text>
                    <View style={styles.trendRow}>
                        <View style={styles.trendDot} />
                        <Text style={styles.trendText}>Crowd increasing now</Text>
                    </View>
                </View>

                {/* Intent Buttons */}
                <View style={styles.actionList}>
                    <TouchableOpacity style={styles.actionButton} onPress={() => handleIntent('thinking')}>
                        <Text style={styles.actionEmoji}>😊</Text>
                        <Text style={styles.actionText}>Thinking of going</Text>
                        <ChevronRight size={20} color="#d4d4d8" style={styles.actionChevron} />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.actionButton} onPress={() => handleIntent('omw')}>
                        <View style={styles.iconCircle}>
                            <Text>📍</Text>
                        </View>
                        <Text style={styles.actionText}>On my way</Text>
                        <ChevronRight size={20} color="#d4d4d8" style={styles.actionChevron} />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.actionButton} onPress={() => handleIntent('here')}>
                        <View style={[styles.iconCircle, { backgroundColor: '#ef4444' }]}>
                            <Text>📍</Text>
                        </View>
                        <Text style={styles.actionText}>I'm here</Text>
                        <ChevronRight size={20} color="#d4d4d8" style={styles.actionChevron} />
                    </TouchableOpacity>
                </View>

                {/* Usual Crowd Chart Stub */}
                <View style={styles.crowdSection}>
                    <Text style={styles.sectionTitle}>Usual Crowd</Text>
                    <View style={styles.chartContainer}>
                        <View style={styles.timeSlot}><Text style={styles.timeText}>12PM</Text></View>
                        <View style={styles.chartBarSpacer} />
                        <View style={styles.chartBarSpacer} />
                        <View style={[styles.chartBarActive, { backgroundColor: '#f97316', height: 20 }]} />
                        <View style={[styles.chartBarActive, { backgroundColor: '#ef4444', flex: 2, alignItems: 'center', justifyContent: 'center' }]}>
                            <Text style={styles.busyNowTag}>BUSY NOW</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <ReportModal
                visible={reportVisible}
                placeId={place.id}
                onClose={() => {
                    setReportVisible(false);
                    setTimeout(() => setFeedbackVisible(true), 500);
                }}
            />

            <FeedbackModal
                visible={feedbackVisible}
                placeId={place.id}
                onClose={() => setFeedbackVisible(false)}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f5f9',
    },
    backButton: {
        padding: 4,
    },
    headerTitleContainer: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#18181b',
    },
    headerSubtitle: {
        fontSize: 12,
        color: '#71717a',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    statusSection: {
        alignItems: 'center',
        paddingVertical: 40,
    },
    statusCircle: {
        width: 200,
        height: 200,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#ef4444",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    statusCircleText: {
        fontSize: 24,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 4,
    },
    statusCircleSubtext: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '500',
    },
    infoSection: {
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    peakTime: {
        fontSize: 15,
        fontWeight: '700',
        color: '#3f3f46',
        marginBottom: 8,
    },
    trendRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    trendDot: {
        width: 12,
        height: 12,
        borderRadius: 2,
        backgroundColor: '#f97316', // Orange square
        marginRight: 8,
    },
    trendText: {
        fontSize: 14,
        color: '#71717a',
    },
    actionList: {
        marginHorizontal: 20,
        backgroundColor: '#fff',
        borderRadius: 16,
        paddingHorizontal: 16, // Use padding instead of row padding to align dividers
        borderWidth: 1,
        borderColor: '#e4e4e7',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 32,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
    },
    actionEmoji: {
        fontSize: 20,
        width: 32,
        textAlign: 'center',
    },
    iconCircle: {
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 4,
    },
    actionText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
        color: '#18181b',
        marginLeft: 12,
    },
    actionChevron: {
        marginLeft: 8,
    },
    divider: {
        height: 1,
        backgroundColor: '#f4f4f5',
        marginLeft: 44,
    },
    crowdSection: {
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#18181b',
        marginBottom: 12,
    },
    chartContainer: {
        flexDirection: 'row',
        backgroundColor: '#f4f4f5',
        borderRadius: 8,
        height: 40,
        alignItems: 'flex-end',
        overflow: 'hidden',
    },
    timeSlot: {
        paddingHorizontal: 8,
        paddingBottom: 8,
    },
    timeText: {
        fontSize: 11,
        color: '#71717a',
        fontWeight: '600',
    },
    chartBarSpacer: {
        width: 1,
        backgroundColor: '#e4e4e7',
        height: '100%',
    },
    chartBarActive: {
        flex: 1,
        height: '100%',
    },
    busyNowTag: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '800',
    },
});
