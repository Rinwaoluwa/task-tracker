import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types/Task';

const STORAGE_KEY = '@task_tracker_tasks';

/**
 * Load all tasks from local storage.
 * Returns an empty array if no tasks are stored or if parsing fails.
 */
export async function loadTasks(): Promise<Task[]> {
    try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json === null) return [];
        return JSON.parse(json) as Task[];
    } catch (error) {
        console.warn('Failed to load tasks from storage:', error);
        return [];
    }
}

/**
 * Persist the full task list to local storage.
 */
export async function saveTasks(tasks: Task[]): Promise<void> {
    try {
        const json = JSON.stringify(tasks);
        await AsyncStorage.setItem(STORAGE_KEY, json);
    } catch (error) {
        console.warn('Failed to save tasks to storage:', error);
    }
}
