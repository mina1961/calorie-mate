import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

const pendingKey = 'caloriemate:pending-avatar';

async function savePhoto(result, storageKey) {
    if (!result || result.canceled) { return null; }
    if (!result.assets?.[0]?.uri) {
        throw new Error(result.message || 'Missing photo');
    }
    const context = ImageManipulator.manipulate(result.assets[0].uri, {
        maxWidth: 800, maxHeight: 800,
    });
    context.resize({ width: 320, height: null });
    const image = await context.renderAsync();
    const thumbnail = await image.saveAsync({
        format: SaveFormat.JPEG, compress: 0.8, base64: true,
    });
    if (!thumbnail.base64) { throw new Error('Missing thumbnail'); }
    const uri = 'data:image/jpeg;base64,' + thumbnail.base64;
    await AsyncStorage.setItem(storageKey, uri);
    return uri;
}

async function recoverPhoto(storageKey) {
    if (Platform.OS !== 'android') { return; }
    const owner = await AsyncStorage.getItem(pendingKey);
    if (!owner) { return; }
    try {
        const result = await ImagePicker.getPendingResultAsync();
        if (owner === storageKey) {
            if (!result) { console.warn('No pending avatar returned by Android'); }
            await savePhoto(result, storageKey);
        }
    } finally {
        await AsyncStorage.removeItem(pendingKey);
    }
}

export default function ProfilePhoto({ uid }) {
    const storageKey = 'caloriemate:avatar:' + uid;
    const [photo, setPhoto] = useState(null);
    const [busy, setBusy] = useState(true);
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        let active = true;
        async function loadPhoto() {
            try {
                await recoverPhoto(storageKey);
            } catch (error) {
                console.warn('Avatar recovery failed', error.message);
            }
            try {
                const value = await AsyncStorage.getItem(storageKey);
                if (active) { setPhoto(value); }
            } catch {
                if (active) { Alert.alert('Could not load your photo.'); }
            } finally {
                if (active) { setBusy(false); }
            }
        }
        loadPhoto();
        return () => { active = false; };
    }, [storageKey]);

    async function changePhoto(camera) {
        setExpanded(false);
        setBusy(true);
        try {
            if (camera) {
                const permission = await ImagePicker.requestCameraPermissionsAsync();
                if (!permission.granted) {
                    Alert.alert('Camera access needed', 'Allow camera access in Settings or choose a photo from your gallery.', [
                        { text: 'Cancel', style: 'cancel' },
                        { text: 'Settings', onPress: () => Linking.openSettings().catch(() => Alert.alert('Unable to open Settings.')) },
                    ]);
                    return;
                }
            }

            const android = Platform.OS === 'android';
            if (android) { await AsyncStorage.setItem(pendingKey, storageKey); }
            try {
                const options = { mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1] };
                const result = camera
                    ? await ImagePicker.launchCameraAsync({ ...options, allowsEditing: !android })
                    : await ImagePicker.launchImageLibraryAsync(options);
                const uri = await savePhoto(result, storageKey);
                if (uri) { setPhoto(uri); }
            } finally {
                if (android) { await AsyncStorage.removeItem(pendingKey); }
            }
        } catch (error) {
            console.warn('Photo update failed', error.message);
            Alert.alert('Unable to update photo', 'Please try another image or check your permissions.');
        } finally {
            setBusy(false);
        }
    }

    async function removePhoto() {
        setExpanded(false);
        setBusy(true);
        try {
            await AsyncStorage.removeItem(storageKey);
            setPhoto(null);
        } catch {
            Alert.alert('Unable to remove photo.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <View style={styles.container}>
            <Pressable disabled={busy} accessibilityRole="button" accessibilityLabel="Change profile photo"
                accessibilityState={{ expanded, disabled: busy }} onPress={() => setExpanded(!expanded)}>
                <View style={styles.avatar}>
                    {busy ? <ActivityIndicator color="#397D63" /> : photo
                        ? <Image source={{ uri: photo }} style={styles.avatar} />
                        : <Ionicons name="person" size={54} color="#397D63" />}
                </View>
                <View style={styles.badge}><Ionicons name="camera" size={20} color="white" /></View>
            </Pressable>
            {expanded && (
                <View style={styles.menu}>
                    <Text style={styles.note}>Saved on this device only</Text>
                    <Text accessibilityRole="button" style={styles.action} onPress={() => changePhoto(true)}>Take Photo</Text>
                    <Text accessibilityRole="button" style={styles.action} onPress={() => changePhoto(false)}>Choose from Gallery</Text>
                    {photo && <Text accessibilityRole="button" style={[styles.action, styles.remove]}
                        onPress={() => Alert.alert('Remove profile photo?', 'The original in your gallery will stay there.', [
                            { text: 'Cancel', style: 'cancel' },
                            { text: 'Remove', style: 'destructive', onPress: removePhoto },
                        ])}>Remove Photo</Text>}
                    <Text accessibilityRole="button" style={styles.action} onPress={() => setExpanded(false)}>Cancel</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { alignItems: 'center', marginBottom: 12, alignSelf: 'center' },
    avatar: { width: 104, height: 104, borderRadius: 52, backgroundColor: '#DFEFE6', alignItems: 'center', justifyContent: 'center' },
    badge: { position: 'absolute', right: 0, bottom: 0, backgroundColor: '#397D63', padding: 8, borderRadius: 22, borderWidth: 2, borderColor: 'white' },
    menu: { marginTop: 12, backgroundColor: 'white', borderRadius: 16, padding: 12 },
    note: { color: '#52665B', textAlign: 'center' },
    action: { padding: 13, textAlign: 'center', fontWeight: '600', fontSize: 16, color: '#397D63' },
    remove: { color: '#AB3434' },
});
