import React from 'react';
import * as Haptics from 'expo-haptics';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
    Platform,
} from 'react-native';
import { Task } from '../types/Task';

interface TaskItemProps {
    item: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

/**
 * A single task row with checkbox toggle, title, and delete action.
 * Memoized for FlatList performance.
 */
function TaskItemComponent({ item, onToggle, onDelete }: TaskItemProps) {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.toggleArea}
                onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    onToggle(item.id);
                }}
                activeOpacity={0.7}
                accessibilityLabel={`Mark task "${item.title}" as ${item.completed ? 'incomplete' : 'complete'}`}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: item.completed }}
            >
                <View
                    style={[
                        styles.checkbox,
                        item.completed && styles.checkboxChecked,
                    ]}
                >
                    {item.completed && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text
                    style={[styles.title, item.completed && styles.titleCompleted]}
                    numberOfLines={2}
                >
                    {item.title}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
                    onDelete(item.id);
                }}
                activeOpacity={0.6}
                accessibilityLabel={`Delete task "${item.title}"`}
                accessibilityRole="button"
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
                <Text style={styles.deleteIcon}>✕</Text>
            </TouchableOpacity>
        </View>
    );
}

export const TaskItem = React.memo(TaskItemComponent);

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1E1E2E',
        marginHorizontal: 16,
        marginVertical: 5,
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 16,
        // Soft shadow for depth
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 8,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    toggleArea: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 48, // Touch target ≥ 48dp
    },
    checkbox: {
        width: 26,
        height: 26,
        borderRadius: 13,
        borderWidth: 2,
        borderColor: '#6C63FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    checkboxChecked: {
        backgroundColor: '#6C63FF',
        borderColor: '#6C63FF',
    },
    checkmark: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
    title: {
        flex: 1,
        fontSize: 16,
        color: '#E4E4F0',
        fontWeight: '500',
        lineHeight: 22,
    },
    titleCompleted: {
        textDecorationLine: 'line-through',
        color: '#6B6B80',
    },
    deleteButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255, 82, 82, 0.12)',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10,
    },
    deleteIcon: {
        color: '#FF5252',
        fontSize: 14,
        fontWeight: '600',
    },
});
