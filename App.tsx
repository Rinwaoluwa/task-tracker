import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ListRenderItemInfo,
} from 'react-native';
import { useTasks } from './src/hooks/useTasks';
import { TaskItem } from './src/components/TaskItem';
import { TaskInput } from './src/components/TaskInput';
import { FilterBar } from './src/components/FilterBar';
import { EmptyState } from './src/components/EmptyState';
import { Task } from './src/types/Task';

export default function App() {
  const {
    tasks,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    isLoading,
    counts,
  } = useTasks();

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Task>) => (
      <TaskItem item={item} onToggle={toggleTask} onDelete={deleteTask} />
    ),
    [toggleTask, deleteTask]
  );

  const keyExtractor = useCallback((item: Task) => item.id, []);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#13131A" />
        <ActivityIndicator size="large" color="#6C63FF" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#13131A" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      // keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 10}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Task Tracker</Text>
            <Text style={styles.headerSubtitle}>
              {counts.active === 0
                ? 'All done! 🎉'
                : `${counts.active} task${counts.active !== 1 ? 's' : ''} remaining`}
            </Text>
          </View>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>{counts.all}</Text>
          </View>
        </View>

        {/* Decorative gradient line */}
        <View style={styles.gradientLine} />

        {/* Filter bar */}
        <FilterBar current={filter} onSelect={setFilter} counts={counts} />

        {/* Task list */}
        <FlatList
          data={tasks}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={[
            styles.listContent,
            tasks.length === 0 && styles.listContentEmpty,
          ]}
          ListEmptyComponent={<EmptyState filter={filter} />}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />

        {/* Input area — positioned in thumb zone at bottom */}
        <TaskInput onAdd={addTask} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#13131A',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#13131A',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 16 : 8,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B6B80',
    marginTop: 2,
    fontWeight: '500',
  },
  headerBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(108, 99, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(108, 99, 255, 0.3)',
  },
  headerBadgeText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#6C63FF',
  },
  gradientLine: {
    height: 2,
    marginHorizontal: 20,
    borderRadius: 1,
    backgroundColor: '#6C63FF',
    opacity: 0.25,
  },
  listContent: {
    paddingVertical: 8,
  },
  listContentEmpty: {
    flex: 1,
  },
});
