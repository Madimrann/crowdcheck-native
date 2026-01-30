import React from 'react';
import { View, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

interface CardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    onPress?: () => void;
    variant?: 'glass' | 'light';
}

export function Card({ children, style, onPress, variant = 'light' }: CardProps) {
    const Container = onPress ? TouchableOpacity : View;

    if (variant === 'light') {
        return (
            <Container onPress={onPress} activeOpacity={0.8} style={[styles.lightContainer, style]}>
                {children}
            </Container>
        );
    }

    // Legacy or Glass variant
    return (
        <Container onPress={onPress} activeOpacity={0.8} style={[styles.glassContainer, style]}>
            {/* Removed BlurView for simplicity in light pivot, or add back if needed for specific use cases */}
            <View style={styles.content}>
                {children}
            </View>
        </Container>
    );
}

const styles = StyleSheet.create({
    glassContainer: {
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: 'rgba(30, 30, 30, 0.8)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    lightContainer: {
        backgroundColor: '#fff',
        borderRadius: 24, // Smoother corners
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 }, // Deeper shadow
        shadowOpacity: 0.08, // Subtle shadow
        shadowRadius: 16,
        elevation: 6,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)', // Very subtle border
    },
    content: {
        padding: 16,
    },
});
