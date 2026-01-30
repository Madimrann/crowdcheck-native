import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type StatusLevel = 'busy' | 'medium' | 'chill' | 'unknown';

interface BadgeProps {
    status: StatusLevel;
}

export function Badge({ status }: BadgeProps) {
    const getLabel = (s: StatusLevel) => {
        switch (s) {
            case 'busy': return 'Very Busy';
            case 'medium': return 'Busy';
            case 'chill': return 'Chill';
            case 'unknown': return 'Unknown';
        }
    };

    const getStyles = (s: StatusLevel) => {
        switch (s) {
            case 'busy': return styles.busy;
            case 'medium': return styles.medium;
            case 'chill': return styles.chill;
            case 'unknown': return styles.unknown;
        }
    };

    return (
        <View style={[styles.badge, getStyles(status)]}>
            <View style={[styles.dot, { backgroundColor: getStyles(status).color }]} />
            <Text style={[styles.label, { color: getStyles(status).color }]}>
                {getLabel(status)}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginRight: 6,
    },
    label: {
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    busy: {
        backgroundColor: 'rgba(239, 68, 68, 0.15)',
        borderColor: 'rgba(239, 68, 68, 0.3)',
        color: '#ef4444',
    },
    medium: {
        backgroundColor: 'rgba(249, 115, 22, 0.15)',
        borderColor: 'rgba(249, 115, 22, 0.3)',
        color: '#f97316',
    },
    chill: {
        backgroundColor: 'rgba(34, 197, 94, 0.15)',
        borderColor: 'rgba(34, 197, 94, 0.3)',
        color: '#22c55e',
    },
    unknown: {
        backgroundColor: 'rgba(148, 163, 184, 0.15)',
        borderColor: 'rgba(148, 163, 184, 0.3)',
        color: '#94a3b8',
    },
});
