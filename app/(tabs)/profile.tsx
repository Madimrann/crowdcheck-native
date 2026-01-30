import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Profile() {
    return (
        <SafeAreaView style={styles.container}>
            {/* Avatar and Name */}
            <View style={styles.profileHeader}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>ME</Text>
                </View>
                <Text style={styles.name}>Adib</Text>
                <Text style={styles.contributions}>0 contributions</Text>
            </View>

            {/* Recent Activity Section */}
            <View style={styles.activitySection}>
                <Text style={styles.sectionTitle}>RECENT ACTIVITY</Text>
                <View style={styles.emptyState}>
                    <Text style={styles.emptyText}>No activity yet. Go explore the map!</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    profileHeader: {
        alignItems: 'center',
        paddingTop: 40,
        paddingBottom: 40,
        backgroundColor: '#fff',
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#3b82f6',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: '800',
        color: '#fff',
        letterSpacing: 1,
    },
    name: {
        fontSize: 24,
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: 4,
    },
    contributions: {
        fontSize: 14,
        color: '#94a3b8',
        fontWeight: '500',
    },
    activitySection: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 24,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '700',
        color: '#94a3b8',
        letterSpacing: 1,
        marginBottom: 20,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 100,
    },
    emptyText: {
        fontSize: 15,
        color: '#94a3b8',
        textAlign: 'center',
    },
});
