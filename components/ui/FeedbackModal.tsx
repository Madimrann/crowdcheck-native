import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useState } from 'react';
import { ThumbsUp, ThumbsDown, Meh, ChevronLeft } from 'lucide-react-native';
import { crowdEngine } from '../../lib/crowdEngine';
import { Badge } from './Badge';

interface FeedbackModalProps {
    visible: boolean;
    onClose: () => void;
    placeId: string;
}

export function FeedbackModal({ visible, onClose, placeId }: FeedbackModalProps) {
    const [sent, setSent] = useState(false);

    const submitFeedback = (value: 'worth_it' | 'okay' | 'not_worth_it') => {
        crowdEngine.sendSignal(placeId, 'sentiment', value);
        setSent(true);
        setTimeout(() => {
            setSent(false);
            onClose();
        }, 1500);
    };

    return (
        <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
            <View style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={onClose} style={styles.backButton}>
                        <ChevronLeft size={24} color="#0f172a" />
                    </TouchableOpacity>
                </View>

                {!sent ? (
                    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                        <View style={styles.feedbackSection}>
                            <Text style={styles.title}>Was it worth the wait?</Text>

                            <View style={styles.options}>
                                <TouchableOpacity style={styles.option} onPress={() => submitFeedback('worth_it')}>
                                    <View style={styles.optionContent}>
                                        <Text style={styles.optionEmoji}>👍</Text>
                                        <Text style={styles.optionText}>Worth it</Text>
                                    </View>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.option} onPress={() => submitFeedback('okay')}>
                                    <View style={styles.optionContent}>
                                        <Text style={styles.optionEmoji}>😐</Text>
                                        <Text style={styles.optionText}>Okay</Text>
                                    </View>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.option} onPress={() => submitFeedback('not_worth_it')}>
                                    <View style={styles.optionContent}>
                                        <Text style={styles.optionEmoji}>👎</Text>
                                        <Text style={styles.optionText}>Not worth it</Text>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Try These Instead Section */}
                        <View style={styles.recoSection}>
                            <Text style={styles.recoTitle}>Try These Instead</Text>
                            <Text style={styles.recoSubtitle}>Places with shorter waits</Text>

                            {crowdEngine.getRecommendations(placeId).map(reco => (
                                <View key={reco.id} style={styles.recoCard}>
                                    <View style={styles.recoImagePlaceholder}>
                                        <Text style={styles.recoImageText}>🍜</Text>
                                    </View>
                                    <View style={styles.recoInfo}>
                                        <Text style={styles.recoName}>{reco.name}</Text>
                                        <Text style={styles.recoMeta}>{reco.category} • Low Crowd</Text>
                                    </View>
                                    <Badge status={reco.status} />
                                </View>
                            ))}
                        </View>
                    </ScrollView>
                ) : (
                    <View style={styles.successContainer}>
                        <View style={styles.successIcon}>
                            <ThumbsUp size={40} color="#fff" />
                        </View>
                        <Text style={styles.successTitle}>Thanks!</Text>
                        <Text style={styles.successText}>Your feedback helps the crowd.</Text>
                    </View>
                )}
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    backButton: {
        padding: 4,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    feedbackSection: {
        paddingHorizontal: 20,
        marginBottom: 40,
        alignItems: 'center',
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: 24,
        marginTop: 10,
    },
    options: {
        width: '100%',
        gap: 16,
    },
    option: {
        backgroundColor: '#fff',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    optionContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    optionEmoji: {
        fontSize: 24,
    },
    optionText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#334155',
    },
    recoSection: {
        paddingHorizontal: 20,
    },
    recoTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: 4,
    },
    recoSubtitle: {
        fontSize: 13,
        color: '#64748b',
        marginBottom: 16,
    },
    recoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 1,
    },
    recoImagePlaceholder: {
        width: 48,
        height: 48,
        borderRadius: 8,
        backgroundColor: '#f1f5f9',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    recoImageText: {
        fontSize: 20,
    },
    recoInfo: {
        flex: 1,
    },
    recoName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1e293b',
    },
    recoMeta: {
        fontSize: 12,
        color: '#64748b',
        marginTop: 2,
    },
    successContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    successIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#3b82f6',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    successTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0f172a',
        marginBottom: 8,
    },
    successText: {
        color: '#64748b',
        fontSize: 16,
    }
});
