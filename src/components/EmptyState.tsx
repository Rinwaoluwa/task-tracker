import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FilterStatus } from '../types/Task';

interface EmptyStateProps {
    filter: FilterStatus;
}

const MESSAGES: Record<FilterStatus, { emoji: string; title: string; subtitle: string }> = {
    all: {
        emoji: '📝',
        title: 'No tasks yet',
        subtitle: 'Tap + below to add your first task',
    },
    active: {
        emoji: '🎉',
        title: 'All caught up!',
        subtitle: "You've completed all your tasks",
    },
    completed: {
        emoji: '🏁',
        title: 'Nothing completed yet',
        subtitle: 'Complete a task to see it here',
    },
};

/**
 * Context-aware empty state illustration and message.
 * Shows different content based on the active filter.
 */
export function EmptyState({ filter }: EmptyStateProps) {
    const { emoji, title, subtitle } = MESSAGES[filter];

    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>{emoji}</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
        paddingHorizontal: 32,
    },
    emoji: {
        fontSize: 56,
        marginBottom: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#E4E4F0',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        color: '#6B6B80',
        textAlign: 'center',
        lineHeight: 22,
    },
});
