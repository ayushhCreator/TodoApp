/**
 * Todo App Types and Interfaces
 * 
 * This file contains all TypeScript type definitions used throughout the app.
 * As a beginner, this is a great example of how to organize types in TypeScript.
 */

/**
 * Todo Item Interface
 * This defines the structure of a single todo item in our app
 */
export interface Todo {
  id: string;          // Unique identifier (we use timestamp as string)
  text: string;        // The actual todo text content
  completed: boolean;  // Whether the todo is marked as done
  createdAt: Date;     // When this todo was created
}

/**
 * Filter Types
 * These are the different ways users can filter their todo list
 */
export type FilterType = 'all' | 'active' | 'completed';

/**
 * Navigation Prop Types (for future navigation)
 * If you add React Navigation later, these types will be useful
 */
export type RootStackParamList = {
  TodoList: undefined;
  TodoDetail: { todoId: string };
  Settings: undefined;
};

/**
 * Storage Keys
 * Constants for AsyncStorage keys to avoid typos
 */
export const STORAGE_KEYS = {
  TODOS: 'todos',
  APP_SETTINGS: 'app_settings',
} as const;

/**
 * App Colors
 * Centralized color scheme for consistent theming
 */
export const COLORS = {
  primary: '#f3212fff',      // Main blue color
  primaryDark: '#1976D2',  // Darker blue for pressed states
  success: '#4CAF50',      // Green for completed todos
  danger: '#F44336',       // Red for delete actions
  warning: '#FF9800',      // Orange for warnings
  background: '#f5f5f5',   // Light gray background
  surface: '#ffffff',      // White surface color
  text: '#333333',         // Dark text
  textSecondary: '#666666', // Lighter text
  textDisabled: '#999999', // Disabled text
  border: '#dddddd',       // Border color
} as const;

/**
 * App Dimensions
 * Standard spacing and sizing values
 */
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const FONT_SIZES = {
  small: 12,
  medium: 16,
  large: 20,
  xlarge: 24,
  xxlarge: 28,
} as const;
