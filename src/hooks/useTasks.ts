import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Task, FilterStatus } from '../types/Task';
import { loadTasks, saveTasks } from '../services/storage';

/**
 * Custom hook that encapsulates all task state and operations.
 *
 * - Loads tasks from AsyncStorage on mount
 * - Auto-saves to AsyncStorage on every change
 * - Provides filtered task list based on active filter
 * - Validates input to prevent empty tasks
 */
export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<FilterStatus>('all');
    const [isLoading, setIsLoading] = useState(true);
    const isInitialLoad = useRef(true);

    // Load tasks from storage on mount
    useEffect(() => {
        (async () => {
            const stored = await loadTasks();
            setTasks(stored);
            setIsLoading(false);
            isInitialLoad.current = false;
        })();
    }, []);

    // Persist tasks whenever they change (skip the initial load)
    useEffect(() => {
        if (isInitialLoad.current) return;
        saveTasks(tasks);
    }, [tasks]);

    const addTask = useCallback((title: string): boolean => {
        const trimmed = title.trim();
        if (trimmed.length === 0) return false;

        const newTask: Task = {
            id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
            title: trimmed,
            completed: false,
            createdAt: Date.now(),
        };

        setTasks((prev) => [newTask, ...prev]);
        return true;
    }, []);

    const toggleTask = useCallback((id: string) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    }, []);

    const deleteTask = useCallback((id: string) => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
    }, []);

    const filteredTasks = useMemo(() => {
        switch (filter) {
            case 'active':
                return tasks.filter((t) => !t.completed);
            case 'completed':
                return tasks.filter((t) => t.completed);
            default:
                return tasks;
        }
    }, [tasks, filter]);

    const counts = useMemo(
        () => ({
            all: tasks.length,
            active: tasks.filter((t) => !t.completed).length,
            completed: tasks.filter((t) => t.completed).length,
        }),
        [tasks]
    );

    return {
        tasks: filteredTasks,
        filter,
        setFilter,
        addTask,
        toggleTask,
        deleteTask,
        isLoading,
        counts,
    };
}
