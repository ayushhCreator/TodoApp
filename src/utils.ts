/**
 * Todo App Utilities
 * 
 * This file contains helper functions that are used throughout the app.
 * As a beginner, this shows you how to organize reusable code.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo, STORAGE_KEYS } from './types';

/**
 * Storage Utilities
 * These functions handle saving and loading data from the device
 */

/**
 * Save todos to AsyncStorage
 * @param todos - Array of todos to save
 * @returns Promise that resolves when save is complete
 */
export const saveTodosToStorage = async (todos: Todo[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(todos);
    await AsyncStorage.setItem(STORAGE_KEYS.TODOS, jsonValue);
  } catch (error) {
    console.error('Error saving todos to storage:', error);
    throw new Error('Failed to save todos');
  }
};

/**
 * Load todos from AsyncStorage
 * @returns Promise that resolves to array of todos
 */
export const loadTodosFromStorage = async (): Promise<Todo[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.TODOS);
    if (jsonValue === null) {
      return []; // Return empty array if no data found
    }
    
    const parsedTodos = JSON.parse(jsonValue);
    
    // Convert date strings back to Date objects
    // This is necessary because JSON.stringify converts dates to strings
    return parsedTodos.map((todo: any) => ({
      ...todo,
      createdAt: new Date(todo.createdAt),
    }));
  } catch (error) {
    console.error('Error loading todos from storage:', error);
    return []; // Return empty array on error
  }
};

/**
 * Clear all todos from storage
 * Useful for testing or reset functionality
 */
export const clearTodosFromStorage = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.TODOS);
  } catch (error) {
    console.error('Error clearing todos from storage:', error);
    throw new Error('Failed to clear todos');
  }
};

/**
 * Todo Utilities
 * Helper functions for working with todo data
 */

/**
 * Generate a unique ID for a new todo
 * @returns Unique string ID
 */
export const generateTodoId = (): string => {
  return `todo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Create a new todo object
 * @param text - The todo text content
 * @returns New Todo object
 */
export const createTodo = (text: string): Todo => {
  return {
    id: generateTodoId(),
    text: text.trim(),
    completed: false,
    createdAt: new Date(),
  };
};

/**
 * Filter todos based on completion status
 * @param todos - Array of all todos
 * @param filter - Filter type ('all', 'active', 'completed')
 * @returns Filtered array of todos
 */
export const filterTodos = (todos: Todo[], filter: 'all' | 'active' | 'completed'): Todo[] => {
  switch (filter) {
    case 'active':
      return todos.filter(todo => !todo.completed);
    case 'completed':
      return todos.filter(todo => todo.completed);
    case 'all':
    default:
      return todos;
  }
};

/**
 * Get count of active (incomplete) todos
 * @param todos - Array of todos
 * @returns Number of active todos
 */
export const getActiveTodoCount = (todos: Todo[]): number => {
  return todos.filter(todo => !todo.completed).length;
};

/**
 * Get count of completed todos
 * @param todos - Array of todos
 * @returns Number of completed todos
 */
export const getCompletedTodoCount = (todos: Todo[]): number => {
  return todos.filter(todo => todo.completed).length;
};

/**
 * Sort todos by creation date
 * @param todos - Array of todos to sort
 * @param ascending - Whether to sort in ascending order (default: false)
 * @returns Sorted array of todos
 */
export const sortTodosByDate = (todos: Todo[], ascending: boolean = false): Todo[] => {
  return [...todos].sort((a, b) => {
    const dateA = a.createdAt.getTime();
    const dateB = b.createdAt.getTime();
    return ascending ? dateA - dateB : dateB - dateA;
  });
};

/**
 * Sort todos alphabetically
 * @param todos - Array of todos to sort
 * @param ascending - Whether to sort in ascending order (default: true)
 * @returns Sorted array of todos
 */
export const sortTodosAlphabetically = (todos: Todo[], ascending: boolean = true): Todo[] => {
  return [...todos].sort((a, b) => {
    const textA = a.text.toLowerCase();
    const textB = b.text.toLowerCase();
    if (ascending) {
      return textA.localeCompare(textB);
    } else {
      return textB.localeCompare(textA);
    }
  });
};

/**
 * Validation Utilities
 */

/**
 * Validate todo text input
 * @param text - Text to validate
 * @returns Object with isValid boolean and error message
 */
export const validateTodoText = (text: string): { isValid: boolean; error?: string } => {
  const trimmedText = text.trim();
  
  if (trimmedText.length === 0) {
    return { isValid: false, error: 'Todo text cannot be empty' };
  }
  
  if (trimmedText.length > 100) {
    return { isValid: false, error: 'Todo text must be 100 characters or less' };
  }
  
  return { isValid: true };
};

/**
 * Date Utilities
 */

/**
 * Format date for display
 * @param date - Date to format
 * @returns Formatted date string
 */
export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Get relative time string (e.g., "2 minutes ago")
 * @param date - Date to compare
 * @returns Relative time string
 */
export const getRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins === 1 ? '' : 's'} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
  
  return formatDate(date);
};
