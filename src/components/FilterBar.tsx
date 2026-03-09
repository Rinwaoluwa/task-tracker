import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FilterStatus } from '../types/Task';

interface FilterBarProps {
    current: FilterStatus;
    onSelect: (filter: FilterStatus) => void;
    counts: { all: number; active: number; completed: number };
}

const FILTERS: { key: FilterStatus; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Done' },
];

/**
 * Horizontal filter chip bar for All / Active / Done.
 * Shows count badge on each chip.
 */
export function FilterBar({ current, onSelect, counts }: FilterBarProps) {
    return (
        <View style={styles.container}>
            {FILTERS.map(({ key, label }) => {
                const isActive = current === key;
                const count = counts[key];
                return (
                    <TouchableOpacity
                        key={key}
                        style={[styles.chip, isActive && styles.chipActive]}
                        onPress={() => onSelect(key)}
                        activeOpacity={0.7}
                        accessibilityLabel={`Filter ${label}, ${count} tasks`}
                        accessibilityRole="button"
                        accessibilityState={{ selected: isActive }}
                    >
                        <Text style={[styles.chipLabel, isActive && styles.chipLabelActive]}>
                            {label}
                        </Text>
                        <View style={[styles.badge, isActive && styles.badgeActive]}>
                            <Text style={[styles.badgeText, isActive && styles.badgeTextActive]}>
                                {count}
                            </Text>
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 10,
    },
    chip: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 12,
        backgroundColor: '#1E1E2E',
        borderWidth: 1,
        borderColor: '#2A2A3E',
        gap: 6,
        minHeight: 44, // Touch target ≥ 44px
    },
    chipActive: {
        backgroundColor: 'rgba(108, 99, 255, 0.15)',
        borderColor: '#6C63FF',
    },
    chipLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B6B80',
    },
    chipLabelActive: {
        color: '#6C63FF',
    },
    badge: {
        minWidth: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: '#2A2A3E',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 6,
    },
    badgeActive: {
        backgroundColor: '#6C63FF',
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#6B6B80',
    },
    badgeTextActive: {
        color: '#FFFFFF',
    },
});
