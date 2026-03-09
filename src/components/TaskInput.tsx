import React, { useState, useRef } from 'react';
import * as Haptics from 'expo-haptics';
import {
    View,
    TextInput,
    TouchableOpacity,
    Text,
    StyleSheet,
    Animated,
    Keyboard,
    Platform,
} from 'react-native';

interface TaskInputProps {
    onAdd: (title: string) => boolean;
}

/**
 * Text input with Add button for creating new tasks.
 * Shows inline validation when user tries to add an empty task.
 * Positioned at the bottom of the screen (thumb zone).
 */
export function TaskInput({ onAdd }: TaskInputProps) {
    const [text, setText] = useState('');
    const [error, setError] = useState(false);
    const shakeAnim = useRef(new Animated.Value(0)).current;

    const handleAdd = () => {
        if (text.trim().length === 0) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            setError(true);
            // Shake animation for feedback
            Animated.sequence([
                Animated.timing(shakeAnim, {
                    toValue: 10,
                    duration: 50,
                    useNativeDriver: true,
                }),
                Animated.timing(shakeAnim, {
                    toValue: -10,
                    duration: 50,
                    useNativeDriver: true,
                }),
                Animated.timing(shakeAnim, {
                    toValue: 6,
                    duration: 50,
                    useNativeDriver: true,
                }),
                Animated.timing(shakeAnim, {
                    toValue: -6,
                    duration: 50,
                    useNativeDriver: true,
                }),
                Animated.timing(shakeAnim, {
                    toValue: 0,
                    duration: 50,
                    useNativeDriver: true,
                }),
            ]).start();
            return;
        }

        const success = onAdd(text);
        if (success) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            setText('');
            setError(false);
            Keyboard.dismiss();
        }
    };

    const handleChangeText = (value: string) => {
        setText(value);
        if (error && value.trim().length > 0) {
            setError(false);
        }
    };

    return (
        <View style={styles.wrapper}>
            {error && (
                <Text style={styles.errorText}>Please enter a task title</Text>
            )}
            <Animated.View
                style={[
                    styles.container,
                    error && styles.containerError,
                    { transform: [{ translateX: shakeAnim }] },
                ]}
            >
                <TextInput
                    style={styles.input}
                    value={text}
                    onChangeText={handleChangeText}
                    placeholder="What needs to be done?"
                    placeholderTextColor="#5A5A70"
                    returnKeyType="done"
                    onSubmitEditing={handleAdd}
                    accessibilityLabel="New task title"
                    accessibilityHint="Type a task title then press Add"
                />
                <TouchableOpacity
                    style={[styles.addButton, text.trim().length > 0 && styles.addButtonActive]}
                    onPress={handleAdd}
                    activeOpacity={0.7}
                    accessibilityLabel="Add task"
                    accessibilityRole="button"
                >
                    <Text style={[styles.addButtonText, text.trim().length > 0 && styles.addButtonTextActive]}>
                        +
                    </Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: Platform.OS === 'ios' ? 8 : 12,
    },
    errorText: {
        color: '#FF5252',
        fontSize: 12,
        fontWeight: '500',
        marginBottom: 6,
        marginLeft: 4,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E1E2E',
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: '#2A2A3E',
        overflow: 'hidden',
        ...Platform.select({
            ios: {
                shadowColor: '#6C63FF',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.08,
                shadowRadius: 12,
            },
            android: {
                elevation: 3,
            },
        }),
    },
    containerError: {
        borderColor: '#FF5252',
    },
    input: {
        flex: 1,
        minHeight: 52,
        paddingHorizontal: 18,
        fontSize: 16,
        color: '#E4E4F0',
        fontWeight: '400',
    },
    addButton: {
        width: 48,
        height: 48,
        borderRadius: 14,
        margin: 4,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#2A2A3E',
    },
    addButtonActive: {
        backgroundColor: '#6C63FF',
    },
    addButtonText: {
        fontSize: 24,
        fontWeight: '600',
        color: '#5A5A70',
    },
    addButtonTextActive: {
        color: '#FFFFFF',
    },
});
