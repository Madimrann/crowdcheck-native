import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';

interface ButtonProps {
    onPress: () => void;
    title: string;
    variant?: 'primary' | 'secondary' | 'ghost';
    style?: ViewStyle;
}

export function Button({ onPress, title, variant = 'primary', style }: ButtonProps) {
    const getVariantStyle = () => {
        switch (variant) {
            case 'primary': return styles.primary;
            case 'secondary': return styles.secondary;
            case 'ghost': return styles.ghost;
        }
    };

    const getTextStyle = () => {
        switch (variant) {
            case 'primary': return styles.textPrimary;
            case 'secondary': return styles.textSecondary;
            case 'ghost': return styles.textGhost;
        }
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.7}
            style={[styles.button, getVariantStyle(), style]}
        >
            <Text style={[styles.text, getTextStyle()]}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontWeight: '600',
        fontSize: 14,
    },
    primary: {
        backgroundColor: '#ffffff',
    },
    textPrimary: {
        color: '#000000',
    },
    secondary: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    textSecondary: {
        color: '#ffffff',
    },
    ghost: {
        backgroundColor: 'transparent',
    },
    textGhost: {
        color: '#a1a1aa',
    },
});
