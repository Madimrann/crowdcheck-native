import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { useState } from 'react';
import { Clock, CheckCircle, XCircle } from 'lucide-react-native';
import { crowdEngine } from '../../lib/crowdEngine';

interface ReportModalProps {
    visible: boolean;
    onClose: () => void;
    placeId: string;
}

export function ReportModal({ visible, onClose, placeId }: ReportModalProps) {
    const [step, setStep] = useState(1);

    const submitWaitTime = (waitTime: string) => {
        crowdEngine.sendSignal(placeId, 'report_wait', waitTime);
        setStep(2);
    };

    const close = () => {
        setStep(1);
        onClose();
    };

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.overlay}>
                <BlurView intensity={90} tint="dark" style={StyleSheet.absoluteFill} />

                <View style={styles.content}>
                    {step === 1 ? (
                        <>
                            <Text style={styles.title}>Verify Wait Time</Text>
                            <Text style={styles.subtitle}>Help others avoid the queue.</Text>

                            <TouchableOpacity onPress={() => submitWaitTime('none')} style={styles.optionBtn}>
                                <Text style={styles.emoji}>⚡</Text>
                                <Text style={styles.optionText}>No Wait</Text>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => submitWaitTime('short')} style={styles.optionBtn}>
                                <Text style={styles.emoji}>🕑</Text>
                                <Text style={styles.optionText}>5-15 mins</Text>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => submitWaitTime('long')} style={styles.optionBtn}>
                                <Text style={styles.emoji}>🐢</Text>
                                <Text style={styles.optionText}>30+ mins</Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        <View style={styles.success}>
                            <CheckCircle size={48} color="#22c55e" />
                            <Text style={styles.successTitle}>Report Verified</Text>
                            <Text style={styles.successText}>You've improved the data confidence for this spot.</Text>
                            <TouchableOpacity onPress={close} style={styles.closeBtn}>
                                <Text style={styles.closeText}>Close</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    content: {
        backgroundColor: 'rgba(30, 30, 35, 0.9)',
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    title: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        color: '#a1a1aa',
        textAlign: 'center',
        marginBottom: 24,
    },
    optionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    emoji: {
        fontSize: 24,
        marginRight: 16,
    },
    optionText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    success: {
        alignItems: 'center',
        padding: 16,
    },
    successTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '700',
        marginTop: 16,
        marginBottom: 8,
    },
    successText: {
        color: '#a1a1aa',
        textAlign: 'center',
        marginBottom: 24,
    },
    closeBtn: {
        backgroundColor: '#3b82f6',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 30,
    },
    closeText: {
        color: '#fff',
        fontWeight: '600',
    }
});
