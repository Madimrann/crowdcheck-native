import React, { forwardRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Mock types
export type Region = {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
};

// Mock Constants
export const PROVIDER_DEFAULT = 'default';

// Mock Components
export const Marker = (props: any) => {
    return null; // Or render a simple View if you want it visible in the placeholder
};

export const Callout = (props: any) => {
    return null;
};

const MapView = forwardRef((props: any, ref) => {
    return (
        <View style={[styles.container, props.style]}>
            <Text style={styles.text}>Map is not available on Web yet</Text>
            {props.children}
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#e4e4e7', // Zinc-200
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
    },
    text: {
        color: '#71717a', // Zinc-500
        fontWeight: '600',
    },
});

export default MapView;
