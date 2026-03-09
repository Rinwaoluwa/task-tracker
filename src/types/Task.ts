/**
 * Represents a single task in the tracker.
 */
export interface Task {
    id: string;
    title: string;
    completed: boolean;
    createdAt: number;
}

/**
 * Filter options for the task list.
 */
export type FilterStatus = 'all' | 'active' | 'completed';
