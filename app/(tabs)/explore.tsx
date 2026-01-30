import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { Search, Bell, Coffee, Utensils, BookOpen, Moon } from 'lucide-react-native';
import { crowdEngine } from '../../lib/crowdEngine';
import { Place } from '../../lib/types';
import { useRouter } from 'expo-router';

export default function Explore() {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [places, setPlaces] = useState<Place[]>([]);
    const [filteredPlaces, setFilteredPlaces] = useState<Place[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const categories = [
        { id: 'Cafe', name: 'Cafes', icon: Coffee },
        { id: 'Food', name: 'Food', icon: Utensils },
        { id: 'Library', name: 'Study', icon: BookOpen },
        { id: 'Club', name: 'Night', icon: Moon },
    ];

    useEffect(() => {
        const load = () => {
            const data = crowdEngine.getPlaces();
            setPlaces(data);
            setFilteredPlaces(data);
        };
        load();
        const unsub = crowdEngine.subscribe(load);
        return unsub;
    }, []);

    useEffect(() => {
        let result = places;

        if (selectedCategory) {
            result = result.filter(p => p.category === selectedCategory || (selectedCategory === 'Library' && p.category === 'Study'));
        }

        if (search) {
            const lower = search.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(lower) ||
                p.category.toLowerCase().includes(lower)
            );
        }

        setFilteredPlaces(result);
    }, [search, places, selectedCategory]);

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <Text style={styles.headerTitle}>CrowdCheck</Text>
                    <TouchableOpacity>
                        <Bell size={20} color="#18181b" />
                    </TouchableOpacity>
                </View>
                {/* Categories */}
                <View style={styles.categoriesContainer}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContent}>
                        {categories.map((cat) => (
                            <TouchableOpacity
                                key={cat.id}
                                style={[
                                    styles.categoryChip,
                                    selectedCategory === cat.id && styles.categoryChipActive
                                ]}
                                onPress={() => setSelectedCategory(prev => prev === cat.id ? null : cat.id)}
                            >
                                <cat.icon size={16} color={selectedCategory === cat.id ? '#fff' : '#18181b'} />
                                <Text style={[
                                    styles.categoryText,
                                    selectedCategory === cat.id && styles.categoryTextActive
                                ]}>{cat.name}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                <View style={styles.searchContainer}>
                    <Search size={18} color="#9ca3af" />
                    <TextInput
                        style={styles.input}
                        placeholder="Search for a place"
                        placeholderTextColor="#9ca3af"
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>
            </View>

            {/* Content */}
            <View style={styles.content}>
                <Text style={styles.sectionTitle}>Popular Spots Nearby</Text>

                <FlatList
                    data={filteredPlaces}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            onPress={() => router.push({ pathname: '/place-detail', params: { placeId: item.id } })}
                            activeOpacity={0.7}
                            style={styles.card}
                        >
                            {item.imageUrl && (
                                <Image
                                    source={{ uri: item.imageUrl }}
                                    style={styles.cardImage}
                                    resizeMode="cover"
                                />
                            )}
                            <View style={styles.cardHeader}>
                                <Text style={styles.placeName}>
                                    {item.name} <Text style={styles.placeDist}>- 500m</Text>
                                </Text>
                                <View style={[styles.statusBadge,
                                item.status === 'busy' ? { backgroundColor: '#ef4444' } :
                                    item.status === 'chill' ? { backgroundColor: '#22c55e' } :
                                        { backgroundColor: '#f97316' }
                                ]}>
                                    <Text style={styles.statusText}>
                                        {item.status === 'busy' ? 'VERY BUSY' : item.status.toUpperCase()}
                                    </Text>
                                </View>
                            </View>

                            <Text style={styles.updateText}>
                                Updated 4 mins ago • {item.status === 'busy' ? 'High' : 'Medium'} Confidence
                            </Text>
                        </TouchableOpacity>
                    )}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    header: {
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingBottom: 20,
        paddingTop: 10,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: '#3b82f6', // QueueSense Blue
        letterSpacing: -0.5,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f4f4f5',
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 12,
    },
    input: {
        flex: 1,
        marginLeft: 10,
        fontSize: 15,
        color: '#18181b',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 24,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#18181b',
        marginBottom: 16,
    },
    list: {
        gap: 12,
        paddingBottom: 20,
    },
    categoriesContainer: {
        paddingVertical: 10,
        paddingLeft: 16,
    },
    categoriesContent: {
        paddingRight: 16,
        gap: 8,
    },
    categoryChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f4f4f5',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        gap: 6,
        borderWidth: 1,
        borderColor: '#e4e4e7',
    },
    categoryChipActive: {
        backgroundColor: '#18181b',
        borderColor: '#18181b',
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#18181b',
    },
    categoryTextActive: {
        color: '#fff',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    cardImage: {
        width: '100%',
        height: 140,
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        backgroundColor: '#e4e4e7',
    },
    cardHeader: {
        paddingHorizontal: 16,
        paddingTop: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    placeName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#18181b',
    },
    placeDist: {
        fontWeight: '400',
        color: '#71717a',
    },
    statusBadge: {
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 6,
    },
    statusText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
    },
    updateText: {
        fontSize: 11,
        color: '#71717a',
        fontWeight: '500',
    },
});
