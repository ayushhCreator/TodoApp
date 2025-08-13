/**
 * Todo App Components
 * 
 * This file contains reusable UI components for the Todo app.
 * As a beginner, this shows you how to break down your UI into smaller, reusable pieces.
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Todo, FilterType, COLORS, SPACING, FONT_SIZES } from './types';

/**
 * Props interface for TodoItem component
 */
interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * Individual Todo Item Component
 * This component renders a single todo item with checkbox, text, and delete button
 */
export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <View style={styles.todoItem}>
      {/* Checkbox to toggle completion */}
      <TouchableOpacity
        style={[styles.checkbox, todo.completed && styles.checkboxCompleted]}
        onPress={() => onToggle(todo.id)}
        accessibilityLabel={`Mark ${todo.text} as ${todo.completed ? 'incomplete' : 'complete'}`}
      >
        {todo.completed && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      {/* Todo text */}
      <Text
        style={[
          styles.todoText,
          todo.completed && styles.todoTextCompleted,
        ]}
        numberOfLines={2} // Limit to 2 lines
        ellipsizeMode="tail" // Add ... at the end if text is too long
      >
        {todo.text}
      </Text>

      {/* Delete button */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(todo.id)}
        accessibilityLabel={`Delete ${todo.text}`}
      >
        <Text style={styles.deleteButtonText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
};

/**
 * Props interface for FilterButton component
 */
interface FilterButtonProps {
  filter: FilterType;
  activeFilter: FilterType;
  count: number;
  onPress: (filter: FilterType) => void;
}

/**
 * Filter Button Component
 * This component renders a single filter button (All, Active, Completed)
 */
export const FilterButton: React.FC<FilterButtonProps> = ({
  filter,
  activeFilter,
  count,
  onPress,
}) => {
  const isActive = filter === activeFilter;
  const title = filter.charAt(0).toUpperCase() + filter.slice(1); // Capitalize first letter

  return (
    <TouchableOpacity
      style={[styles.filterButton, isActive && styles.filterButtonActive]}
      onPress={() => onPress(filter)}
      accessibilityLabel={`Filter by ${title}`}
    >
      <Text
        style={[
          styles.filterButtonText,
          isActive && styles.filterButtonTextActive,
        ]}
      >
        {title} ({count})
      </Text>
    </TouchableOpacity>
  );
};

/**
 * Props interface for EmptyState component
 */
interface EmptyStateProps {
  filter: FilterType;
}

/**
 * Empty State Component
 * This component shows when there are no todos to display
 */
export const EmptyState: React.FC<EmptyStateProps> = ({ filter }) => {
  const getMessage = (): string => {
    switch (filter) {
      case 'active':
        return "No active todos! 🎉\nYou're all caught up!";
      case 'completed':
        return "No completed todos yet.\nStart by finishing some tasks!";
      case 'all':
      default:
        return "No todos yet! 📝\nAdd your first todo above to get started.";
    }
  };

  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>{getMessage()}</Text>
    </View>
  );
};

// Styles for all components
const styles = StyleSheet.create({
  // TodoItem styles
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
    marginRight: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  checkmark: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.medium,
    fontWeight: 'bold',
  },
  todoText: {
    flex: 1,
    fontSize: FONT_SIZES.medium,
    color: COLORS.text,
    lineHeight: 22,
  },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    color: COLORS.textDisabled,
  },
  deleteButton: {
    padding: SPACING.sm,
    marginLeft: SPACING.sm,
  },
  deleteButtonText: {
    fontSize: FONT_SIZES.large,
  },

  // FilterButton styles
  filterButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    marginHorizontal: SPACING.xs,
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
  },
  filterButtonText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: '600',
    textAlign: 'center',
  },
  filterButtonTextActive: {
    color: COLORS.surface,
  },

  // EmptyState styles
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xl * 2,
  },
  emptyText: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});
