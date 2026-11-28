import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
export default function HomeScreen() {
    return (
       <View style={styles.container}>
            <Text style={styles.title}>CalorieMate</Text>
            <Text>Your smart nutrition companion</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#397d63',
    },
});